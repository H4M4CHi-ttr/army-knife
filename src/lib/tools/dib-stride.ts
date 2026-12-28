/** Minimum DWORD-aligned layout for uncompressed, packed Windows DIB rows. */
export const dibBitDepths = [1, 4, 8, 16, 24, 32] as const;

function positiveDimension(text: string): bigint | null {
  if (!text.length || text.length > 10 || /[^0-9]/.test(text)) return null;
  const value = BigInt(text);
  return value > 0n && value <= 2147483647n ? value : null;
}

export function dibLayout(widthText: string, heightText: string, bpp: number) {
  const width = positiveDimension(widthText), height = positiveDimension(heightText);
  if (width === null || height === null || !dibBitDepths.some(depth => depth === bpp)) return null;
  const bits = width * BigInt(bpp);
  const packed = (bits + 7n) / 8n;
  const stride = ((packed + 3n) / 4n) * 4n;
  return { packed, tail: packed * 8n - bits, pad: stride - packed, stride, total: stride * height };
}
