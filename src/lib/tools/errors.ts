const utf8Encoder = new TextEncoder();

/** Stable codes let the UI translate errors without exposing input contents. */
export class ToolError extends Error {
  readonly code: string;
  readonly detail: string;

  constructor(code: string, detail = "") {
    super(detail || code);
    this.name = "ToolError";
    this.code = code;
    this.detail = detail;
  }
}

export function exceedsUtf8Bytes(input: string, maxBytes: number): boolean {
  // The cheap UTF-16 length check avoids allocating an encoded copy for obviously large input.
  return input.length > maxBytes || utf8Encoder.encode(input).byteLength > maxBytes;
}

export function assertInputSize(input: string, maxBytes: number): void {
  if (exceedsUtf8Bytes(input, maxBytes)) {
    throw new ToolError("INPUT_TOO_LARGE", String(maxBytes));
  }
}

/** Rejects lone UTF-16 surrogates so lossy U+FFFD replacement never silently alters input. */
export function assertWellFormedUnicode(input: string, code: string): void {
  for (let index = 0; index < input.length; index++) {
    const unit = input.charCodeAt(index);
    if (unit >= 0xd800 && unit <= 0xdbff) {
      const next = input.charCodeAt(++index);
      if (!(next >= 0xdc00 && next <= 0xdfff)) throw new ToolError(code);
    } else if (unit >= 0xdc00 && unit <= 0xdfff) {
      throw new ToolError(code);
    }
  }
}

/** Detects ASCII C0 control characters (U+0000..U+001F) and optionally DEL (U+007F). */
export function hasAsciiControl(input: string, includeDelete = true): boolean {
  for (let index = 0; index < input.length; index++) {
    const code = input.charCodeAt(index);
    if (code <= 0x1f || (includeDelete && code === 0x7f)) return true;
  }
  return false;
}
