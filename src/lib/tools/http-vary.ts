import { assertInputSize, ToolError } from "./errors";

export const HTTP_VARY_LIMITS = {
  varyBytes: 2048,
  varySlots: 64,
  requestBytes: 8192,
  requestLines: 64,
} as const;

type FieldResult = "match" | "different" | "uncertain";
type FieldReason = "both-absent" | "original-absent" | "later-absent" | "literal"
  | "repeated-field" | "value-semantics" | "list-match" | "list-difference" | "list-order" | "list-syntax";
type FieldComparison = { result: FieldResult; reason: FieldReason };
interface VaryField extends FieldComparison {
  name: string;
  originalLines: number;
  laterLines: number;
}
export interface HttpVaryReport {
  outcome: FieldResult | "no-fields" | "wildcard";
  fields: VaryField[];
}

const ows = (value: string) => value.replace(/^[ \t]+|[ \t]+$/g, "");
const nonToken = /[^!#$%&'*+.^_`|~0-9A-Za-z-]/;
const invalidFieldValue = /[^\t\x20-\x7e\x80-\xff]/;
const listItem = /^([^ \t;]+)(?:[ \t]*;[ \t]*q=(0(?:\.[0-9]{0,3})?|1(?:\.0{0,3})?))?$/i;
const languageRange = /^(?:\*|[a-z]{1,8}(?:-[a-z0-9]{1,8})*)$/;

function fieldLines(source: string): string[] {
  const lines = source.split(/\r?\n/);
  // Remove the final newline and the optional empty header-section separator.
  for (let n = 0; n < 2 && lines.at(-1) === ""; n++) lines.pop();
  return lines;
}

function varyNames(source: string): Set<string> {
  assertInputSize(source, HTTP_VARY_LIMITS.varyBytes);
  const lines = fieldLines(source);
  const names = new Set<string>();
  let slots = 0;
  for (const line of lines) {
    const hasPrefix = /^vary:/i.test(line);
    if (invalidFieldValue.test(line) || (!hasPrefix && lines.length > 1))
      throw new ToolError("HTTP_VARY_SYNTAX");
    const parts = (hasPrefix ? line.slice(5) : line).split(",");
    slots += parts.length;
    if (slots > HTTP_VARY_LIMITS.varySlots) throw new ToolError("HTTP_VARY_SLOTS");
    for (const part of parts) {
      const name = ows(part);
      if (nonToken.test(name)) throw new ToolError("HTTP_VARY_SYNTAX");
      if (name) names.add(name.toLowerCase());
    }
  }
  return names;
}

function requestFields(source: string, side: "HTTP_VARY_ORIGINAL" | "HTTP_VARY_LATER"): Map<string, string[]> {
  assertInputSize(source, HTTP_VARY_LIMITS.requestBytes);
  const lines = fieldLines(source);
  if (lines.length > HTTP_VARY_LIMITS.requestLines) throw new ToolError(side + "_LINES");
  const fields = new Map<string, string[]>();
  for (const line of lines) {
    const colon = line.indexOf(":");
    const name = line.slice(0, colon);
    const value = line.slice(colon + 1);
    if (colon < 1 || nonToken.test(name) || invalidFieldValue.test(value)) throw new ToolError(side);
    const key = name.toLowerCase();
    const previous = fields.get(key);
    if (previous) previous.push(ows(value));
    else fields.set(key, [ows(value)]);
  }
  return fields;
}

function preferences(lines: string[], language: boolean): Map<string, number> | null {
  const members = new Map<string, number>();
  for (const line of lines) {
    for (const segment of line.split(",")) {
      const item = ows(segment);
      if (!item) continue;
      const parsed = listItem.exec(item);
      if (!parsed) return null;
      const name = parsed[1]!.toLowerCase();
      if ((language ? !languageRange.test(name) : nonToken.test(name)) || members.has(name)) return null;
      members.set(name, Number(parsed[2] ?? "1"));
    }
  }
  return members;
}

function needsMoreSemantics(members: Map<string, number>, language: boolean): boolean {
  for (const [name, weight] of members) {
    if (weight === 0 || name === "*") return true;
    if (language) {
      // A broader range can overlap a more specific range in the same list.
      for (let dash = name.indexOf("-"); dash !== -1; dash = name.indexOf("-", dash + 1)) {
        if (members.has(name.slice(0, dash))) return true;
      }
    } else if (name === "identity" || name === "x-gzip" || name === "x-compress") {
      return true;
    }
  }
  return false;
}

function compareLists(original: string[], later: string[], language: boolean): FieldComparison {
  const a = preferences(original, language);
  const b = preferences(later, language);
  if (!a || !b) return { result: "uncertain", reason: "list-syntax" };
  if (a.size === b.size && [...a].every(([name, weight]) => b.get(name) === weight)) {
    const laterOrder = [...b.keys()];
    return [...a.keys()].every((name, index) => name === laterOrder[index])
      ? { result: "match", reason: "list-match" }
      : { result: "uncertain", reason: "list-order" };
  }
  if (needsMoreSemantics(a, language) || needsMoreSemantics(b, language))
    return { result: "uncertain", reason: "value-semantics" };
  return { result: "different", reason: "list-difference" };
}

function compareField(name: string, original: string[], later: string[]): FieldComparison {
  if (!original.length && !later.length) return { result: "match", reason: "both-absent" };
  if (!original.length) return { result: "different", reason: "original-absent" };
  if (!later.length) return { result: "different", reason: "later-absent" };
  if (name === "accept-encoding" || name === "accept-language")
    return compareLists(original, later, name === "accept-language");
  if (original.length > 1 || later.length > 1) return { result: "uncertain", reason: "repeated-field" };
  return original[0] === later[0]
    ? { result: "match", reason: "literal" }
    : { result: "uncertain", reason: "value-semantics" };
}

/** Compare the Vary condition for two recorded field sections. */
export function compareHttpVary(vary: string, original: string, later: string): HttpVaryReport {
  const names = varyNames(vary);
  const a = requestFields(original, "HTTP_VARY_ORIGINAL");
  const b = requestFields(later, "HTTP_VARY_LATER");
  if (names.has("*")) return { outcome: "wildcard", fields: [] };
  if (!names.size) return { outcome: "no-fields", fields: [] };

  const fields = [...names].map((name): VaryField => {
    const first = a.get(name) ?? [];
    const second = b.get(name) ?? [];
    return {
      name,
      ...compareField(name, first, second),
      originalLines: first.length,
      laterLines: second.length,
    };
  });
  const outcome = fields.some((field) => field.result === "different") ? "different"
    : fields.some((field) => field.result === "uncertain") ? "uncertain" : "match";
  return { outcome, fields };
}
