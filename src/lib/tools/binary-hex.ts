import { ToolError } from "./errors";

export const BINARY_HEX_LIMITS = {
  fileBytes: 2 ** 40,
  hexCharacters: 64 * 1024,
  pageBytes: 512,
  searchBytes: 4 * 1024 * 1024,
  instantSearchBytes: 4096,
  patternBytes: 256,
  patternCharacters: 1024,
  previewMatches: 64,
  offsetCharacters: 18,
} as const;

export type BinarySource = Blob | Uint8Array;
export interface BinaryRange { start: number; end: number }
export interface BinarySearch { pattern: Uint8Array; range: BinaryRange }
export interface BinarySearchReport { total: number; offsets: number[] }

export function parseBinaryHex(
  input: string,
  maxCharacters: number = BINARY_HEX_LIMITS.hexCharacters,
  limitCode = "BINARY_HEX_TEXT_LIMIT",
): Uint8Array {
  if (input.length > maxCharacters) throw new ToolError(limitCode);
  if (!/^(?:[0-9A-Fa-f]{2}|[ \t\r\n])*$/.test(input)) throw new ToolError("BINARY_HEX_SYNTAX");
  const clean = input.replace(/[ \t\r\n]/g, "");
  const bytes = new Uint8Array(clean.length / 2);
  for (let index = 0; index < bytes.length; index++) {
    bytes[index] = Number.parseInt(clean.slice(index * 2, index * 2 + 2), 16);
  }
  return bytes;
}

export function parseBinaryOffset(text: string): number {
  if (text.length > BINARY_HEX_LIMITS.offsetCharacters || !/^(?:[0-9]+|0[xX][0-9A-Fa-f]+)$/.test(text)) {
    throw new ToolError("BINARY_HEX_OFFSET");
  }
  const value = Number(text);
  if (!Number.isSafeInteger(value)) throw new ToolError("BINARY_HEX_OFFSET");
  return value;
}

export function calculateBinaryPage(size: number, start: number): BinaryRange {
  if (!Number.isSafeInteger(size) || size < 0 || size > BINARY_HEX_LIMITS.fileBytes) {
    throw new ToolError("BINARY_HEX_FILE_LIMIT");
  }
  if (!Number.isSafeInteger(start) || start < 0 || start > size) throw new ToolError("BINARY_HEX_OFFSET");
  return { start, end: Math.min(size, start + BINARY_HEX_LIMITS.pageBytes) };
}

export function sliceBinary(source: BinarySource, { start, end }: BinaryRange): BinarySource {
  return source.slice(start, end);
}

export function readBinarySlice(source: BinarySource, length: number): Uint8Array | Promise<Uint8Array> {
  if (source instanceof Uint8Array) {
    if (source.byteLength !== length) throw new ToolError("BINARY_HEX_READ");
    return source;
  }
  if (source.size !== length) throw new ToolError("BINARY_HEX_READ");
  if (!length) return new Uint8Array();
  return source.arrayBuffer().then(buffer => {
    if (buffer.byteLength !== length) throw new ToolError("BINARY_HEX_READ");
    return new Uint8Array(buffer);
  }, () => { throw new ToolError("BINARY_HEX_READ"); });
}

export function formatBinaryOffset(offset: number, width = 8): string {
  return "0x" + offset.toString(16).padStart(width, "0");
}

export function formatBinaryDump(bytes: Uint8Array, start: number): string {
  const width = Math.max(8, (start + bytes.length - 1).toString(16).length);
  const rows: string[] = [];
  for (let index = 0; index < bytes.length; index += 16) {
    const row = bytes.subarray(index, index + 16);
    const hex: string[] = [];
    let ascii = "";
    for (const byte of row) {
      hex.push(byte.toString(16).toUpperCase().padStart(2, "0"));
      ascii += byte >= 0x20 && byte <= 0x7e ? String.fromCharCode(byte) : ".";
    }
    rows.push(`${formatBinaryOffset(start + index, width)}  ${hex.join(" ").padEnd(47)}  |${ascii}|\n`);
  }
  return rows.join("");
}

export function escapeBinaryControls(text: string): string {
  return text.replace(/[\p{Cc}\p{Cf}\p{Zl}\p{Zp}]/gu, character =>
    "\\u{" + character.codePointAt(0)!.toString(16).toUpperCase().padStart(4, "0") + "}",
  );
}

export function decodeBinaryPreview(bytes: Uint8Array): string {
  // Decoding starts at the requested byte. As part of the data, any BOM is visible.
  return escapeBinaryControls(new TextDecoder("utf-8", { ignoreBOM: true }).decode(bytes));
}

export function prepareBinarySearch(size: number, hex: string, offset: string, length: string): BinarySearch {
  const pattern = parseBinaryHex(hex, BINARY_HEX_LIMITS.patternCharacters, "BINARY_HEX_PATTERN_LIMIT");
  if (pattern.byteLength < 1 || pattern.byteLength > BINARY_HEX_LIMITS.patternBytes) {
    throw new ToolError("BINARY_HEX_PATTERN_LIMIT");
  }
  const start = parseBinaryOffset(offset);
  const count = parseBinaryOffset(length);
  // Avoid computing an unchecked sum that could exceed safe integer precision.
  if (count < 1 || count > BINARY_HEX_LIMITS.searchBytes || start > size - count) {
    throw new ToolError("BINARY_HEX_RANGE");
  }
  return { pattern, range: { start, end: start + count } };
}

/** Knuth–Morris–Pratt retains overlap while scanning each search window in linear time. */
export function findBinaryPattern(bytes: Uint8Array, pattern: Uint8Array, start: number): BinarySearchReport {
  if (pattern.length < 1 || pattern.length > BINARY_HEX_LIMITS.patternBytes) {
    throw new ToolError("BINARY_HEX_PATTERN_LIMIT");
  }
  const prefix = new Uint16Array(pattern.length);
  for (let index = 1, matched = 0; index < pattern.length; index++) {
    while (matched > 0 && pattern[index] !== pattern[matched]) matched = prefix[matched - 1];
    if (pattern[index] === pattern[matched]) matched++;
    prefix[index] = matched;
  }

  const offsets: number[] = [];
  let total = 0;
  for (let index = 0, matched = 0; index < bytes.length; index++) {
    while (matched > 0 && bytes[index] !== pattern[matched]) matched = prefix[matched - 1];
    if (bytes[index] === pattern[matched]) matched++;
    if (matched === pattern.length) {
      total++;
      if (offsets.length < BINARY_HEX_LIMITS.previewMatches) offsets.push(start + index - pattern.length + 1);
      matched = prefix[matched - 1];
    }
  }
  return { total, offsets };
}
