export const PG_IDENTIFIER_LIMITS = { identifierBytes: 63, inputBytes: 8192, lines: 64, lineBytes: 512 } as const;

export type PgIdentifierMode = "preserve" | "fold-ascii";
type RowError = "lineBytes" | "bareCr" | "nul" | "surrogate" | "asciiSyntax";

interface PreviewRow {
  line: number;
  original: string;
  bytes: number;
  preview: string;
  previewBytes: number;
  truncated: boolean;
  error: null;
}

type Row = PreviewRow | { line: number; error: RowError };
interface Group {
  preview: string;
  lines: number[];
}

interface Report {
  rows: Row[];
  groups: Group[];
  limit: "inputBytes" | "lines" | null;
}

const encoder = new TextEncoder();
const decoder = new TextDecoder("utf-8", { ignoreBOM: true });
const asciiIdentifier = /^[A-Za-z_][A-Za-z0-9_$]*/;

export function exceedsPgIdentifierInputBytes(text: string): boolean {
  return text.length > PG_IDENTIFIER_LIMITS.inputBytes ||
    encoder.encode(text).byteLength > PG_IDENTIFIER_LIMITS.inputBytes;
}

/** Delimit edge spaces and escape invisible controls without changing the name used for comparison. */
export function formatPgIdentifier(text: string): string {
  return JSON.stringify(text).replace(/[\p{Cc}\p{Cf}\p{Zl}\p{Zp}\p{Default_Ignorable_Code_Point}]/gu, character =>
    "\\u{" + character.codePointAt(0)!.toString(16).toUpperCase().padStart(4, "0") + "}",
  );
}

function previewRow(line: number, original: string, mode: PgIdentifierMode): Row {
  if (original.includes("\r")) return { line, error: "bareCr" };
  if (original.includes("\0")) return { line, error: "nul" };
  if (/\p{Cs}/u.test(original)) return { line, error: "surrogate" };

  const source = encoder.encode(original);
  if (source.length > PG_IDENTIFIER_LIMITS.lineBytes) return { line, error: "lineBytes" };
  if (mode === "fold-ascii" && original.match(asciiIdentifier)?.[0] !== original) {
    return { line, error: "asciiSyntax" };
  }

  const normalized = mode === "fold-ascii" ? original.toLowerCase() : original;
  const truncated = source.length > PG_IDENTIFIER_LIMITS.identifierBytes;
  let previewBytes = Math.min(source.length, PG_IDENTIFIER_LIMITS.identifierBytes);
  let preview = normalized;
  if (truncated) {
    // An excluded continuation byte marks a code point that straddles the limit.
    // Walk back to its start and exclude the entire sequence.
    while ((source[previewBytes] & 0xc0) === 0x80) previewBytes--;
    preview = mode === "fold-ascii" ? normalized.slice(0, previewBytes) :
      decoder.decode(source.subarray(0, previewBytes));
  }
  return { line, original, bytes: source.length, preview, previewBytes, truncated, error: null };
}

/** Compares names under stock UTF-8 settings without interpreting SQL or database namespaces. */
export function analyzePgIdentifiers(input: string, mode: PgIdentifierMode): Report {
  if (exceedsPgIdentifierInputBytes(input)) return { limit: "inputBytes", rows: [], groups: [] };

  const lines = input.split(/\r?\n/);
  if (lines.at(-1) === "") lines.pop();
  if (lines.length > PG_IDENTIFIER_LIMITS.lines) return { limit: "lines", rows: [], groups: [] };

  const rows: Row[] = [];
  const byPreview = new Map<string, { lines: number[]; originals: Set<string> }>();
  lines.forEach((original, index) => {
    if (!original) return;
    const row = previewRow(index + 1, original, mode);
    rows.push(row);
    if (row.error !== null) return;

    let group = byPreview.get(row.preview);
    if (!group) {
      group = { lines: [], originals: new Set() };
      byPreview.set(row.preview, group);
    }
    group.lines.push(row.line);
    group.originals.add(original);
  });

  const groups: Group[] = [];
  for (const [preview, group] of byPreview) {
    if (group.originals.size > 1) groups.push({ preview, lines: group.lines });
  }
  return { rows, groups, limit: null };
}
