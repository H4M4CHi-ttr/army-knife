// @vitest-environment node
import { readFileSync } from "node:fs";
import { gzipSync } from "node:zlib";
import { describe, expect, it } from "vite-plus/test";
import { analyzeChromeTrace, CHROME_TRACE_LIMITS } from "./chrome-trace";
import { analyzeChromeTraceFile } from "./chrome-trace-file";
import { CHROME_TRACE_SAMPLE } from "./chrome-trace-sample";

function trace(traceEvents: unknown[]) {
  return JSON.stringify({ metadata: { source: "DevTools", dataOrigin: "TraceEvents" }, traceEvents });
}

function thread(pid: number, tid: number, name = "CrRendererMain") {
  return { cat: "__metadata", ph: "M", name: "thread_name", pid, tid, args: { name } };
}

function task(pid: number, tid: number, ts: number, dur: number) {
  return { cat: "disabled-by-default-devtools.timeline", ph: "X", name: "RunTask", pid, tid, ts, dur, tdur: 1 };
}

describe("Chrome DevTools Performance records", () => {
  it("matches actual Chrome 156 Performance-panel metadata and task timings", () => {
    // Read as text to preserve the recorded 64-bit ID in an unrelated payload.
    const fixture = readFileSync(new URL("../../../tests/fixtures/chrome-trace/devtools-156.json", import.meta.url), "utf8");
    expect(fixture).toContain("-3428432853060030500");
    const report = analyzeChromeTrace(fixture);
    expect(report).toMatchObject({ total: 2, threads: 1, issueCount: 0 });
    expect(report.tasks.map(({ pid, tid, ts, dur }) => ({ pid, tid, ts, dur }))).toEqual([
      { pid: 6277, tid: 6277, ts: 331130373, dur: 131718 },
      { pid: 6277, tid: 6277, ts: 331340593, dur: 85763 },
    ]);
  });

  it("uses exact renderer pairs, category, complete phase and elapsed microseconds", () => {
    const report = analyzeChromeTrace(trace([
      task(1, 4, 200_000, 50_001), // Evidence can appear after events.
      thread(1, 4),
      thread(2, 4, "CrBrowserMain"),
      thread(1, 5, "DedicatedWorker thread"),
      thread(3, 5),
      task(2, 4, 0, 500_000),
      task(1, 5, 0, 600_000),
      { ...task(1, 4, 0, 500_000), ph: "B" },
      { ...task(1, 4, 0, 500_000), cat: "other" },
      task(1, 4, 0, 50_000),
      task(3, 5, 200_000, 55_123),
    ]));
    expect(report).toMatchObject({ total: 2, threads: 2, events: 11, issueCount: 0 });
    expect(report.tasks).toEqual([
      { index: 11, pid: 3, tid: 5, ts: 200_000, dur: 55_123 },
      { index: 1, pid: 1, tid: 4, ts: 200_000, dur: 50_001 },
    ]);
  });

  it("matches complete category tokens without splitting untrusted lists", () => {
    const category = "disabled-by-default-devtools.timeline";
    const report = analyzeChromeTrace(trace([
      thread(1, 4),
      { ...task(1, 4, 0, 50_001), cat: `abc,${category},other` },
      { ...task(1, 4, 100_000, 50_001), cat: `${category}.frame` },
      { ...task(1, 4, 200_000, 50_001), cat: `prefix-${category}` },
      { ...task(1, 4, 300_000, 50_001), cat: `${category}\n` },
      { ...task(1, 4, 400_000, 50_001), cat: ",".repeat(CHROME_TRACE_LIMITS.inputBytes - 2048) },
    ]));
    expect(report.tasks).toEqual([{ index: 2, pid: 1, tid: 4, ts: 0, dur: 50_001 }]);
  });

  it("distinguishes supported empty, missing evidence, and unsupported envelopes", () => {
    expect(analyzeChromeTrace(trace([thread(1, 4), task(1, 4, 0, 50_000)]))).toMatchObject({
      total: 0, threads: 1, issueCount: 0,
    });
    expect(() => analyzeChromeTrace(trace([]))).toThrow("CHROME_TRACE_RENDERER");
    expect(() => analyzeChromeTrace(trace([thread(1, 4, "CrBrowserMain")]))).toThrow("CHROME_TRACE_RENDERER");
    for (const input of ["[]", '{"log":{"entries":[]}}', '{"traceEvents":[]}', '{"metadata":{"source":"DevTools","dataOrigin":"TraceEvents"},"traceEvents":[null]}']) {
      expect(() => analyzeChromeTrace(input)).toThrow("CHROME_TRACE_FORMAT");
    }
  });

  it("reports duplicate, overlapping, uncertain, and unsupported timing records by index", () => {
    const report = analyzeChromeTrace(trace([
      thread(1, 4),
      task(1, 4, 0, 70_000),
      task(1, 4, 0, 70_000),
      task(1, 4, 40_000, 40_000),
      task(1, 4, 80_000, 50_001),
      task(1, 4, 100_000, 0),
      task(1, 5, 0, 90_000),
      task(1, 4, 200_000, 50_000.5),
      task(1, 4, Number.MAX_SAFE_INTEGER, 1),
      thread(2, 5),
      thread(2, 5, "DedicatedWorker thread"),
      task(2, 5, 0, 90_000),
      { ...thread(2, 6), tid: null },
    ]));
    expect(report).toMatchObject({ total: 1, threads: 1, tasks: [{ index: 5 }] });
    expect(report.issues).toEqual([
      { index: 2, reason: "duplicate" },
      { index: 3, reason: "duplicate" },
      { index: 4, reason: "overlap" },
      { index: 7, reason: "thread" },
      { index: 8, reason: "timing" },
      { index: 9, reason: "timing" },
      { index: 10, reason: "thread" },
      { index: 12, reason: "thread" },
      { index: 13, reason: "thread" },
    ]);
  });

  it("rejects duplicate JSON members and timing rounded onto a safe integer", () => {
    expect(() => analyzeChromeTrace(CHROME_TRACE_SAMPLE.replace('"dur": 50001', '"dur": 50001, "dur": 1')))
      .toThrow("JSON_DUPLICATE_KEY");
    expect(analyzeChromeTrace(CHROME_TRACE_SAMPLE.replace('"dur": 50001', '"dur": 50000.000000000001')))
      .toMatchObject({ total: 0, issues: [{ index: 3, reason: "timing" }] });
    expect(analyzeChromeTrace(CHROME_TRACE_SAMPLE.replace('"ts": 100000', '"ts": 9007199254740991.1')))
      .toMatchObject({ total: 0, issues: [{ index: 3, reason: "timing" }] });
    expect(analyzeChromeTrace(CHROME_TRACE_SAMPLE.replace('"dur": 50001', '"dur": 5.0001e4')).total).toBe(1);
  });

  it("enforces event and structural limits and summarizes omitted rows", () => {
    const { events, depth, nodes, preview } = CHROME_TRACE_LIMITS;
    const ignored = { name: "Other" };
    expect(analyzeChromeTrace(trace([thread(1, 4), ...Array(events - 1).fill(ignored)])).events).toBe(events);
    expect(() => analyzeChromeTrace(trace(Array(events + 1).fill(ignored)))).toThrow("CHROME_TRACE_EVENTS");
    const atLimit = trace(Array(events).fill(ignored));
    expect(() => analyzeChromeTrace(atLimit.slice(0, -2) + ",[[[INVALID")).toThrow("CHROME_TRACE_EVENTS");
    expect(() => analyzeChromeTrace(trace([JSON.parse("[".repeat(depth) + "0" + "]".repeat(depth))])))
      .toThrow("JSON_DEPTH_LIMIT");
    expect(() => analyzeChromeTrace(trace([{ args: Array(nodes).fill(null) }])))
      .toThrow("CHROME_TRACE_VALUES");
    const report = analyzeChromeTrace(trace([thread(1, 4), ...Array.from({ length: preview + 1 }, (_, index) =>
      task(1, 4, index * 100_000, 50_001 + index),
    )]));
    expect(report.total).toBe(preview + 1);
    expect(report.tasks).toHaveLength(preview);
    expect(report.tasks.at(0)?.dur).toBe(50_001 + preview);
  });
});

