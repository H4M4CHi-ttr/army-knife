import { describe, expect, it } from "vite-plus/test";
import { convertFrame, rates, type Rate } from "./frame-timecode";

describe("constant frame rate timecode", () => {
  it.each([
    ["24", 0, "00:00:00:00", "00:00:00.000"],
    ["24", 671, "00:00:27:23", "00:00:27.958"],
    ["25", 25, "00:00:01:00", "00:00:01.000"],
    ["23.976", 24000, "00:16:40:00", "00:16:41.000"],
    ["29.97 NDF", 108000, "01:00:00:00", "01:00:03.600"],
    ["59.94 NDF", 216000, "01:00:00:00", "01:00:03.600"],
    ["29.97 DF", 1799, "00:00:59;29", "00:01:00.027"],
    ["29.97 DF", 1800, "00:01:00;02", "00:01:00.060"],
    ["29.97 DF", 17982, "00:10:00;00", "00:09:59.999"],
    ["29.97 DF", 107892, "01:00:00;00", "00:59:59.996"],
    ["59.94 DF", 3600, "00:01:00;04", "00:01:00.060"],
    ["59.94 DF", 35964, "00:10:00;00", "00:09:59.999"],
  ] as const)("maps %s index %i in both directions", (rate, frame, timecode, elapsed) => {
    for (const input of [String(frame), timecode]) {
      expect(convertFrame(input, rate)).toMatchObject({ kind: "result", frame, timecode, elapsed });
    }
  });

  it.each([["29.97 DF", 30, 2], ["59.94 DF", 60, 4]] as const)(
    "checks both sides of every minute at %s", (rate, fps, skip) => {
      let index = 0;
      for (let minute = 0; minute < 1440; minute++) {
        const first = minute % 10 === 0 ? 0 : skip;
        const clock = [Math.floor(minute / 60), minute % 60].map(n => String(n).padStart(2, "0")).join(":");
        const label = clock + ":00;0" + first;
        const start = convertFrame(String(index), rate);
        const reverse = convertFrame(label, rate);
        if (start.kind !== "result" || start.timecode !== label || reverse.kind !== "result" || reverse.frame !== index) {
          throw new Error("Minute start mismatch: " + label);
        }
        for (let i = 0; i < first; i++) {
          const skipped = clock + ":00;0" + i;
          if (convertFrame(skipped, rate).kind !== "skipped") throw new Error("Accepted " + skipped);
        }
        index += fps * 60 - first;
        const end = convertFrame(String(index - 1), rate);
        if (end.kind !== "result" || end.timecode !== clock + ":59;" + (fps - 1)) {
          throw new Error("Minute end mismatch: " + clock);
        }
      }
    },
  );

  it.each(Object.keys(rates) as Rate[])("stops before a 24-hour label wraps at %s", rate => {
    const { nominal, skip } = rates[rate];
    const last = nominal * 86400 - 1296 * skip - 1;
    const timecode = "23:59:59" + (skip ? ";" : ":") + (nominal - 1);
    expect(convertFrame(String(last), rate)).toMatchObject({ kind: "result", frame: last, timecode, last });
    expect(convertFrame(timecode, rate)).toMatchObject({ kind: "result", frame: last });
    expect(convertFrame(String(last + 1), rate).kind).toBe("range");
  });

  it("rejects unsupported labels instead of coercing them", () => {
    for (const bad of ["", "0\n", " 2", "１２", "1e4", "+1", "-1", "2.5", "00000000", "1".repeat(100000), "00:1:00:00"]) {
      expect(convertFrame(bad, "24").kind).toBe("format");
    }
    for (const bad of ["24:00:00:00", "00:60:00:00", "00:00:60:00", "00:00:00:24"]) {
      expect(convertFrame(bad, "24").kind).toBe("range");
    }
    expect(convertFrame("00:01:00:00", "29.97 DF").kind).toBe("separator");
    expect(convertFrame("00:01:00;00", "29.97 NDF").kind).toBe("separator");
    expect(convertFrame("00:01:00;00", "30").kind).toBe("separator");
    expect(convertFrame("0000001", "60")).toMatchObject({ kind: "result", frame: 1 });
  });
});
