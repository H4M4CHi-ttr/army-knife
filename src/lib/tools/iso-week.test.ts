import { describe, expect, it } from "vite-plus/test";
import { isoWeek } from "./iso-week";

describe("ISO week dates", () => {
  it.each([
    ["0001-01-01", "0001-W01-1"], ["0099-01-01", "0099-W01-4"],
    ["2000-02-29", "2000-W09-2"], ["2019-12-30", "2020-W01-1"],
    ["2021-01-01", "2020-W53-5"], ["2021-01-03", "2020-W53-7"],
    ["2021-01-04", "2021-W01-1"], ["9999-12-31", "9999-W52-5"],
  ])("converts %s in both directions", (date, code) => {
    const result = isoWeek(date);
    expect(result).toMatchObject({ date, code, crossesYear: date.slice(0, 4) !== code.slice(0, 4) });
    expect(isoWeek(code)).toEqual(result);
    expect(result?.days[Number(code.at(-1)) - 1]).toBe(date);
  });
  it("marks the two unsupported days after year 9999", () => {
    expect(isoWeek("9999-W52-5")?.days.slice(-3)).toEqual(["9999-12-31", null, null]);
  });
  it("rejects malformed or nonexistent days and weeks", () => {
    for (const input of ["", "0000-01-01", "0000-W01-1", "1900-02-29", "2024-04-31", "2024-13-01",
      "2021-W53-1", "2020-W00-1", "2020-W54-3", "2020-W03-0", "2020-W01-8", "9999-W52-6",
      "2020-w01-1", "2020-W1-1", "2020-01-01 ", "2020-01-01\n", "10000-01-01"])
      expect(isoWeek(input), input).toBeNull();
  });
});
