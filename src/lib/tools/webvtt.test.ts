import { describe, expect, it } from "vite-plus/test";
import { formatWebVttTime, inspectWebVtt, WEBVTT_LIMITS, WEBVTT_SAMPLE } from "./webvtt";

const vtt = (...blocks: string[]) => "WEBVTT\n\n" + blocks.join("\n\n");
const cue = "00:01.000 --> 00:02.000\nA";

describe("WebVTT subtitle timing", () => {
  it("identifies simultaneous cues by timing line and excludes touching endpoints", () => {
    expect(inspectWebVtt(WEBVTT_SAMPLE)).toEqual({
      kind: "report", count: 3, overlaps: [{ start: 2500, end: 3000, lines: [3, 6] }],
    });
  });

  it("splits nested intervals when the active lines change, even at equal starts and ends", () => {
    expect(inspectWebVtt(vtt("00:00.000 --> 00:04.000", cue, cue, "00:02.000 --> 00:03.000"))).toEqual({
      kind: "report", count: 4, overlaps: [
        { start: 1000, end: 2000, lines: [3, 5, 8] },
        { start: 2000, end: 3000, lines: [3, 11] },
      ],
    });
  });

  it.each(["\n", "\r", "\r\n"])("accepts BOM, IDs, settings, comments and preamble blocks with %j", newline => {
    const source = vtt("STYLE\t\n::cue { color: red }", "REGION\nid:box", "NOTE text\nx",
      "NOTEBOOK\n00:00:01.000\t-->  00:02.000 region:box\nA\nB", "NOTE\nx", "00:02.000 --> 00:03.000");
    expect(inspectWebVtt(source.replace("WEBVTT", "\uFEFFWEBVTT Demo").replaceAll("\n", newline)))
      .toEqual({ kind: "report", count: 2, overlaps: [] });
  });

  it.each(["NOTE", "NOTE hello", "STYLE", "REGION"])("preserves a cue immediately after the identifier %s", identifier => {
    expect(inspectWebVtt(vtt(identifier + "\n" + cue))).toEqual({ kind: "report", count: 1, overlaps: [] });
    expect(inspectWebVtt(vtt(identifier + "\ntext\n" + cue))).toEqual({ kind: "boundary", line: 5 });
  });

  it("distinguishes a track with no cues from invalid input", () => {
    expect(inspectWebVtt(vtt("NOTE text"))).toEqual({ kind: "report", count: 0, overlaps: [] });
    expect(inspectWebVtt(vtt("id\n00:00.000 -> 00:01.000\ntest"))).toEqual({ kind: "missing", line: 3 });
    expect(inspectWebVtt("\uFEFF\uFEFF" + vtt(cue))).toEqual({ kind: "header" });
    expect(inspectWebVtt("WEBVTTX\n\n" + cue)).toEqual({ kind: "header" });
    expect(inspectWebVtt("WEBVTT\n" + cue)).toEqual({ kind: "boundary", line: 2 });
    expect(inspectWebVtt(vtt(cue + "\n" + cue))).toEqual({ kind: "boundary", line: 5 });
    expect(inspectWebVtt(vtt(cue, "missing timing"))).toEqual({ kind: "missing", line: 6 });
    expect(inspectWebVtt(vtt(cue, "STYLE\n::cue {}"))).toEqual({ kind: "missing", line: 6 });
  });

  it.each([
    "0:00.123", "0:00:00.000", "0000000:00:00.000", "60:00.000", "00:60.000",
    "00:01.00", "00:01.0000", "00:01,000", " 00:01.000", "０１:００.０００",
  ])("rejects unsupported timestamp %s", start => {
    expect(inspectWebVtt(vtt("id\n" + start + " --> 00:03.000"))).toEqual({ kind: "timing", line: 4 });
  });

  it.each(["00:01.000-->00:02.000", "00:01.000\u00a0--> 00:02.000", "00:01.000 --> 00:02.000x", "00:01.000 --> 00:02.000 --> 00:03.000"])(
    "checks timing separators in %s", timing => {
      expect(inspectWebVtt(vtt(timing))).toEqual({ kind: "timing", line: 3 });
    },
  );

  it("clears the report for zero duration, reversed times and out-of-order starts", () => {
    for (const end of ["00:02.000", "00:01.999"]) {
      expect(inspectWebVtt(vtt(cue, "id\n00:02.000 --> " + end))).toEqual({ kind: "duration", line: 7 });
    }
    expect(inspectWebVtt(vtt(cue, "00:00.999 --> 00:05.000"))).toEqual({ kind: "order", line: 6 });
  });

  it("keeps one millisecond exact through the hour limit", () => {
    const timing = "999999:59:59.998 --> 999999:59:59.999";
    const result = inspectWebVtt(vtt(timing, timing));
    expect(result.kind === "report" && result.overlaps[0]).toEqual({
      start: 3599999999998, end: 3599999999999, lines: [3, 5],
    });
    expect(formatWebVttTime(3599999999999)).toBe("999999:59:59.999");
    expect(formatWebVttTime(3600001)).toBe("01:00:00.001");
    expect(formatWebVttTime(2500)).toBe("00:02.500");
  });

  it("bounds the complete UTF-8 input and cue count without partial reports", () => {
    const exact = vtt(cue) + "x".repeat(WEBVTT_LIMITS.bytes - vtt(cue).length - 3) + "字";
    expect(inspectWebVtt(exact).kind).toBe("report");
    expect(inspectWebVtt(exact + "x")).toEqual({ kind: "size" });
    const cues = Array<string>(200).fill(cue);
    const result = inspectWebVtt(vtt(...cues));
    expect(result.kind === "report" && result.overlaps[0].lines).toHaveLength(200);
    expect(inspectWebVtt(vtt(...cues, cue))).toEqual({ kind: "cueLimit", line: 603 });
  });
});
