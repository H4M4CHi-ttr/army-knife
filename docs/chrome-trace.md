# Chrome DevTools renderer long tasks

Record in Chrome DevTools **Performance**, stop, then save the recording.
Open the `.json` or `.json.gz` file in Chrome Trace Long Tasks. Keep automatic
application on for its 800 ms countdown, or use Apply to run immediately.
Cancel stops the countdown or terminates the worker. Selecting another file,
clearing, or leaving the tool also discards the previous analysis.

## Format and timing

- Accepts Chrome DevTools Performance exports identified by `metadata.source:
  "DevTools"`, `metadata.dataOrigin: "TraceEvents"` and a root `traceEvents`
  array. Older or third-party exports without those markers, CPU profiles,
  top-level Trace Event arrays, Perfetto protobuf and HAR are outside this slice.
- Exact `ph: "M"`, `cat: "__metadata"`, `name: "thread_name"` records
  naming `CrRendererMain` identify renderer threads by the pair `(pid, tid)`.
  All observed renderer main threads are included. The tool does not attribute
  tasks to a selected page, navigation or frame.
- Eligible records have `ph: "X"`, `name: "RunTask"` and the
  `disabled-by-default-devtools.timeline` category. `dur` is elapsed time in
  trace microseconds. `tdur`, samples, and begin/end records are out of scope.
  Exactly 50,000 µs (50 ms) is excluded. Timestamp and duration are displayed
  as exact whole microseconds using the original trace clock. Identifiers,
  timestamps, durations and interval ends must fit nonnegative safe integers.
- Repeated identical names are consistent metadata. Conflicting names or missing
  thread identity are reported when relevant. A duplicate task has the same
  renderer pair, timestamp and duration. Every positive-duration member of a
  same-thread overlapping group is marked uncertain and excluded. Touching
  intervals and zero durations do not create overlaps. Uncertain timing and
  identity records are listed by their 1-based event array position; the result
  declares incomplete evidence. An identified renderer without qualifying tasks
  and without uncertain records has a distinct empty result.
- Confirmed tasks are ordered by descending duration, then event position. Up to
  100 confirmed rows and the first 100 diagnostic rows are displayed, with
  total counts. This slice of [issue #126](https://github.com/H4M4CHi-ttr/army-knife/issues/126)
  covers recorded long tasks. Frame cadence, script attribution, TBT,
  import of other trace variants and timeline visualization remain outside it.

## Limits and privacy

The bounds are 8 MiB plain UTF-8, 4 MiB compressed and 8 MiB expanded, 50,000 trace
events, 250,000 JSON values, 64 nesting levels and 10 seconds per worker run.
Files are read in bounded chunks and gzip output is checked as it arrives.
The JSON parser validates syntax and rejects duplicate object keys. Event
identity/timing values that lose precision are reported as uncertain. Numbers
elsewhere in the source, including unrelated 64-bit native payload IDs, are
ignored by the analysis. A bound or a format error discards the analysis.

Analysis uses browser File and Streams APIs in a dedicated module worker. The
tab holds the selected file and the bounded result in memory. It sends neither
to a service, includes neither in the URL, and writes neither to persistent
storage. The output contains only numeric trace coordinates and diagnostic codes.

## Recorded fixture

The [committed projection](../tests/fixtures/chrome-trace/devtools-156.json)
comes from Chrome for Testing 156.0.8078.4 on Linux. DevTools Performance captured
a synthetic loopback page with deliberately busy loops on the page and in a
DedicatedWorker. The native Save operation produced both JSON and JSON gzip, with
resource and script exports off. The two files have identical uncompressed
bytes. The projection keeps observed renderer and worker metadata, complete and
incomplete task examples, and one native 64-bit frame ID. It establishes two
renderer tasks (131,718 µs and 85,763 µs) and excludes the same-process worker
task (129,039 µs). The full capture contained 1,265 events.
