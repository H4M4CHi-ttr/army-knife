import { scanDelimited } from "./delimited.ts";
import { ToolError } from "./errors.ts";

export const PG_SEQUENCE_LIMITS = { bytes: 16 * 1024, rows: 100 } as const;

const headings = ["schemaname", "sequencename", "min_value", "max_value", "increment_by", "cycle", "last_value"];
const encoder = new TextEncoder();
const minInt64 = -(1n << 63n);
const maxInt64 = (1n << 63n) - 1n;

export const PG_SEQUENCE_QUERY = `COPY (
  SELECT ${headings.join(", ")}
  FROM pg_catalog.pg_sequences
  WHERE schemaname = 'public'
  ORDER BY schemaname, sequencename
) TO STDOUT WITH (FORMAT csv, HEADER true, ENCODING 'UTF8');`;

export const PG_SEQUENCE_SAMPLE = [
  headings.join(","),
  "public,orders_id_seq,1,9223372036854775807,2,f,9223372036854775802",
  "public,descending_seq,-10,10,-3,t,-8",
  "public,unseen_seq,1,2147483647,1,f,",
].join("\n");

type Boundary =
  | { kind: "unknown" }
  | { kind: "stop"; remaining: bigint; finalValue: bigint | null }
  | { kind: "wrap"; remaining: bigint; finalValue: bigint | null; restartValue: bigint };

type Sequence = { schema: string; name: string; boundary: Boundary };
type Inspection =
  | { kind: "report"; rows: Sequence[] }
  | { kind: "size" | "rowLimit" | "header" | "encoding" }
  | { kind: "record" | "duplicate" | "csv"; record: number };

function int64(text: string): bigint | null {
  if (text.length > 20 || !/^-?[0-9]+$/u.test(text)) return null;
  const value = BigInt(text);
  return value < minInt64 || value > maxInt64 ? null : value;
}

function inspectRow(cells: string[]): Sequence | null {
  if (cells.length !== headings.length) return null;
  const [schema, name, rawMin, rawMax, rawStep, rawCycle, rawLast] = cells;
  const min = int64(rawMin);
  const max = int64(rawMax);
  const step = int64(rawStep);
  const last = int64(rawLast);
  if (!schema || !name || min === null || max === null || min >= max ||
      step === null || step === 0n || (rawCycle !== "t" && rawCycle !== "f") ||
      (rawLast !== "" && (last === null || last < min || last > max))) {
    return null;
  }

  if (last === null) return { schema, name, boundary: { kind: "unknown" } };

  // Caches already reserved through last_value are outside this calculation.
  const ascending = step > 0n;
  const remaining = ascending ? (max - last) / step : (last - min) / -step;
  const finalValue = remaining === 0n ? null : last + remaining * step;
  const boundary: Boundary = rawCycle === "t"
    ? { kind: "wrap", remaining, finalValue, restartValue: ascending ? min : max }
    : { kind: "stop", remaining, finalValue };
  return { schema, name, boundary };
}

function compareHeadroom(a: Sequence, b: Sequence): number {
  if (a.boundary.kind === "unknown") return b.boundary.kind === "unknown" ? 0 : 1;
  if (b.boundary.kind === "unknown") return -1;
  const difference = a.boundary.remaining - b.boundary.remaining;
  return difference < 0n ? -1 : difference > 0n ? 1 : 0;
}

export function inspectPgSequences(input: string): Inspection {
  if (input.length > PG_SEQUENCE_LIMITS.bytes || encoder.encode(input).byteLength > PG_SEQUENCE_LIMITS.bytes) {
    return { kind: "size" };
  }
  if (input.includes("\0") || /\p{Surrogate}/u.test(input)) return { kind: "encoding" };

  const records = scanDelimited(input.replace(/^\uFEFF/u, ""), ",", { columns: headings.length });
  const rows: Sequence[] = [];
  const seen = new Set<string>();
  let record = 1;
  try {
    const header = records.next().value;
    if (!header || header.length !== headings.length || !headings.every((name, i) => header[i] === name)) {
      return { kind: "header" };
    }
    record++;
    for (const cells of records) {
      if (rows.length >= PG_SEQUENCE_LIMITS.rows) return { kind: "rowLimit" };
      const row = inspectRow(cells);
      if (!row) return { kind: "record", record };
      const identity = JSON.stringify([row.schema, row.name]);
      if (seen.has(identity)) return { kind: "duplicate", record };
      seen.add(identity);
      rows.push(row);
      record++;
    }
  } catch (error) {
    if (!(error instanceof ToolError)) throw error;
    return { kind: "csv", record };
  }
  return { kind: "report", rows: rows.sort(compareHeadroom) };
}
