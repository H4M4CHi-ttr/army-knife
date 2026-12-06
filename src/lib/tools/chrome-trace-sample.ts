export const CHROME_TRACE_SAMPLE = JSON.stringify({
  metadata: { source: "DevTools", dataOrigin: "TraceEvents" },
  traceEvents: [
    { ph: "M", cat: "__metadata", name: "thread_name", pid: 101, tid: 7, args: { name: "CrRendererMain" } },
    { ph: "M", cat: "__metadata", name: "thread_name", pid: 202, tid: 7, args: { name: "CrBrowserMain" } },
    { ph: "X", cat: "disabled-by-default-devtools.timeline", name: "RunTask", pid: 101, tid: 7, ts: 100_000, dur: 50_001 },
    { ph: "X", cat: "disabled-by-default-devtools.timeline", name: "RunTask", pid: 101, tid: 7, ts: 200_000, dur: 50_000 },
    { ph: "X", cat: "disabled-by-default-devtools.timeline", name: "RunTask", pid: 202, tid: 7, ts: 100_000, dur: 60_000 },
  ],
}, null, 2);
