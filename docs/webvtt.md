# WebVTT subtitle timing checker

Open **WebVTT subtitle timing checker** from the home page. Paste a track
starting with `WEBVTT` or import a UTF-8 `.vtt` file. Try the sample to see
how a handoff between two speakers differs from simultaneous speech.

```vtt
WEBVTT

00:01.000 --> 00:03.000
Ready?

00:02.500 --> 00:04.000
Ready!

00:04.000 --> 00:05.000
Go!
```

Lines 3 and 6 overlap for 500 ms. Change the second start to `00:03.000`
and the overlap disappears. Each interval includes its start and excludes
its end. When the set of active cues changes, a new interval begins. The
report lists every interval with at least two active cues in chronological
order, 20 per page. Each row gives the start, end, duration in milliseconds
and source line numbers of the active timings.

## Scope

The checker follows the [W3C WebVTT file structure](https://www.w3.org/TR/webvtt1/#file-structure)
for subtitle timing. Starts must be in nondecreasing order, and each end
must be strictly later than its start. An error replaces the entire report.
If a block has no timing arrow, the message identifies the start of that
block. Fix the first issue to resume automatic checks.

- Use an optional UTF-8 BOM, a WEBVTT header and an empty line. LF, CR and
  CRLF line endings are supported. Separate blocks with empty lines.
- An optional cue ID may precede a timing line. Use spaces or tabs around
  `-->`. A line containing that arrow immediately after a block marker
  makes the marker a cue ID. Otherwise the checker skips NOTE comments
  and any STYLE or REGION blocks before the first cue.
- Use `mm:ss.sss` or `hh:mm:ss.sss`. Minutes and seconds range from 00 to
  59, with exactly three fractional digits. This tool limits hours to 2–6
  digits and computes times as exact integer milliseconds.
- Input is limited to 32 KiB in UTF-8 and 200 cues. Processing stays in
  this tab. The tool never renders subtitle markup or applies style rules.
- The check excludes chapter rules, identifier uniqueness, cue settings,
  payload text, inline timestamps and the contents of style and region
  definitions. It accepts a final cue without a trailing newline.
