const day = 86_400_000;
const week = 7 * day;

// Midnight UTC keeps civil dates independent of local clock changes.
function monday(time: number) {
  return time - ((new Date(time).getUTCDay() + 6) % 7) * day;
}

function firstMonday(year: string) {
  // The week containing January 4 always contains the year's first Thursday.
  return monday(Date.parse(year + "-01-04T00:00:00Z"));
}

function calendar(time: number) {
  const date = new Date(time);
  return date.getUTCFullYear() > 9999 ? null : date.toISOString().slice(0, 10);
}

export function isoWeek(input: string) {
  if (input.length !== 10 || input.startsWith("0000")) return null;
  const match = /^(\d{4})-W(\d{2})-([1-7])$/u.exec(input);
  let time: number;
  if (match) {
    const number = Number(match[2]);
    if (number < 1 || number > 53) return null;
    time = firstMonday(match[1]) + (number - 1) * week + (Number(match[3]) - 1) * day;
  } else {
    if (!/^\d{4}-\d{2}-\d{2}$/u.test(input)) return null;
    time = Date.parse(input + "T00:00:00Z");
    if (!Number.isFinite(time) || calendar(time) !== input) return null;
  }

  const date = calendar(time);
  if (!date) return null;
  const start = monday(time);
  const year = new Date(start + 3 * day).toISOString().slice(0, 4);
  const number = (start - firstMonday(year)) / week + 1;
  const weekday = (time - start) / day + 1;
  const code = year + "-W" + String(number).padStart(2, "0") + "-" + weekday;
  // Week 53 in a short year would otherwise roll into the following year.
  if (match && input !== code) return null;
  const days = Array.from({ length: 7 }, (_, i) => calendar(start + i * day));
  return { date, code, days, crossesYear: date.slice(0, 4) !== year };
}
