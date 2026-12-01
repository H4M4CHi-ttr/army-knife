export const CSS_FONT_WEIGHT_LIMITS = { requestBytes: 32, facesBytes: 2048, lines: 64 };
export const CSS_FONT_WEIGHT_SAMPLE = { request: "450", faces: "449\n475.25 500\n501" };

const SCALE = 1000;
const NORMAL = 400 * SCALE;
const MEDIUM = 500 * SCALE;
const BOLD = 700 * SCALE;
const encoder = new TextEncoder();

export function exceedsFontWeightLimit(value: string, field: "request" | "faces"): boolean {
  const bytes = field === "request" ? CSS_FONT_WEIGHT_LIMITS.requestBytes : CSS_FONT_WEIGHT_LIMITS.facesBytes;
  return value.length > bytes || encoder.encode(value).byteLength > bytes;
}

function trimSpaces(value: string): string {
  return value.replace(/^[ \t]+|[ \t]+$/g, "");
}

function parseWeight(value: string): number | undefined {
  if (value.toLowerCase() === "normal") return NORMAL;
  if (value.toLowerCase() === "bold") return BOLD;
  const parts = /^(\d+)(?:\.(\d{1,3}))?$/.exec(value);
  if (!parts || parts[0] !== value) return;
  const weight = Number(parts[1]) * SCALE + Number((parts[2] ?? "").padEnd(3, "0"));
  if (weight >= SCALE && weight <= SCALE * SCALE) return weight;
}

type Phase = "exact" | "toward500" | "above500" | "belowTarget" | "aboveTarget";
type Face = { min: number; max: number; line: number };
type FontWeightResult =
  | { weight: string; phase: Phase; lines: number[] }
  | { error: "request" | "requestSize" | "facesSize" | "lines" | "noFaces" }
  | { error: "face"; line: number };

function closestInFace(request: number, face: Face): { weight: number; phase: Phase } {
  if (request >= face.min && request <= face.max) return { weight: request, phase: "exact" };
  if (face.max < request) return { weight: face.max, phase: "belowTarget" };
  if (request < NORMAL || request > MEDIUM) return { weight: face.min, phase: "aboveTarget" };
  return { weight: face.min, phase: face.min <= MEDIUM ? "toward500" : "above500" };
}

export function inspectFontWeight(request: string, faceText: string): FontWeightResult {
  if (exceedsFontWeightLimit(request, "request")) return { error: "requestSize" };
  if (exceedsFontWeightLimit(faceText, "faces")) return { error: "facesSize" };
  const desired = parseWeight(trimSpaces(request));
  if (desired === undefined) return { error: "request" };

  const rows = faceText.split(/\r?\n/);
  if (rows.at(-1) === "") rows.pop();
  if (rows.length > CSS_FONT_WEIGHT_LIMITS.lines) return { error: "lines" };
  const faces: Face[] = [];
  for (const [index, row] of rows.entries()) {
    const text = trimSpaces(row);
    if (!text) continue;
    const parts = text.split(/[ \t]+/);
    const first = parseWeight(parts[0]);
    const last = parts.length === 1 ? first : parseWeight(parts[1]);
    if (parts.length > 2 || first === undefined || last === undefined) {
      return { error: "face", line: index + 1 };
    }
    // CSS Fonts 4 normalizes descending descriptor endpoints.
    faces.push({ min: Math.min(first, last), max: Math.max(first, last), line: index + 1 });
  }
  if (!faces.length) return { error: "noFaces" };

  const order: readonly Phase[] = desired < NORMAL ? ["exact", "belowTarget", "aboveTarget"]
    : desired > MEDIUM ? ["exact", "aboveTarget", "belowTarget"]
    : ["exact", "toward500", "belowTarget", "above500"];
  const options = faces.map((face) => closestInFace(desired, face));
  const best = options.reduce((previous, current) => {
    const priority = order.indexOf(current.phase) - order.indexOf(previous.phase);
    if (priority !== 0) return priority < 0 ? current : previous;
    return Math.abs(current.weight - desired) < Math.abs(previous.weight - desired) ? current : previous;
  });
  return {
    weight: String(best.weight / SCALE),
    phase: best.phase,
    lines: faces.filter(({ min, max }) => min <= best.weight && best.weight <= max).map(({ line }) => line),
  };
}
