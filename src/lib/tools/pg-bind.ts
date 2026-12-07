export const PG_BIND_LIMITS = { bytes: 8192, positions: 128, references: 256 } as const;
export const PG_BIND_SAMPLE = "SELECT $3::text[], '$9', $1, $3, $5 /* $8 */";
export const PG_BIND_SAMPLE_COUNT = "4";

type BindError = "size" | "count" | "character" | "unclosed" | "position" | "references";
type BindRow = { position: number; occurrences: number; supplied: boolean };
type BindReport = { order: number[]; rows: BindRow[] };

const encoder = new TextEncoder();
const identifierStart = /[A-Za-z_\u0080-\uFFFF]/;
const identifierPart = /[A-Za-z_0-9$\u0080-\uFFFF]*/y;
const dollarQuote = /\$(?:[A-Za-z_\u0080-\uFFFF][A-Za-z_0-9\u0080-\uFFFF]*)?\$/y;
const parameter = /\$(\d+)/y;
const lineComment = /[^\r\n]*/y;
const sqlWhitespace = /[ \t\f\v\r\n]/;

function escapeContinuation(sql: string, start: number) {
  let newline = false;
  let i = start;
  while (i < sql.length) {
    if (sql.startsWith("--", i)) {
      lineComment.lastIndex = i + 2;
      lineComment.test(sql);
      i = lineComment.lastIndex;
    } else if (sqlWhitespace.test(sql[i])) {
      newline ||= sql[i] === "\r" || sql[i] === "\n";
      i++;
    } else {
      break;
    }
  }
  return newline && sql[i] === "'" ? i : -1;
}

export function exceedsPgBindBytes(sql: string) {
  return sql.length > PG_BIND_LIMITS.bytes || encoder.encode(sql).length > PG_BIND_LIMITS.bytes;
}

function skipQuote(sql: string, start: number, escapes: boolean) {
  const quote = sql[start];
  for (let i = start + 1; i < sql.length; i++) {
    if (escapes && sql[i] === "\\") {
      i++;
    } else if (sql[i] === quote) {
      if (sql[i + 1] === quote) {
        i++;
      } else {
        if (escapes) {
          const continuation = escapeContinuation(sql, i + 1);
          if (continuation !== -1) {
            i = continuation;
            continue;
          }
        }
        return i + 1;
      }
    }
  }
  return -1;
}

function skipBlockComment(sql: string, start: number) {
  let depth = 1;
  for (let i = start + 2; i < sql.length; i++) {
    if (sql.startsWith("/*", i)) {
      depth++;
      i++;
    } else if (sql.startsWith("*/", i)) {
      depth--;
      if (depth === 0) return i + 2;
      i++;
    }
  }
  return -1;
}

export function inspectPgBind(sql: string, suppliedCount: string): BindReport | BindError {
  if (exceedsPgBindBytes(sql)) return "size";
  if (/\p{Cs}/u.test(sql) || sql.includes("\0")) return "character";
  if (!/^\d{1,3}$/.test(suppliedCount) || Number(suppliedCount) > PG_BIND_LIMITS.positions) return "count";
  const supplied = Number(suppliedCount);
  const order: number[] = [];
  const counts = new Map<number, number>();

  let i = 0;
  while (i < sql.length) {
    const char = sql[i];
    const escapeString = (char === "E" || char === "e") && sql[i + 1] === "'";
    if (escapeString || char === "'" || char === '"') {
      i = skipQuote(sql, escapeString ? i + 1 : i, escapeString);
    } else if (sql.startsWith("--", i)) {
      lineComment.lastIndex = i + 2;
      lineComment.test(sql);
      i = lineComment.lastIndex;
    } else if (sql.startsWith("/*", i)) {
      i = skipBlockComment(sql, i);
    } else if (identifierStart.test(char)) {
      identifierPart.lastIndex = i + 1;
      identifierPart.test(sql);
      i = identifierPart.lastIndex;
    } else if (char === "$") {
      dollarQuote.lastIndex = i;
      parameter.lastIndex = i;
      const delimiter = dollarQuote.exec(sql)?.[0];
      if (delimiter) {
        const close = sql.indexOf(delimiter, dollarQuote.lastIndex);
        i = close === -1 ? -1 : close + delimiter.length;
      } else {
        const match = parameter.exec(sql);
        if (!match) {
          i++;
          continue;
        }
        const position = Number(match[1]);
        if (position < 1 || position > PG_BIND_LIMITS.positions ||
            identifierStart.test(sql[parameter.lastIndex] ?? "")) return "position";
        if (order.length === PG_BIND_LIMITS.references) return "references";
        order.push(position);
        counts.set(position, (counts.get(position) ?? 0) + 1);
        i = parameter.lastIndex;
      }
    } else {
      i++;
    }
    if (i === -1) return "unclosed";
  }

  const rows = Array.from(counts, ([position, occurrences]) => ({
    position, occurrences, supplied: position <= supplied,
  }));
  for (let position = 1; position <= supplied; position++) {
    if (!counts.has(position)) rows.push({ position, occurrences: 0, supplied: true });
  }
  return { order, rows };
}
