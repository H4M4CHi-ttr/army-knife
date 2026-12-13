export const LSP_SAMPLE = "start\nA😀界z";
export const LSP_LIMIT = 16 * 1024;
export const encodings = ["UTF-8", "UTF-16", "UTF-32"] as const;
export type Encoding = typeof encodings[number];

type Conversion =
  | { kind: "size" | "unicode" | "lineError" | "characterError" | "range" | "split" }
  | {
      kind: "result";
      line: number;
      columns: Record<Encoding, number>;
      bytes: number;
      units: number;
      next: string | null;
      clamped: boolean;
    };

// LSP 3.17 uinteger, with a ten-digit limit on the editor fields.
function coordinate(text: string): number | null {
  return /^\d{1,10}$/u.test(text) && Number(text) <= 0x7fffffff ? Number(text) : null;
}

export function convertPosition(text: string, row: string, offset: string, encoding: Encoding): Conversion {
  const utf8 = new TextEncoder();
  if (text.length > LSP_LIMIT || utf8.encode(text).length > LSP_LIMIT) return { kind: "size" };
  // In Unicode mode the range matches lone surrogates only. Encoding one would silently substitute U+FFFD.
  if (/[\uD800-\uDFFF]/u.test(text)) return { kind: "unicode" };
  const line = coordinate(row);
  const character = coordinate(offset);
  if (line === null) return { kind: "lineError" };
  if (character === null) return { kind: "characterError" };

  // Keep the original terminator widths for document offsets, including the final empty line.
  const breaks = /\r\n?|\n/gu;
  for (let i = 0; i < line; i++) {
    if (!breaks.exec(text)) return { kind: "range" };
  }
  const start = breaks.lastIndex;
  const end = breaks.exec(text)?.index ?? text.length;
  const columns = { "UTF-8": 0, "UTF-16": 0, "UTF-32": 0 };
  let next: string | null = null;
  for (const scalar of text.slice(start, end)) {
    const code = scalar.codePointAt(0)!;
    if (columns[encoding] === character) {
      next = "U+" + code.toString(16).toUpperCase().padStart(4, "0");
      break;
    }
    columns["UTF-8"] += code <= 0x7f ? 1 : code <= 0x7ff ? 2 : code <= 0xffff ? 3 : 4;
    columns["UTF-16"] += scalar.length;
    columns["UTF-32"]++;
    if (columns[encoding] > character) return { kind: "split" };
  }
  return {
    kind: "result", line, columns, next, clamped: columns[encoding] < character,
    bytes: utf8.encode(text.slice(0, start)).length + columns["UTF-8"],
    units: start + columns["UTF-16"],
  };
}
