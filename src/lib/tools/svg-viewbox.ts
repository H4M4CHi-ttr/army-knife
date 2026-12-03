export const viewBoxFields = ["minX", "minY", "boxWidth", "boxHeight", "viewportWidth", "viewportHeight"] as const;
export type ViewBoxField = (typeof viewBoxFields)[number];

export const viewBoxAlignments = {
  none: [0, 0],
  xMinYMin: [0, 0],
  xMidYMin: [0.5, 0],
  xMaxYMin: [1, 0],
  xMinYMid: [0, 0.5],
  xMidYMid: [0.5, 0.5],
  xMaxYMid: [1, 0.5],
  xMinYMax: [0, 1],
  xMidYMax: [0.5, 1],
  xMaxYMax: [1, 1],
} as const;
export type ViewBoxAlignment = keyof typeof viewBoxAlignments;

export const viewBoxSample = {
  minX: "0",
  minY: "0",
  boxWidth: "100",
  boxHeight: "100",
  viewportWidth: "240",
  viewportHeight: "120",
} satisfies Record<ViewBoxField, string>;

export const viewBoxInputLimit = 24;

export function parseViewBoxNumber(input: string, dimension: boolean): number | null {
  if (input.length > viewBoxInputLimit) return null;
  const trimmed = input.trim();
  if (!/^[+-]?(?:\d+(?:\.\d{0,6})?|\.\d{1,6})$/.test(trimmed)) return null;
  const value = Number(trimmed);
  if (Math.abs(value) > 1_000_000 || (dimension && value <= 0)) return null;
  return value;
}

export function fitViewBox(
  { minX, minY, boxWidth, boxHeight, viewportWidth, viewportHeight }: Record<ViewBoxField, number>,
  alignment: ViewBoxAlignment,
  mode: "meet" | "slice",
) {
  const ratioX = viewportWidth / boxWidth;
  const ratioY = viewportHeight / boxHeight;
  const uniform = (mode === "meet" ? Math.min : Math.max)(ratioX, ratioY);
  const stretch = alignment === "none";
  const scaleX = stretch ? ratioX : uniform;
  const scaleY = stretch ? ratioY : uniform;
  const [anchorX, anchorY] = viewBoxAlignments[alignment];
  // Keep the limiting edge exact when multiplying back would introduce round-off.
  const width = scaleX === ratioX ? viewportWidth : boxWidth * scaleX;
  const height = scaleY === ratioY ? viewportHeight : boxHeight * scaleY;
  const x = (viewportWidth - width) * anchorX;
  const y = (viewportHeight - height) * anchorY;
  const translateX = x - minX * scaleX;
  const translateY = y - minY * scaleY;
  return {
    scaleX, scaleY, translateX, translateY,
    fitted: { x, y, width, height },
    viewport: { x: 0, y: 0, width: viewportWidth, height: viewportHeight },
    // Uniform meet/slice always contains one rectangle in the other.
    visible: mode === "meet" && !stretch ? { x, y, width, height } : { x: 0, y: 0, width: viewportWidth, height: viewportHeight },
  };
}

export const previewWidth = 360;
export const previewHeight = 200;

export function makeViewBoxPreview({ fitted, viewport, visible }: ReturnType<typeof fitViewBox>) {
  const scale = Math.min((previewWidth - 24) / Math.max(viewport.width, fitted.width),
    (previewHeight - 24) / Math.max(viewport.height, fitted.height));
  const offsetX = (previewWidth - Math.max(viewport.width, fitted.width) * scale) / 2 - Math.min(0, fitted.x) * scale;
  const offsetY = (previewHeight - Math.max(viewport.height, fitted.height) * scale) / 2 - Math.min(0, fitted.y) * scale;
  const place = ({ x, y, width, height }: typeof fitted) => ({
    x: offsetX + x * scale,
    y: offsetY + y * scale,
    width: width * scale,
    height: height * scale,
  });
  return {
    fitted: place(fitted),
    viewport: place(viewport),
    visible: place(visible),
    thin: Math.min(fitted.width, fitted.height, viewport.width, viewport.height, visible.width, visible.height) * scale < 2,
  };
}
