export const WEBVTT_LIMITS = { bytes: 32 * 1024, cues: 200 } as const;
export const WEBVTT_SAMPLE = `WEBVTT

00:01.000 --> 00:03.000
Ready?

00:02.500 --> 00:04.000
Ready!

00:04.000 --> 00:05.000
Go!
`;

type Cue = { start: number; end: number; line: number };
type Overlap = { start: number; end: number; lines: number[] };
type Inspection =
  | { kind: "report"; count: number; overlaps: Overlap[] }
  | { kind: "size" | "header" }
  | { kind: "boundary" | "missing" | "timing" | "duration" | "order" | "cueLimit"; line: number };

function milliseconds(value: string): number | null {
  const match = /^(?:(\d{2,6}):)?([0-5]\d):([0-5]\d)\.(\d{3})$/u.exec(value);
  if (!match) return null;
  const [, hours = "0", minutes, seconds, fraction] = match;
  return ((Number(hours) * 60 + Number(minutes)) * 60 + Number(seconds)) * 1000 + Number(fraction);
}

export function formatWebVttTime(time: number): string {
  const hours = Math.floor(time / 3600000);
  const minutes = Math.floor(time / 60000) % 60;
  const seconds = Math.floor(time / 1000) % 60;
  const parts = hours ? [hours, minutes, seconds] : [minutes, seconds];
  return parts.map(part => String(part).padStart(2, "0")).join(":") + "." + String(time % 1000).padStart(3, "0");
}

function overlappingRanges(cues: Cue[]): Overlap[] {
  const events = cues.flatMap(({ line, start, end }) => [
    { time: start, line, entering: true },
    { time: end, line, entering: false },
  ]);
  const active = new Set<number>();
  const ranges: Overlap[] = [];
  let previous = 0;
  for (const { time, line, entering } of events.sort((a, b) => a.time - b.time)) {
    // Emit only positive spans, after all changes at the previous instant.
    if (time > previous && active.size > 1) {
      ranges.push({ start: previous, end: time, lines: [...active] });
    }
    if (entering) active.add(line);
    else active.delete(line);
    previous = time;
  }
  return ranges;
}

export function inspectWebVtt(input: string): Inspection {
  if (input.length > WEBVTT_LIMITS.bytes || new TextEncoder().encode(input).byteLength > WEBVTT_LIMITS.bytes) {
    return { kind: "size" };
  }
  const lines = input.split(/\r\n|\r|\n/u);
  if (!/^\uFEFF?WEBVTT(?:[ \t]|$)/u.test(lines[0])) return { kind: "header" };
  if (lines.length < 3 || lines[1] !== "") return { kind: "boundary", line: 2 };

  const cues: Cue[] = [];
  for (let cursor = 2; cursor < lines.length;) {
    if (!lines[cursor]) { cursor++; continue; }
    const first = cursor;
    while (lines[cursor]) cursor++;
    const block = lines.slice(first, cursor);
    // A marker can also be an ID if the next line contains cue timings.
    const index = block.findIndex(text => text.includes("-->"));
    if (index < 0) {
      if (/^NOTE(?:[ \t]|$)/u.test(block[0])) continue;
      if (!cues.length && /^(STYLE|REGION)[ \t]*$/u.test(block[0])) continue;
      return { kind: "missing", line: first + 1 };
    }
    const line = first + index + 1;
    if (index > 1) return { kind: "boundary", line };
    if (cues.length >= WEBVTT_LIMITS.cues) return { kind: "cueLimit", line };

    const timing = block[index];
    const [from, arrow, to = ""] = timing.split(/[ \t]+/u, 3);
    const start = milliseconds(from);
    const end = milliseconds(to);
    if (arrow !== "-->" || start === null || end === null || timing.indexOf("-->") !== timing.lastIndexOf("-->")) {
      return { kind: "timing", line };
    }
    if (end <= start) return { kind: "duration", line };
    if (start < (cues.at(-1)?.start ?? 0)) return { kind: "order", line };
    const extra = block.findIndex((text, i) => i > index && text.includes("-->"));
    if (extra >= 0) return { kind: "boundary", line: first + extra + 1 };
    cues.push({ line, start, end });
  }
  return { kind: "report", count: cues.length, overlaps: overlappingRanges(cues) };
}
