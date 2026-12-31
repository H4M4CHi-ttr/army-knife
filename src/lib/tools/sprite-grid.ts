export interface SpriteGridInput {
  width: string; height: string; tileWidth: string; tileHeight: string;
  margin: string; gap: string; index: string;
}

export const spriteSample: SpriteGridInput = {
  width: "71", height: "39", tileWidth: "16", tileHeight: "16", margin: "2", gap: "1", index: "5",
};

function integer(text: string, min: number, max: number) {
  if (!text.length || text.length > String(max).length || /[^0-9]/.test(text)) return null;
  const value = Number(text);
  return value >= min && value <= max ? value : null;
}

// Two outside margins, but only n−1 internal gaps for n complete tiles.
function countAxis(size: number, tile: number, margin: number, gap: number) {
  return Math.max(0, Math.floor((size - 2 * margin + gap) / (tile + gap)));
}

export function locateSprite(input: SpriteGridInput) {
  const width = integer(input.width, 1, 65535), height = integer(input.height, 1, 65535);
  const tileWidth = integer(input.tileWidth, 1, 65535), tileHeight = integer(input.tileHeight, 1, 65535);
  const margin = integer(input.margin, 0, 65535), gap = integer(input.gap, 0, 65535);
  const index = integer(input.index, 0, 4294967295);
  if (width === null || height === null || tileWidth === null || tileHeight === null ||
      margin === null || gap === null || index === null) return null;
  const columns = countAxis(width, tileWidth, margin, gap), rows = countAxis(height, tileHeight, margin, gap);
  const total = columns * rows;
  const rect = index < total ? {
    x: margin + (index % columns) * (tileWidth + gap),
    y: margin + Math.floor(index / columns) * (tileHeight + gap),
    w: tileWidth, h: tileHeight,
  } : null;
  return { width, height, columns, rows, total, rect };
}
