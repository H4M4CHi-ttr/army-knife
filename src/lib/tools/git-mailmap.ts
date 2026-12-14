import { assertWellFormedUnicode, exceedsUtf8Bytes, hasAsciiControl, ToolError } from "./errors.ts";

export const MAILMAP_LIMITS = { bytes: 16 * 1024, line: 512, entries: 100 } as const;
export const MAILMAP_SAMPLE = {
  rules: "Mira Chen <mira@example.test> <team@example.test>\nRen Ito <ren@example.test> R. Ito <team@example.test>",
  contacts: "R. ITO <TEAM@example.test>\nM. Chen <team@example.test>\nAlex <alex@example.test>",
};

type Field = { value: string; line: number };
type Mapping = { name?: Field; email?: Field };
type Row = { line: number; before: string; after: string; rules: number[] };
type Inspection =
  | { kind: "report"; rows: Row[]; changed: number }
  | { kind: "size" }
  | { kind: "rule" | "contact" | "ruleLimit" | "contactLimit"; line: number };

// Git compares byte strings case-insensitively in the C locale.
function fold(value: string) {
  return value.replace(/[A-Z]/g, letter => letter.toLowerCase());
}

function unsupported(text: string) {
  if (exceedsUtf8Bytes(text, MAILMAP_LIMITS.line) || hasAsciiControl(text.replaceAll("\t", ""))) return true;
  try {
    assertWellFormedUnicode(text, "unicode");
  } catch (error) {
    if (error instanceof ToolError) return true;
    throw error;
  }
  return text.includes("\uFEFF");
}

function identity(text: string) {
  const match = /^([^<>]*)<([^<>\s]+)>$/u.exec(text);
  if (!match) return null;
  return { name: match[1].replace(/^[ \t]+|[ \t]+$/gu, ""), email: match[2] };
}

function format(name: string, email: string) {
  return (name ? name + " " : "") + "<" + email + ">";
}

export function inspectMailmap(rules: string, contacts: string): Inspection {
  if (exceedsUtf8Bytes(rules, MAILMAP_LIMITS.bytes) || exceedsUtf8Bytes(contacts, MAILMAP_LIMITS.bytes)) {
    return { kind: "size" };
  }
  const byEmail = new Map<string, Mapping>();
  const byName = new Map<string, Mapping>();
  let count = 0;
  for (const [index, raw] of rules.split(/\r?\n/u).entries()) {
    const line = index + 1;
    if (unsupported(raw)) return { kind: "rule", line };
    const text = raw.replace(/^[ \t]+|[ \t]+$/gu, "");
    if (!text || raw.startsWith("#")) continue;
    if (++count > MAILMAP_LIMITS.entries) return { kind: "ruleLimit", line };

    // Keep comments separate from identity fields. Reject ambiguous extra addresses.
    const body = text.replace(/[ \t]+#[^<>]*$/u, "");
    const end = body.indexOf(">") + 1;
    const canonical = identity(body.slice(0, end));
    const alias = end < body.length ? identity(body.slice(end)) : null;
    if (!canonical || body.includes("#") || (end < body.length && !alias) || (!canonical.name && !alias?.email) ||
        (alias?.name && !canonical.name)) return { kind: "rule", line };

    const key = fold(alias?.email ?? canonical.email);
    const mapping: Mapping = {};
    if (canonical.name) mapping.name = { value: canonical.name, line };
    if (alias) mapping.email = { value: canonical.email, line };
    // Specific rules win as a pair. Simple rules can update just one field.
    if (alias?.name) byName.set(key + "\0" + fold(alias.name), mapping);
    else byEmail.set(key, { ...byEmail.get(key), ...mapping });
  }

  const rows: Row[] = [];
  for (const [index, raw] of contacts.split(/\r?\n/u).entries()) {
    const line = index + 1;
    if (unsupported(raw)) return { kind: "contact", line };
    if (/^[ \t]*$/u.test(raw)) continue;
    if (rows.length >= MAILMAP_LIMITS.entries) return { kind: "contactLimit", line };
    const contact = /^[^<>\s@]+@[^<>\s@]+$/u.test(raw) ? { name: "", email: raw } : identity(raw);
    if (!contact || /^[ \t]/u.test(raw)) return { kind: "contact", line };

    const { name, email } = contact;
    const key = fold(email);
    const match = byName.get(key + "\0" + fold(name)) ?? byEmail.get(key);
    const sources = new Set<number>();
    if (match?.name) sources.add(match.name.line);
    if (match?.email) sources.add(match.email.line);
    rows.push({
      line, before: format(name, email), after: format(match?.name?.value ?? name, match?.email?.value ?? email),
      rules: [...sources].sort((a, b) => a - b),
    });
  }
  return { kind: "report", rows, changed: rows.filter(row => row.before !== row.after).length };
}
