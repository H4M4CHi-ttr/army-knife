export interface AtlasBleedInput {
  width: string; height: string; x: string; y: string;
  spriteWidth: string; spriteHeight: string; maxLevel: string;
  left: string; top: string; right: string; bottom: string;
}

export const atlasSample: AtlasBleedInput = {
  width: "64", height: "64", x: "19", y: "16", spriteWidth: "16", spriteHeight: "16",
  maxLevel: "2", left: "4", top: "4", right: "4", bottom: "4",
};

const edges = ["left", "top", "right", "bottom"] as const;
export type Edge = (typeof edges)[number];
type Borders = Record<Edge, number>;
type Rect = { x0: number; y0: number; x1: number; y1: number };

function uint(text: string, max: number) {
  if (!text.length || text.length > String(max).length || /[^0-9]/.test(text)) return null;
  const n = Number(text);
  return n <= max ? n : null;
}

function powerOfTwo(n: number) {
  return n > 0 && (n & (n - 1)) === 0;
}

function extend(rect: Rect, p: Borders): Rect {
  return { x0: rect.x0 - p.left, y0: rect.y0 - p.top, x1: rect.x1 + p.right, y1: rect.y1 + p.bottom };
}

function inside(rect: Rect, width: number, height: number) {
  return rect.x0 >= 0 && rect.y0 >= 0 && rect.x1 <= width && rect.y1 <= height;
}

function mapBorders(fn: (edge: Edge) => number): Borders {
  return { left: fn("left"), top: fn("top"), right: fn("right"), bottom: fn("bottom") };
}

// Positive linear taps within one conventional mip; each tap represents its
// entire aligned box of source texels. An exactly zero-weight tap contributes nothing.
function footprint(lo: number, hi: number, stride: number) {
  return [stride * Math.floor(lo / stride - 0.5), stride * (Math.ceil(hi / stride - 0.5) + 1)] as const;
}

type Status = "covered" | "short" | "outside";

export function inspectAtlasBleed(input: AtlasBleedInput) {
  const width = uint(input.width, 32768), height = uint(input.height, 32768);
  const x = uint(input.x, 32768), y = uint(input.y, 32768);
  const w = uint(input.spriteWidth, 32768), h = uint(input.spriteHeight, 32768);
  const maxLevel = uint(input.maxLevel, 15);
  const left = uint(input.left, 32768), top = uint(input.top, 32768);
  const right = uint(input.right, 32768), bottom = uint(input.bottom, 32768);
  if (width === null || height === null || !powerOfTwo(width) || !powerOfTwo(height) ||
      x === null || y === null || w === null || h === null || w === 0 || h === 0 ||
      maxLevel === null || 2 ** maxLevel > Math.min(width, height) ||
      left === null || top === null || right === null || bottom === null) return null;
  const crop = { x0: x, y0: y, x1: x + w, y1: y + h };
  const padding = { left, top, right, bottom };
  const padded = extend(crop, padding);
  if (!inside(padded, width, height)) return null;
  const levels = Array.from({ length: maxLevel + 1 }, (_, level) => {
    const stride = 2 ** level;
    const [x0, x1] = footprint(crop.x0, crop.x1, stride);
    const [y0, y1] = footprint(crop.y0, crop.y1, stride);
    const bounds = { x0, y0, x1, y1 };
    const required = {
      left: crop.x0 - x0, top: crop.y0 - y0, right: x1 - crop.x1, bottom: y1 - crop.y1,
    };
    const missing = mapBorders(edge => Math.max(0, required[edge] - padding[edge]));
    const status: Status = !inside(bounds, width, height) ? "outside"
      : edges.some(edge => missing[edge] > 0) ? "short" : "covered";
    return { level, stride, required, missing, status };
  });
  const required = mapBorders(edge => Math.max(...levels.map(row => row.required[edge])));
  const bounds = extend(crop, required);
  const firstIssue = levels.find(row => row.status !== "covered") ?? null;
  // Show the union of selected levels and available padding, not a particular GPU sample.
  const diagram = {
    x0: Math.min(bounds.x0, padded.x0), y0: Math.min(bounds.y0, padded.y0),
    x1: Math.max(bounds.x1, padded.x1), y1: Math.max(bounds.y1, padded.y1),
  };
  return { crop, padded, bounds, diagram, required, levels, firstIssue };
}
