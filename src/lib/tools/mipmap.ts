/** Tightly packed 2D image payload; not a resource allocation or an upload pitch. */
export const mipFormats = {
  RGBA8: { side: 1, bytes: 4 },
  BC1: { side: 4, bytes: 8 },
  BC3: { side: 4, bytes: 16 },
} as const;
export type MipFormat = keyof typeof mipFormats;

const dimension = (text: string) => {
  if (!text.length || text.length > 5 || /[^0-9]/.test(text)) return 0;
  const n = Number(text);
  return n <= 65536 ? n : 0;
};

export function mipLayout(w: string, h: string, format: MipFormat) {
  let width = dimension(w), height = dimension(h);
  if (!width || !height || !Object.hasOwn(mipFormats, format)) return null;
  const { side, bytes } = mipFormats[format];
  const levels: { width: number; height: number; bytes: number }[] = [];
  let total = 0;
  // At most 17 levels. Tight sizes fit exactly in Number even at 65536² × 4.
  for (;;) {
    const size = Math.ceil(width / side) * Math.ceil(height / side) * bytes;
    levels.push({ width, height, bytes: size });
    total += size;
    if (width === 1 && height === 1) break;
    width = Math.max(1, Math.floor(width / 2));
    height = Math.max(1, Math.floor(height / 2));
  }
  return { levels, total };
}
