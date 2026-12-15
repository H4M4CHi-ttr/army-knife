// Labels count nominal frames. Presentation time uses the exact rational rate.
export const rates = {
  "24": { nominal: 24, numerator: 24, denominator: 1, skip: 0 },
  "25": { nominal: 25, numerator: 25, denominator: 1, skip: 0 },
  "30": { nominal: 30, numerator: 30, denominator: 1, skip: 0 },
  "50": { nominal: 50, numerator: 50, denominator: 1, skip: 0 },
  "60": { nominal: 60, numerator: 60, denominator: 1, skip: 0 },
  "23.976": { nominal: 24, numerator: 24000, denominator: 1001, skip: 0 },
  "29.97 NDF": { nominal: 30, numerator: 30000, denominator: 1001, skip: 0 },
  "29.97 DF": { nominal: 30, numerator: 30000, denominator: 1001, skip: 2 },
  "59.94 NDF": { nominal: 60, numerator: 60000, denominator: 1001, skip: 0 },
  "59.94 DF": { nominal: 60, numerator: 60000, denominator: 1001, skip: 4 },
} as const;
export type Rate = keyof typeof rates;
export const FRAME_SAMPLE = { rate: "29.97 DF", input: "1799" } as const;
export const MAX_POSITION_LENGTH = 11;

function pair(n: number) {
  return String(n).padStart(2, "0");
}

function clock(seconds: number) {
  return [Math.floor(seconds / 3600), Math.floor(seconds / 60) % 60, seconds % 60].map(pair).join(":");
}

function readPosition(input: string, nominal: number, skip: number) {
  if (input.length > MAX_POSITION_LENGTH) return "format";
  if (/^\d{1,7}$/u.test(input)) return Number(input);
  const fields = /^(\d\d):(\d\d):(\d\d)([:;])(\d\d)$/u.exec(input);
  if (!fields) return "format";
  const [, hh, mm, ss, separator, ff] = fields;
  const [hours, minutes, seconds, frames] = [hh, mm, ss, ff].map(Number);
  if (separator !== (skip ? ";" : ":")) return "separator";
  if (hours >= 24 || minutes >= 60 || seconds >= 60 || frames >= nominal) return "range";
  if (minutes % 10 !== 0 && seconds === 0 && frames < skip) return "skipped";
  const totalMinutes = hours * 60 + minutes;
  const missing = (totalMinutes - Math.floor(totalMinutes / 10)) * skip;
  return (totalMinutes * 60 + seconds) * nominal + frames - missing;
}

export function convertFrame(input: string, rate: Rate) {
  const { nominal, numerator, denominator, skip } = rates[rate];
  const frame = readPosition(input, nominal, skip);
  if (typeof frame !== "number") return { kind: frame } as const;

  // In a DF cycle the first minute is full; each of the next nine loses labels, never footage.
  const full = 60 * nominal;
  const cycle = full + 9 * (full - skip);
  const last = 24 * 6 * cycle - 1;
  if (frame > last) return { kind: "range" } as const;
  const within = frame % cycle;
  const shortMinutes = within < full ? 0 : 1 + Math.floor((within - full) / (full - skip));
  const label = frame + (Math.floor(frame / cycle) * 9 + shortMinutes) * skip;
  const timecode = clock(Math.floor(label / nominal)) + (skip ? ";" : ":") + pair(label % nominal);
  // Even for 59.94 NDF the scaled numerator is < 5.2e12. Round only once, at display.
  const ms = Math.round((frame * denominator * 1000) / numerator);
  const elapsed = clock(Math.floor(ms / 1000)) + "." + String(ms % 1000).padStart(3, "0");
  return { kind: "result", frame, last, timecode, elapsed } as const;
}
