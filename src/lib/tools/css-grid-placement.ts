export const gridPlacementLimits = { characters: 48, explicitTracks: 12, totalTracks: 24 } as const;

export const gridPlacementSample = {
  rows: "3", columns: "3", row: "-6 / span 3", column: "2 / 6",
} as const;

type Placement = { kind: "line" | "span"; number: number };
export type GridAxis = {
  first: number;
  last: number;
  start: number;
  end: number;
  explicitEnd: number;
  before: number;
  after: number;
};

const trimCssSpace = (value: string) => value.replace(/^[\t\n\f\r ]+|[\t\n\f\r ]+$/g, "");
const integer = /^[+-]?[0-9]+$/;

export function parseExplicitTracks(value: string): number | null {
  if (value.length > gridPlacementLimits.characters) return null;
  const text = trimCssSpace(value);
  const count = Number(text);
  return integer.test(text) && count >= 1 && count <= gridPlacementLimits.explicitTracks ? count : null;
}

function parsePlacement(value: string): Placement | null {
  const [first, second, ...rest] = trimCssSpace(value).toLowerCase().split(/[\t\n\f\r ]+/);
  if (second === undefined) {
    const number = Number(first);
    return integer.test(first) && number !== 0 ? { kind: "line", number } : null;
  }
  const span = first === "span" ? second : first;
  const number = Number(span);
  if (rest.length || (first !== "span" && second !== "span") || !integer.test(span) || number <= 0) return null;
  return { kind: "span", number };
}

export function resolveGridAxis(
  explicitTracks: number,
  value: string,
): { grid: GridAxis } | { error: "length" | "syntax" | "tracks" } {
  if (value.length > gridPlacementLimits.characters) return { error: "length" };
  const [startText, endText, ...rest] = value.split("/");
  const startValue = parsePlacement(startText);
  const endValue = endText === undefined ? null : parsePlacement(endText);
  if (
    rest.length || !startValue || (endText !== undefined && !endValue) ||
    (startValue.kind === "span" && endValue?.kind !== "line")
  ) return { error: "syntax" };

  // No line index or span larger than this can fit in the preview, even
  // after shifting the implicit start. Bound numbers before doing arithmetic.
  const max = gridPlacementLimits.totalTracks + 1;
  if (Math.abs(startValue.number) > max || (endValue && Math.abs(endValue.number) > max)) {
    return { error: "tracks" };
  }

  // Coordinates are expressed relative to the first explicit line (1).
  const explicitEnd = explicitTracks + 1;
  const position = (line: number) => line < 0 ? explicitEnd + 1 + line : line;
  let start: number;
  let end: number;
  if (startValue.kind === "span") {
    end = position(endValue!.number);
    start = end - startValue.number;
  } else {
    start = position(startValue.number);
    end = endValue?.kind === "line" ? position(endValue.number) : start + (endValue?.number ?? 1);
    if (start > end) [start, end] = [end, start];
    if (start === end) end = start + 1;
  }

  const first = Math.min(1, start);
  const last = Math.max(explicitEnd, end);
  if (last - first > gridPlacementLimits.totalTracks) return { error: "tracks" };
  return { grid: { first, last, start, end, explicitEnd, before: 1 - first, after: last - explicitEnd } };
}

export function gridLineLabel(line: number, explicitEnd: number): string {
  const negative = line - explicitEnd - 1;
  if (line < 1) return String(negative);
  if (line > explicitEnd) return String(line);
  return `${line} · ${negative}`;
}
