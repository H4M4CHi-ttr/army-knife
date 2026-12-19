export const modes = ["cover", "contain", "fill", "none", "scale-down"] as const;
export type Fit = typeof modes[number];
export const dimensions = ["width", "height", "boxWidth", "boxHeight"] as const;
export type Dimension = typeof dimensions[number];
export const sample = { width: "1600", height: "900", boxWidth: "600", boxHeight: "600" };

export function validDimension(value: string) {
  return /^[0-9]{1,5}$/u.test(value) && Number(value) >= 1 && Number(value) <= 16384;
}

// CSS Images 3 §§4.5–4.6. Percentage offsets use the remaining space,
// including negative space when the image extends past the content box.
export function placeImage(input: Record<Dimension, string>, mode: Fit, x: number, y: number) {
  if (!dimensions.every(key => validDimension(input[key])) ||
      ![x, y].every(p => Number.isInteger(p) && p >= 0 && p <= 100)) return null;
  const [w, h, bw, bh] = dimensions.map(key => Number(input[key]));
  const contain = Math.min(bw / w, bh / h);
  const scale = { cover: Math.max(bw / w, bh / h), contain, none: 1, "scale-down": Math.min(1, contain), fill: 1 }[mode];
  const width = mode === "fill" ? bw : w * scale;
  const height = mode === "fill" ? bh : h * scale;
  const left = (bw - width) * x / 100;
  const top = (bh - height) * y / 100;
  // Compare integer cross-products to avoid reporting tiny phantom crops
  // on the constrained edge when a division rounds upwards.
  const cropX = mode === "none" ? w > bw : mode === "cover" && w * bh > h * bw;
  const cropY = mode === "none" ? h > bh : mode === "cover" && h * bw > w * bh;
  const visibleWidth = cropX ? bw / scale : w;
  const visibleHeight = cropY ? bh / scale : h;
  const source = { left: (w - visibleWidth) * x / 100, top: (h - visibleHeight) * y / 100,
    width: visibleWidth, height: visibleHeight };
  const css = "object-fit: " + mode + ";\nobject-position: " + x + "% " + y + "%;";
  return { w, h, bw, bh, left, top, width, height, source, css };
}