describe("local trace file bounds", () => {
  it("reads the same local trace as UTF-8 or gzip", async () => {
    const plain = new File([CHROME_TRACE_SAMPLE], "recording.json");
    const gzip = new File([new Uint8Array(gzipSync(CHROME_TRACE_SAMPLE))], "recording.json.gz");
    await expect(analyzeChromeTraceFile(plain)).resolves.toMatchObject({ total: 1 });
    await expect(analyzeChromeTraceFile(gzip)).resolves.toEqual(analyzeChromeTrace(CHROME_TRACE_SAMPLE));
  });

  it("rejects oversized source files and gzip output, broken gzip and invalid UTF-8", async () => {
    const { inputBytes, gzipBytes } = CHROME_TRACE_LIMITS;
    const tooLarge = new File([new Uint8Array(inputBytes + 1)], "recording.json");
    const hugeGzip = new File([new Uint8Array(gzipBytes + 1)], "recording.json.gz");
    const bomb = new File([new Uint8Array(gzipSync(new Uint8Array(inputBytes + 1).fill(32)))], "recording.json.gz");
    const badGzip = new File([CHROME_TRACE_SAMPLE], "broken.json.gz");
    const badUtf8 = new File([new Uint8Array([0xc3, 0x28])], "broken.json");
    await expect(analyzeChromeTraceFile(tooLarge)).rejects.toThrow("INPUT_TOO_LARGE");
    await expect(analyzeChromeTraceFile(hugeGzip)).rejects.toThrow("INPUT_TOO_LARGE");
    await expect(analyzeChromeTraceFile(bomb)).rejects.toThrow("CHROME_TRACE_EXPANDED");
    await expect(analyzeChromeTraceFile(badGzip)).rejects.toThrow("CHROME_TRACE_GZIP");
    await expect(analyzeChromeTraceFile(badUtf8)).rejects.toThrow("CHROME_TRACE_UTF8");
  });
});
