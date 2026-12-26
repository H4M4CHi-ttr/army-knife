export const sectorFormats = {
  "512n": [512n, 512n], "512e": [512n, 4096n], "4Kn": [4096n, 4096n],
} as const;
export type SectorFormat = keyof typeof sectorFormats;

function unsigned(value: string): bigint | null {
  if (!value || value.length > 20 || /[^0-9]/.test(value)) return null;
  return BigInt(value);
}

export function sectorBoundary(format: SectorFormat, lba: string, byteLength: string, alignment: string) {
  const [logical, physical] = sectorFormats[format];
  const block = unsigned(lba);
  const length = unsigned(byteLength);
  const bias = alignment === "" ? null : unsigned(alignment);
  if (block === null || length === null || (alignment !== "" &&
      (bias === null || bias >= physical || bias % logical !== 0n))) return null;
  const start = block * logical;
  const end = start + length;
  const range = `[${start}, ${end}) B`;
  if (length === 0n) return { range, span: null, touched: 0n, full: 0n, partial: 0n };
  if (bias === null) return { range, span: null, touched: null, full: null, partial: null };
  const first = start + bias;
  const limit = end + bias;
  const firstSector = first / physical;
  const lastSector = (limit - 1n) / physical;
  const span = firstSector === lastSector ? String(firstSector) : `${firstSector} … ${lastSector}`;
  const touched = lastSector - firstSector + 1n;
  const candidates = limit / physical - (first + physical - 1n) / physical;
  const full = candidates > 0n ? candidates : 0n;
  return { range, span, touched, full, partial: touched - full };
}
