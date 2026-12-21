export const widthFields = ["width", "min-width", "max-width", "padding", "border-width"] as const;
export type WidthField = typeof widthFields[number];
export type WidthInput = Record<WidthField, string>;
export const widthSample: WidthInput = {
  width: "400", "min-width": "320", "max-width": "280", padding: "16", "border-width": "2",
};

export function validWidth(key: WidthField, value: string) {
  return (key === "max-width" && value === "none") || /^[0-9]{1,4}$/u.test(value);
}

export function compareWidths(input: WidthInput) {
  if (!widthFields.every(key => validWidth(key, input[key]))) return null;
  const width = Number(input.width);
  const min = Number(input["min-width"]);
  const max = input["max-width"] === "none" ? Infinity : Number(input["max-width"]);
  const padding = Number(input.padding);
  const border = Number(input["border-width"]);
  const edges = 2 * (padding + border);
  // CSS 2.2 §10.4 applies the maximum before the minimum.
  const capped = Math.min(width, max);
  const target = Math.max(min, capped);
  const rule = min > capped ? "min-width" : width > max ? "max-width" : "width";
  // CSS Sizing 3 §3.3 floors the inner size at zero.
  const inner = Math.max(0, target - edges);
  return {
    target, rule, conflict: min > max, floor: edges > target, edges, padding, border,
    scale: Math.max(1, target + edges),
    boxes: [
      { sizing: "content-box", content: target, total: target + edges },
      { sizing: "border-box", content: inner, total: inner + edges },
    ],
  };
}
