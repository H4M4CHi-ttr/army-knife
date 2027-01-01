# DevToys overlap policy

## Texture atlas bleed footprint (2027-01-02 JST)

The [bundled DevToys catalog](https://devtoys.app/) lists no atlas sampling-footprint calculator. This [diagnostic](atlas-bleed.md) analyzes repeated-border widths across mip levels in an explicit ideal model; neither sprite crop placement nor texture byte count answers this question. Defaults **on**; third-party extensions are outside the comparison.

## Sprite sheet frame locator (2027-01-01 JST)

The [bundled DevToys catalog](https://devtoys.app/) includes image conversion but no regular sprite sheet frame locator. Our [local calculator](sprite-grid.md) finds pixel rectangles from dimensions alone, not mipmap storage or image conversion. Defaults **on**; third-party extensions were not classified.

## glTF accessor byte layout (2026-12-31 JST)

The [official bundled DevToys catalog](https://devtoys.app/) lists no glTF accessor layout planner. The [accessor calculator](gltf-accessor.md) complements the existing raster payload and binary viewing tools by predicting byte spans, alignment and bufferView length of dense 3D geometry data without a file. It defaults **on**; community extensions are outside the comparison.

## 2D mipmap size (2026-12-30 JST)

The [official bundled tool catalog](https://devtoys.app/) lists image conversion but no 2D texture mip-chain payload calculator. This [size planner](mipmap.md) computes per-level texel or block storage without reading image data. Unlike the DIB row tool, it counts complete sub-4×4 BC blocks and does not apply bitmap row padding. Defaults **on**; extensions are outside the comparison.

## Windows DIB row stride (2026-12-29 JST)

The [official default DevToys catalog](https://devtoys.app/) includes image conversion, but no dedicated packed-row layout calculator. This [minimum-stride planner](dib-stride.md) does not open or convert images. It defaults **on**; third-party extensions are outside the comparison.

## Interleaved PCM byte locator (2026-12-28 JST)

The [default DevToys list](https://devtoys.app/) does not list a PCM channel/frame locator. Unlike the video timecode tool or binary viewer, it maps a raw payload offset to a sample without loading media. [Scope and examples](pcm-offset.md). Defaults **on**.

## Disk sector boundaries (2026-12-27 JST)

The [DevToys bundled catalog](https://devtoys.app/) has number base conversion but no LBA/physical-sector coverage inspector. This [offline geometry calculator](sector-boundary.md) defaults **on**.

## CPU affinity mask (2026-12-26 JST)

The [DevToys catalog](https://devtoys.app/) lists number base conversion, but no
CPU affinity list conversion. This [taskset helper](cpu-affinity.md) merges
overlapping CPU ranges and counts selected logical CPUs. It defaults **on**.

## A1 range to GridRange (2026-12-25 JST)

The [DevToys catalog](https://devtoys.app/) does not list spreadsheet range
conversion. This [index converter](a1-range.md) handles bounded A1 references
without parsing a spreadsheet or CSV. It defaults **on**.

## ISO week date (2026-12-24 JST)

The [DevToys catalog](https://devtoys.app/) does not list ISO week date conversion.
Army Knife’s timestamp and duration tools handle instants and spans. This
[week calendar](iso-week.md) identifies week-years for reporting and defaults **on**.

## SQLite rowid varint (2026-12-23 JST)

The [DevToys catalog](https://devtoys.app/) lists number base conversion, but no
SQLite file varints. Army Knife’s SQLite plan tool explains query plans. This
[byte converter](sqlite-varint.md) works on one rowid and defaults **on**.

## CSS width constraints (2026-12-22 JST)

The [DevToys catalog](https://devtoys.app/) does not list a CSS width constraint
calculator. Army Knife's unit converter converts lengths. This tool compares
content-box and border-box after applying minimum and maximum widths.
It defaults **on**.
[Examples and limits](css-width.md).

## CSS stacking order (2026-12-21 JST)

The [DevToys catalog](https://devtoys.app/) has no CSS stacking context
preview. Army Knife already checks selector specificity and grid placement.
This tool shows how a positioned parent affects its child's painting order.
It defaults **on**.
[Examples and limits](stacking-context.md).

## CSS object-fit preview (2026-12-20 JST)

The [DevToys catalog](https://devtoys.app/) lists image conversion. This tool
defaults **on** and previews the five CSS object-fit modes with two percentage
offsets. The existing SVG viewBox tool works with SVG user coordinates and
preserveAspectRatio alignments.
[Examples and limits](object-fit.md).

## DNS SOA serial comparison (2026-12-19 JST)

The [DevToys catalog](https://devtoys.app/) has no DNS SOA serial comparison.
Army Knife’s DNS TXT tool handles text records. This tool compares two zone
versions using RFC 1982 and defaults **on**.
[Examples and limits](dns-serial.md).

## PostgreSQL NUMERIC preview (2026-12-17 JST)

The [bundled DevToys tools](https://devtoys.app/) do not include a preview
of PostgreSQL decimal rounding and overflow. Army Knife's existing PostgreSQL
tools handle other tasks such as binding parameters and estimating sequence
capacity. This tool defaults **on**. [Examples and limits](pg-numeric.md).

## Frame and timecode converter (2026-12-16 JST)

The [default DevToys catalog](https://devtoys.app/) lists date and number-base
converters, but no dedicated video timecode converter. Army Knife's WebVTT
checker inspects subtitle intervals, not frame labels. This tool defaults
**on**. [Frame indexing and drop-frame limits](frame-timecode.md).

## Git .mailmap preview (2026-12-15 JST)

The [bundled DevToys catalog](https://devtoys.app/) has no Git author alias
preview. Army Knife's gitignore tool matches paths. This tool matches
commit authors and identifies the rules that determine their displayed
names and addresses. It defaults **on**. [Examples and limits](git-mailmap.md).

## LSP position converter (2026-12-14 JST)

This tool defaults **on**. The [bundled DevToys catalog](https://devtoys.app/)
lists text analysis and comparison. Army Knife's Unicode inspector locates
unusual characters. This converter maps a diagnostic's line and character
between the three LSP position encodings. [Examples and limits](lsp-position.md).

## WebVTT subtitle timing checker (2026-12-13 JST)

This tool defaults **on**. The [bundled DevToys catalog](https://devtoys.app/)
does not list a WebVTT timing checker. Army Knife checks the timing order
of subtitle cues and lists simultaneous intervals with source line numbers.
[Timing rules and limits](webvtt.md).

## PostgreSQL sequence headroom (2026-12-12 JST)

This tool defaults **on**. The [official DevToys collection](https://github.com/DevToys-app/DevToys)
has no bundled workflow for inspecting exported PostgreSQL sequence state.
It computes exact remaining allocations and stop or wrap behavior from a CSV
snapshot in the browser. [Snapshot semantics and limits](pg-sequence.md).

## CSS selector tester (2026-12-11 JST)

This tool defaults **on**. The [bundled DevToys catalog](https://devtoys.app/)
lists HTML encoding and decoding. The selector tester checks CSS matches
against a parsed fragment and gives the tree location of each result.
[Sample and limits](css-selector.md).

## SVG path command viewer (2026-12-10 JST)

This tool defaults **on**. The [bundled DevToys catalog](https://devtoys.app/)
includes image conversion, and Army Knife already includes an SVG viewBox
fit preview for viewport alignment. The path viewer inspects literal SVG
path commands, endpoints, and geometry bounds.
[Input format and limits](svg-path.md).

## MCP tools/list inspector (2026-12-09 JST)

This tool defaults **on**. The [bundled DevToys catalog](https://devtoys.app/)
does not list an MCP tools/list inspector. The Army Knife inspector projects
tool names, explicitly required argument names and pagination presence from
saved results. [Formats and comparison scope](mcp-tools-list.md).

## PostgreSQL bind parameter check (2026-12-08 JST)

This tool defaults **on**. The [bundled DevToys catalog](https://devtoys.app/)
lists a SQL formatter. The bind check compares positional references in one
query with the number of driver arguments.
[Scope and limits](pg-bind.md).

## Chrome Trace Long Tasks (2026-12-07 JST)

This tool defaults **on**. The [official bundled DevToys catalog](https://devtoys.app/)
does not list a diagnostic for Chrome renderer main-thread tasks. Bundled gzip
and JSON tools handle the encoding and format. This inspector classifies
recorded tasks from Chrome DevTools Performance exports.
[Format and bounds](chrome-trace.md).

## CSS Grid placement (2026-12-05 JST)

This tool defaults **on**. The [official bundled DevToys catalog](https://devtoys.app/)
has no CSS Grid line placement tool. The preview diagnoses where a numeric
placement lands and which implicit tracks it creates.
[Placement rules and input limits](css-grid-placement.md).

## SVG viewBox fit preview (2026-12-04 JST)

This tool defaults **on**. The [DevToys catalog](https://devtoys.app/) lists
no SVG viewport transform preview among its bundled or third-party tools.
The image converter changes file formats. The viewBox tool calculates
the viewport transform for explicitly supplied geometry and alignment.
[Calculation and input limits](svg-viewbox.md).

## Git status porcelain v1 (2026-12-03 JST)

This tool defaults **on**. The [DevToys catalog](https://devtoys.app/) lists
no Git porcelain status inspector among its bundled or third-party tools.
Army Knife's Git branch tool validates ref names, its Git patch tool reads
unified diffs, and its .gitignore tool tests rules against supplied paths.
The status inspector classifies entries from a captured Git status snapshot.
[Status semantics and input limits](git-status.md).

## CSS font-weight matching (2026-12-02 JST)

This tool defaults **on**. The [DevToys catalog](https://devtoys.app/) lists
no weight matching tool among its bundled and third-party entries. Army
Knife's fluid type scale calculates font sizes, and its CSS specificity
tool compares selector weights. This tool diagnoses declared face
availability and the font-weight fallback order.
[Matching rules and input limits](css-font-weight.md).

## HTTP Vary comparison (2026-12-01 JST)

This tool defaults **on**. The [bundled DevToys catalog](https://devtoys.app/)
includes general-purpose text and list comparison. This tool applies the cache
selection rules to request fields nominated by a stored HTTP response. Army Knife's
Cache-Control, Cache-Status and Cache Age tools cover directives, an observed
chain and timing respectively. [HTTP Vary comparison rules](http-vary.md).

## PostgreSQL identifier preview (2026-11-30 JST)

This tool defaults **on**. The [official bundled DevToys catalog](https://devtoys.app/)
lists a SQL formatter and text analyzer. PostgreSQL's UTF-8 identifier clipping
and the resulting same-name groups are a separate workflow. Army Knife's slug
generator creates new names, and its DSN, WAL LSN and text-array tools cover
other PostgreSQL tasks. [Name comparison rules and limits](pg-identifier.md).

## Hex dump / binary viewer (2026-11-29 JST)

This tool defaults **on**. The [official bundled DevToys catalog](https://devtoys.app/)
does not list a binary file viewer. Its radix converter converts numbers, and its
Base64 tools encode or decode input. This viewer examines raw file bytes at absolute
offsets and finds byte patterns within a bounded file slice. Army Knife's magic
bytes inspector identifies known file signatures, while this viewer presents the
requested bytes without inferring a file type.

## .gitignore rule tester (2026-11-28 JST)

This tool defaults **on**. The [official bundled DevToys catalog](https://devtoys.app/)
offers a regular-expression tester and text comparison. Testing Git's ordered
ignore rules, directory inheritance and deciding lines is a separate workflow.
Army Knife's Git branch, blob and patch tools cover other Git tasks.
[Rules and limits](gitignore.md).

## CSV/TSV key diff (2026-11-27 JST)

This tool defaults **on**. The [official bundled DevToys catalog](https://devtoys.app/)
lists a text comparer and a JSON array to table/CSV converter. Comparison by
single or composite table keys, across reordered exports with schema changes,
is a separate workflow. Army Knife's CSV profiler summarizes one table and
its CSV-to-SQL converter generates statements. [Table diff scope and limits](csv-key-diff.md).

## HTML hreflang pair inspector (2026-11-26 JST)

This tool defaults **on**. The [official bundled DevToys catalog](https://devtoys.app/)
has no dedicated workflow for comparing hreflang self and return links in two
HTML heads. Generic text comparison and URL utilities serve different workflows.
The comparison covers the official bundle. [Parsing scope and limits](hreflang.md).

## Git blob ID

The Git object ID calculator defaults **on**. The [bundled DevToys list](https://devtoys.app/)
includes a generic hash generator. Git blob IDs include a type and byte-length header
before the raw file bytes, and this tool shows the two repository formats together.
The calculation is scoped to blobs, comparable to
[`git hash-object --no-filters`](https://git-scm.com/docs/git-hash-object).

## iCalendar inspector (2026-11-25 JST)

The iCalendar inspector defaults **on**. The [official bundled DevToys
catalog](https://devtoys.app/) has no dedicated iCalendar inspection workflow.
Generic timestamp conversion does not display recurring event definitions,
exceptions or VTIMEZONE references. [Supported fields and limits](icalendar.md).

## HTTP Cache Age (2026-11-23 JST)

The recorded response age calculator defaults **on**. The [official bundled
DevToys list](https://devtoys.app/) has no dedicated recorded Cache Age calculation.
Cache-Status reads reported hits and TTL, Cache-Control reads directives, and
[Cache Age](cache-age.md) derives elapsed age from explicitly recorded times.
Community extensions are outside this comparison.

## Cache-Status (2026-11-22 JST)

The recorded cache-chain inspector defaults **on**. The
[official DevToys bundled list](https://devtoys.app/) has no dedicated
Cache-Status workflow. Cache-Control reads policy directives and Server-Timing
reads timing metrics. See the [Cache-Status scope and limits](cache-status.md).

## Exact CIDR aggregation (2026-11-21 JST)

The bounded, same-family, network-aligned CIDR-union workflow defaults **on**.
No dedicated workflow appears in the [official bundled list](https://devtoys.app/)
checked 2026-11-21 JST. Generic text list comparison and the existing single-CIDR
calculator do not perform address-set aggregation. Community extensions are
outside the comparison. No package, telemetry, network/font service or workflow
change is added. [Strict bounds, exact counts and policy exclusions](cidr-aggregate.md).
This is the union-only CIDR subset of #60; the broader proposal stays open.

## Literal Git branch names (2026-11-20 JST)

The branch-syntax/diagnostic/full-ref workflow defaults **on**. No dedicated Git
branch checker appears in the [official bundled list](https://devtoys.app/)
checked on 2026-11-20 JST. Generic text/regex tools and existing patch/conflict
inspectors do not implement this workflow. Community extensions are outside the
comparison. No dependency, runtime service, telemetry or font source is added.
[Exact syntax, bounds and repository/hosting exclusions](git-branch.md).

## Redis Cluster hash slots (2026-11-18 UTC)

The UTF-8 key/tag/slot workflow defaults **on**. The [official bundled list](https://devtoys.app/)
checked 2026-11-18 has no dedicated Redis Cluster slot calculator. General hash
tools do not explain the first brace pair or compare placements. Community
extensions are outside this comparison. No dependency or runtime service is
added; the existing GA4 bootstrap and CSP exceptions are removed as explicitly
required for this recurring run. [Exact bounds and exclusions](redis-slots.md).

## Recorded WebSocket Accept calculation (2026-11-18 JST)

The encoded client-key/GUID calculation and recorded response comparison default
**on**. No dedicated workflow appears in the [official bundled list](https://devtoys.app/)
checked on 2026-11-18 JST. General Base64/hash converters and existing HTTP
inspectors do not perform this calculation. Community extensions are outside the
comparison. No connection, dependency, telemetry or font service is added.
[Strict input subset, boundaries and excluded full-handshake semantics](websocket-accept.md).

## PostgreSQL text-array codec (2026-11-14 JST)

The empty/one-dimensional text[] ↔ JSON string/null-array workflow defaults
**on**. The [official bundled list](https://devtoys.app/) was checked afresh on
2026-11-14 JST: no dedicated PostgreSQL array-value codec is listed. Generic
JSON conversion and existing DSN/EXPLAIN/LSN/TXT tools do not implement these
null/quote/escape rules. Community extensions are outside the comparison.
No new dependency, telemetry, font or external runtime service is introduced.
[Exact format assumptions, bounds and SQL-layer exclusions](pg-text-array.md).

## Recorded Content-Range bytes (2026-11-13 JST)

The response-field interval/unknown-total/unsatisfied workflow defaults **on**.
No dedicated counterpart appears in the [official bundled list](https://devtoys.app/)
checked on 2026-11-13 JST. Existing request-range arithmetic generates reference
fields; it does not inspect a recorded response or unknown complete length.
Community extensions are outside the comparison. No network, new dependency
or telemetry is added. [Exact arithmetic and excluded transfer semantics](content-range.md).

## DNS TXT split / restore (2026-11-12 JST)

The dedicated 255-octet UTF-8 TXT fragmentation/reconstruction workflow defaults
**on**. The [official bundled list](https://devtoys.app/) was checked on
2026-11-12 JST: generic escape/unescape differs from DNS character-string
byte limits, decimal octet syntax and exact joined UTF-8 reconstruction.
Community extensions are outside this comparison. Existing overlap defaults
are unchanged. [Exact grammar, bounds and exclusions](dns-txt.md).

## PostgreSQL WAL LSN comparison (2026-11-11 JST)

Exact recorded WAL position comparison and explicit segment arithmetic default
**on**. No dedicated LSN workflow appears in the [official bundled list](https://devtoys.app/)
checked 2026-11-11 JST. Generic base conversion and existing DSN/EXPLAIN tools
do not perform this comparison. Community extensions are outside the comparison.
[Precision, common-history precondition, zero sentinel and segment boundaries](pg-lsn.md).
No database connection, telemetry or new runtime dependency is introduced.

## Forwarded proxy record inspector (2026-11-10 JST)

Recorded Forwarded element/parameter grouping defaults **on**. No dedicated
workflow appears in the [official bundled list](https://devtoys.app/) checked
2026-11-10 JST. General text comparison and existing HAR/CORS/Trace Context
views differ. Community extensions are outside this comparison.
[Structure-only scope, trust limits and privacy](forwarded.md).


## HTTP Accept negotiation preview (2026-11-09 JST)

Recorded Accept q/specificity/exclusion matching against explicit offered
Content-Types defaults **on**. No dedicated negotiation workflow appears in the
[official bundled list](https://devtoys.app/) checked 2026-11-09 JST. The MIME
dictionary and URL tools do not model negotiation. Community extensions are
outside this comparison. No server is contacted.
[Exact literal-parameter model, privacy and limits](http-accept.md).

## JSON Patch Apply Preview (2026-12-06 JST)

The DevToys bundled tools have no dedicated RFC 6902 apply-and-trace workflow,
so this tool is enabled by default. It applies a supplied operation array in
order, reports the first failure, and exports the complete result after
success. [Supported operations, limits and privacy](json-patch.md).

## JSON Merge Patch preview (2026-11-08 JST)

Applying an RFC 7396 patch to a target, including null member deletion and
whole-array replacement, defaults **on**. No dedicated Merge Patch workflow
appears in the [official bundled list](https://devtoys.app/) checked 2026-11-08
JST. JSON formatting, JSONPath and general text comparison do not perform this
transformation. Community extensions are outside this comparison. The existing
JSON comparison and Pointer tools remain separate workflows.
[Bounded semantics, precision and privacy](json-merge-patch.md).

## Recorded HSTS field inspector (2026-11-07 JST)

Exact declared max-age duration, includeSubDomains, duplicate directives and
ordered opaque extensions default **on**. No dedicated HSTS inspection workflow
appears in the [official bundled list](https://devtoys.app/) checked 2026-11-07
JST. General text/date tools and the existing Cache-Control/CORS/cookie views
do not perform this workflow. Community extensions are outside this comparison.
The preload marker never implies membership; no live site is contacted.
[Exact ASCII subset, semantics and bounds](hsts.md).

## HTTP Link header inspector (2026-11-06 JST)

Recorded pagination targets, first-rel relations and ordered opaque Link
parameters default **on**. No dedicated Link header workflow appears in the
[official bundled list](https://devtoys.app/) checked 2026-11-06 JST. General URL
conversion/editing does not separate Link field structure. Community extensions
are outside this comparison. [Exact scope and bounds](http-link.md).

## W3C Trace Context inspector (2026-11-05 JST)

Recorded version 00 traceparent ID/flag inspection and ordered opaque tracestate
entries default **on**. No dedicated Trace Context workflow appears in the
[official bundled list](https://devtoys.app/) checked 2026-11-05 JST. General JWT,
hex and text tools differ; existing JSONL traceId aggregation does not parse
propagation headers. Community extensions are outside this comparison.
[Scope and bounds](trace-context.md).

## Docker image reference inspector (2026-11-04 JST)

Offline named Docker reference decomposition, explicit Hub/library/latest
defaults and digest selection precedence default **on**. No dedicated workflow
was found in the [official bundled list](https://devtoys.app/) checked on
2026-11-04 JST. Hash generators do not inspect named registry references.
Community extensions are outside this comparison. [Scope and bounds](image-reference.md).

## Retry-After inspector (2026-11-03 JST)

Recorded delay-seconds / strict sender-format IMF-fixdate inspection against
explicit receipt time defaults **on**. No dedicated retry-timing workflow was
found in the [official bundled list](https://devtoys.app/) checked on 2026-11-03
JST; generic date conversion does not perform this header workflow. Community
extensions are outside this comparison. [Exact scope and bounds](retry-after.md).

## Ten complementary inspectors (PR #149, completed 2026-10-27 JST)

NDJSON line inspection, typed JSON Pointer flatten/restore, CSV-to-SQL INSERT,
SQLite plan inspection, structured JSONL aggregation, stack grouping, offline
robots rules, sitemap inspection, ISO duration/calendar addition and masked
PostgreSQL DSNs default **on**. The [official bundled list](https://devtoys.app/)
was checked on 2026-10-27 JST; general JSON/SQL/XML formatters, JSONPath, text
comparison and date conversion differ from these dedicated workflows.
Community extensions are outside this comparison. Existing overlap defaults are
unchanged. [Exact scope, bounds and approximations](backlog.md).

## Design / filename tools (2026-10-12)

Cubic-bezier easing, CSS gradient builder, SVG placeholder generator, batch path-string conversion and HSL palette generation are **all opt-in**. Their relationship to bundled DevToys versions and extensions has not been conclusively reverified, so the conservative DevToys-overlap policy is used; no absence claim is made. Each is client-only without added packages.


This is a **2026-10-14 snapshot**, reviewed against the [official DevToys tool list](https://devtoys.app/) and the [default-tools repository](https://github.com/DevToys-app/DevToys.Tools). DevToys extensions are open-ended, so this is a comparison with the official bundled tools, with known older bundled tools treated conservatively. It is not a claim that no third-party DevToys extension offers a similar feature.

| Army Knife tool                        | Default | Reason                                                                                                                                                                                                  |
| -------------------------------------- | ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| JWK / JWKS public-key inspector | On | Dedicated recorded public-key metadata, duplicate IDs/material and RFC 7638 SHA-256 thumbprint comparison. No dedicated workflow in the [official bundle](https://devtoys.app/) checked 2026-10-28 JST. JWT/certificate decoding and generic hashes differ; community extensions excluded. [Scope and bounds](jwk.md). |
| IDN / Punycode domain inspector | On | Dedicated Unicode/ASCII label, code-point and bounded script-advisory workflow. No corresponding bundled tool in the [official list](https://devtoys.app/) checked on 2026-10-26 JST. Community extensions excluded; this is not a complete spoof detector. |
| HTTP byte range inspector | On | Resolves recorded request ranges against an explicit representation size with exact interval counts and unique coverage. No dedicated bundled workflow in the [official list](https://devtoys.app/) checked on 2026-10-25 JST. Community extensions are outside this comparison. |
| Git patch inspector | On | Reads recorded two-way Git patches, file metadata, exact hunk counts and line numbers. Distinct from a general text comparer; no corresponding bundled tool in the [official list](https://devtoys.app/) checked on 2026-10-24 JST. Community extensions are outside this comparison. |
| Content-Disposition inspector | On | Dedicated HTTP response download-name and filename* decoding/priority inspection, distinct from URL decoding. No corresponding bundled tool in the [official list](https://devtoys.app/) checked on 2026-10-23 JST. Extensions are outside this comparison. |
| Response Cache-Control inspector | On | Parses recorded response cache directives, qualified fields, exact seconds, duplicates and unknown extensions. No dedicated workflow in the official bundled list checked on 2026-10-21 JST; third-party extensions are outside this comparison. |
| OAuth PKCE S256 generator | On | Dedicated linked verifier/S256 challenge/optional state workflow. No dedicated PKCE tool in the official bundle/source checked on 2026-10-20 JST; generic password/hash tools differ. Extensions are outside this comparison. |
| CORS response condition checker | On | Compares recorded actual/preflight response conditions with an explicit cross-origin Fetch scenario. No CORS checker appears in the official bundled list reviewed on 2026-10-14; extensions are outside this comparison. |
| SRI integrity generator                  | Off     | Hashing overlaps with bundled hash generators; SRI-specific HTML is additional, but conservatively requires opt-in. No third-party dependency. |
| BOM & line-ending inspector              | Off     | Text encoding and conversion overlap some bundled tools, so conservative opt-in is used. |
| Magic bytes inspector                    | On      | Local fixed binary signatures with extension comparison, not a generic bundled DevToys format converter. |
| User-Agent inspector                     | On      | Passive browser/OS/client-hints heuristic analysis, distinct from bundled URL tools. |
| Set-Cookie attribute inspector           | On      | Static attribute/prefix/SameSite validation, distinct from bundled URL tools. |
| Base64 UTF-8 text converter            | Off     | Standard and URL-safe RFC 4648 text conversion overlaps with the official bundled Base64 encoder/decoder; explicitly opt in from Settings. No third-party package is added.                         |
| Signed integer radix converter         | Off     | Binary/octal/decimal/hex/base-36 integer conversion overlaps with bundled base conversion; explicitly opt in from Settings. BigInt preserves integer precision and no package is added.               |
| Linux permission calculator            | On      | Inspects chmod rwx/special mode bits, scoped symbolic changes, and separate umask creation examples. No corresponding bundled permission calculator appears in the reviewed official list.              |
| Shortcut investigator                  | On      | Looks up documented default shortcut assignments across applications and Web apps. No corresponding bundled shortcut dictionary appears in the reviewed official tool list.                             |
| HAR inspector                          | On      | Summarizes a recorded HTTP archive: request durations, status codes, response sizes, hosts, and media types. No corresponding bundled HAR analyzer appears in the reviewed official list.               |
| .env comparison and inspection         | On      | Parses environment definitions to compare keys and values and report duplicate definitions and malformed lines. This semantic configuration check is distinct from the bundled general text comparer.   |
| URL structure and ordered query editor | On      | Inspects URL components and edits query entries with their order, duplicate keys, and bare flags intact. The bundled URL encoder/decoder provides text conversion; see the source comparison below.     |
| PostgreSQL EXPLAIN JSON inspector      | On      | Inspects recorded plan nodes, row estimates, and timings. The bundled SQL formatter changes SQL presentation; it does not analyze PostgreSQL execution-plan JSON.                                       |
| CSV profiler                           | On      | Profiles columns in existing CSV/TSV data. This is distinct from the bundled JSON Array to Table/CSV converter.                                                                                         |
| Log explorer                           | On      | Filters existing log lines and aggregates severity and repeated messages. The bundled regular-expression tester focuses on testing patterns rather than this log-analysis workflow.                     |
| CIDR calculator, IPv4 and IPv6         | On      | No corresponding bundled tool in the official list.                                                                                                                                                     |
| Unicode invisible-character inspector  | On      | Focuses on code-point locations, bidi controls, joiners, variation selectors, and invisible formatting characters. This is distinct from the bundled text analyzer's general text utilities.            |
| JSON structural diff                   | On      | Compares the parsed JSON tree and reports JSON Pointer paths; ignores object-key order while preserving array order. It is distinct from the bundled text comparer and JSON formatter.                  |
| List operations                        | Off     | Union, intersection, and differences overlap with the bundled List Comparer.                                                                                                                            |
| JSON formatter                         | Off     | JSON formatting is a bundled DevToys feature.                                                                                                                                                           |
| Data size and rate converter           | On      | Exact SI/IEC bit/byte conversions with a separate rate mode; no identical bundled tool found in the reviewed 2026-10-14 list. |
| CSS px/rem/em/vw/vh converter           | On      | Computes CSS lengths with explicit root/element font sizes and viewport dimensions, rather than generic encoding. |
| Unicode normalization comparator       | On      | Displays NFC/NFD/NFKC/NFKD differences and code point previews, distinct from the general character inspector. |
| Slug / identifier maker                 | On      | Multi-line Unicode/ASCII slug creation with collision handling and explicit no-transliteration behavior. |
| Unicode escape converter               | Off     | Conservative overlap with generic bundled text encoders; the user must enable it in Settings. |
| WCAG contrast checker                  | Off     | Color Picker & Contrast shipped in DevToys 1.x. Even though it is absent from the current 2.0 list, treat it as overlap. See the [upstream report](https://github.com/DevToys-app/DevToys/issues/1483). |
| HTML accessibility checker             | On      | Static checks for HTML alt text, names, labels, heading order, and duplicate IDs. The reviewed official list includes an HTML encoder/decoder, but no markup accessibility checker; this comparison does not cover community extensions. |

Cron parsing and JSONPath testing are explicitly present in the official bundled list; neither is implemented in the initial release. If added later, they must be **off by default**. The same applies to Base64, JSON/YAML conversion, date conversion, URL/HTML encoding, hashes, UUIDs, and other listed bundled features.

Tool visibility preferences belong in browser settings. Tool input contents must not be persisted as part of those preferences. Newly introduced overlapping tools must stay off for existing users unless they explicitly enable them.

### Why the URL tool is enabled

The reviewed upstream [UrlEncoderDecoderGuiTool.cs](https://github.com/DevToys-app/DevToys.Tools/blob/main/src/DevToys.Tools/Tools/EncodersDecoders/Url/UrlEncoderDecoderGuiTool.cs) exposes an encode/decode switch, an optional multiline switch, a text input, and a converted text output. Its conversion path calls `UrlHelper.EncodeOrDecode`; it does not expose a parsed component view or an ordered query-entry editor.

Army Knife's URL tool accepts an absolute URL, shows its scheme, authority-related fields, path, and fragment, and edits an ordered sequence of query keys and values. Repeated keys remain separate entries, and a bare flag is distinguished from an explicit empty value. Query decoding and encoding are necessary parts of that editing operation. The app does not expose a standalone text URL encoder/decoder mode. A future standalone mode would be an overlapping feature and must be off by default. This classification is specific to the reviewed bundled implementation and should be revisited when upstream adds relevant capabilities.

## CORS response conditions

The [bounded CORS specification](cors.md) defines request-origin serialization,
method normalization, credentials/wildcard handling, explicit unsafe request-header
names and separate actual/OPTIONS response conditions. This is a static possibility
check, not a browser test or an authorization guarantee. It sends no requests.
Each response is at most 16 KiB / 100 physical lines. Oversized and malformed input
is rejected instead of returning a partial success. Long inputs use the shared
800ms/manual/cancel controls. No new dependency or font distribution is introduced.

## Lightweight converters and boundaries

These converters use only browser-native APIs without adding dependencies, and never store, log, or transmit user input or output.

- **HTML accessibility checker (#124):** parses up to 64 KiB as inert template contents and checks explicit document language, image alternatives, form/control names, button/link names, iframe titles, duplicate non-empty IDs, and skipped native heading levels. It scans at most 10,000 elements and displays at most 500 findings; either cap is shown as incomplete. It yields between scan batches so the shared cancel control can stop a long scan. This is not a WCAG conformance result: computed accessible names, computed visibility, external CSS, pseudo-elements, and generated content are outside scope. No scripts run, resources load, input persists, or network requests are made.

- **Data units (#96):** SI (powers of 1000) and IEC (powers of 1024) are separate. Decimal inputs use exact BigInt rational arithmetic (maximum 96 characters / 24 fractional places). Repeating decimal outputs are truncated to 24 places with an ≈ warning. Rate mode is an explicitly separate unit family with bits or bytes per second.
- **CSS units (#102):** root font, element font, viewport width, and viewport height are required in CSS px, strictly positive and at most 1,000,000. vw and vh scale with their respective dimensions. Output is rounded to six decimal places, warning with ≈ when not exact. Does not inspect live computed styles, percentages or containers.
- **Unicode normalization (#106):** browser-native String.prototype.normalize supports NFC/NFD/NFKC/NFKD. The input is preserved. A preview reports up to the first 32 code points per normalization. Compatibility forms may be lossy; unpaired UTF-16 surrogates are warned about.
- **Slug (#107):** NFKD, lowercase, ASCII combining-mark removal when ASCII is chosen, punctuation separators, and deterministic collision suffixes. Up to 100 non-empty lines. No language-specific transliteration; lines with no supported characters produce explicit errors.
- **Unicode escapes (#109):** strict U+XXXX, JS \uXXXX (UTF-16 surrogate-aware), and JS \u{...} code point forms. Decoding does not evaluate code; rejects invalid input and unpaired surrogates. Output is complete, with a maximum of 64 point details previewed.
- **Signed integer radix conversion (#4):** exact BigInt conversion among bases 2, 8, 10, 16, and 36. An optional sign is accepted; digits are case-insensitive and leading zeros are normalized. The selected base determines the entire input syntax: `0x`/`0b` prefixes, whitespace, separators, fractions, and fixed-width/two's-complement interpretation are not supported. Input is limited to **4 KiB**. The tool is off by default because bundled DevToys includes base conversion.

All text inputs are limited to **16 KiB**. Small inputs apply immediately; after 2,048 UTF-16 code units the existing 800ms debounce/manual control applies.

## Five new local inspector tools

SRI and BOM inspection default off conservatively under the overlap policy; the other three default on. No additional runtime package or CDN is required.

- SRI: exact binary bytes, SHA-256/384/512 Web Crypto digests, Base64 integrity strings, HTML examples with placeholder local paths. Unknown extensions and raw hex show both template tags with an explicit warning, not a guessed resource type. Files up to **8 MiB**, hex input up to **64 Ki characters**. Does not fetch URLs or authenticate origins; does not modify the selected file.
- BOM: strict UTF-8/UTF-16LE/BE byte analysis, BOM and CRLF/LF/CR counts and proportions; supports deliberately requested BOM-free UTF-8 + chosen newline download only after valid strict decode. BOM-less UTF-16 inference is heuristic and clearly marked. Not an arbitrary charset detector. Files up to **8 MiB**.
- Magic Bytes: file signatures and last 128 bytes for ZIP trailer hints; the full file is never parsed. Multiple formats, extension and untrusted declared MIME mismatches may be flagged. No trust/malware guarantee, filename MIME data is not authoritative. Files up to **8 MiB**.
- User-Agent: text **8 KiB**, known-token classification only. Spoofed/frozen UA and missing Client Hints mean results are guesses, not a compatibility or security guarantee.
- Set-Cookie: text **64 KiB** and **64 physical non-empty header lines**, each a separate header, with semicolon-delimited attrs. Expires commas remain intact. Inspect flags, SameSite, Partitioned and name prefixes, including context-sensitive warnings about absent attributes. Does not accept comma-concatenated Set-Cookie headers as separate values, and does not perform HTTP requests. Cookie values do not reach results or exports.
- Binary tasks run in dedicated, cancellable Workers with a 15-second watchdog and in-memory output only. File reads have a size guard before allocation. Input data is never persisted, sent, or embedded in links. No new package licensing obligations.

## Calculation semantics and limits

### Base64 text conversion

- Local UTF-8 text ↔ RFC 4648 Base64, with explicit standard (padded) and URL-safe (unpadded) alphabets. Decoding permits both canonical padded and unpadded encodings, rejects whitespace, mixed alphabets, nonzero unused bits, and invalid UTF-8. Arbitrary binary files are not supported.
- Input is bounded to **256 KiB**. UTF-8 byte count (encode) and ASCII character count (decode) are validated without truncation. Unpaired UTF-16 surrogates are rejected to prevent silent replacement; decoding preserves a UTF-8 BOM.
- Inputs of up to **8,192 UTF-16 code units** are computed synchronously. Larger inputs use the common 800ms/manual execution controller and a dedicated cancellable same-origin Worker, with a 5-second timeout. Input/results remain in memory and are not logged, persisted, or transmitted.
- DevToys bundles Base64 encoding/decoding, so the tool is **off by default** on fresh installations and remains off for existing users until explicitly enabled. No extra dependency or downloaded model is introduced.

### Linux permissions

The [permission calculator specification](chmod.md) documents the complete
12-bit octal editor, explicit-class symbolic subset, GNU directory set-ID
preservation, five-digit GNU command examples, and separate bitwise umask
examples. Calculations are instant and bounded to 256 UTF-8 bytes / 32 symbolic
clauses. There is no filesystem, shell, ACL, or effective-access simulation.
The official DevToys list and default-tools tree were rechecked on 2026-10-12;
no corresponding bundled tool was found. This does not cover every extension.

### HAR

- Accepts a recorded [HAR 1.2](https://www.softwareishard.com/blog/har-12-spec/) `log.entries` document, with a **16 MiB UTF-8 input** and **100,000-entry** limit. Rust/WASM analysis runs inside a Web Worker. Recorded URLs are parsed as data and are never requested, replayed, or opened.
- Reports status-code counts, the most frequent **20 host and media-type groups**, and the **20 slowest requests**. Omitted groups are counted explicitly. This is an analyzer of the fields it uses, not a complete HAR schema validator.
- Known response bytes are `response.headersSize + response.bodySize` only when both values are known. Missing, null, or `-1` sizes contribute to the unknown count rather than an invented zero-size response. Decoded content sizes and vendor-specific fields do not substitute for these fields.
- Durations use recorded `entry.time`. Unknown durations are excluded from averages and slowest-request lists. Requests can overlap, so accumulated durations are not presented as page-load time.

### .env

- Each input allows **256 KiB UTF-8**, **10,000 physical lines**, **2,000 valid definitions including duplicates**, and keys of at most **128 ASCII identifier characters**. The parser is a documented dotenv-style subset, not a shell interpreter or a promise of compatibility with every dotenv library. [Node.js's environment-variable documentation](https://nodejs.org/api/environment_variables.html) also explains why dotenv syntax needs an explicit specification.
- Supports optional `export`, `#` comments outside quotes, and single- or double-quoted multiline values. CRLF/CR is normalized to LF. Double-quoted `\n` and `\r` become line breaks; other backslashes remain literal. There is no variable expansion, command substitution, file access, or shell execution.
- The last valid definition wins. All valid duplicate line numbers are retained, while at most **200 diagnostic rows per input** are returned; summary counts cover every detected issue. Malformed definitions are omitted and mark the comparison incomplete, so missing-key results are not silently presented as conclusive.
- Keys are case-sensitive and returned in stable ordinal order. Comparisons use decoded string values, not text-line ordering. Inputs, outputs, and diagnostic state remain in memory. The UI pages through **100 result rows** at a time; explicit copy/download includes all parsed keys and full values, including values hidden in the table.

### URL

- Accepts an absolute hierarchical URL with a non-empty host, limited to **16 KiB UTF-8** and **200 query entries**. Relative/opaque URLs, embedded control characters, malformed query percent encoding/UTF-8, and unpaired UTF-16 surrogates are rejected. Output produced by editing also has a **16 KiB** limit.
- Uses the [WHATWG URL Standard](https://url.spec.whatwg.org/) through the browser's `URL` and `URLSearchParams` APIs. Host case, IDNs, default ports, and path segments can be normalized. Credential fields, path, and fragment retain the parser's percent encoding. Constructing these URL objects does not contact the host.
- Query entries preserve order and duplicate keys. `flag` and `flag=` stay distinguishable; empty ampersand segments have no entries and are omitted. Editing uses form encoding: a space becomes `+`, a literal plus sign becomes `%2B`. No address is turned into a navigation link or opened by the tool.

### PostgreSQL EXPLAIN

- Accepts the [PostgreSQL EXPLAIN `FORMAT JSON` output](https://www.postgresql.org/docs/18/sql-explain.html) array, or one statement object with a `Plan` field. Input is limited to **512 KiB UTF-8**, JSON depth **64**, **50,000 JSON values**, **20 statements**, and **1,000 plan nodes** across all statements. The tool consumes existing output and has no database connection or SQL execution API.
- Numeric tokens are retained losslessly until a supported metric is read. Unknown fields such as a 64-bit `Query Identifier` are ignored without first rounding them into JavaScript numbers. Supported metrics reject negative values, invalid types, and decimal precision loss; estimated rows and loop counts must be safe integers. Duplicate JSON object keys are rejected, and parsed objects have no prototype.
- Plan nodes appear in deterministic depth-first order. The report includes node type, relation/index context, estimated and actual rows, actual loops, row-estimate ratio, costs, and recorded timings. Absent measurements remain null; zero estimates and unexecuted nodes have explicit states instead of fabricated finite ratios.
- [PostgreSQL's EXPLAIN interpretation guide](https://www.postgresql.org/docs/18/using-explain.html) specifies that actual rows and times are per-loop averages and that a parent's time includes child work. The inspector preserves those semantics, uses the statement's recorded planning/execution times, and never sums node times into a claimed wall-clock duration. Costs are planner units, not milliseconds; a `Seq Scan` or `Sort` node alone does not establish a performance problem.
- The UI pages through **100 nodes** at a time. Explicit copy/download contains the complete bounded report, regardless of the current filter or page.

### CIDR

- CIDR input must include a prefix length. IPv4 accepts exactly four decimal octets, without ambiguous leading zeroes. IPv6 accepts compressed forms and a final embedded IPv4 address; bracketed URL literals and zone identifiers are intentionally not accepted.
- Canonical IPv6 output follows [RFC 5952](https://www.rfc-editor.org/rfc/rfc5952): lowercase, the longest leftmost zero run, and no compression of a single zero group. IPv4-mapped addresses use mixed notation.
- Every address and count is calculated using `bigint`. Counts are returned as decimal strings, including the exact `2^128` size of `::/0`.
- IPv4 `/31` uses the two-address point-to-point interpretation of [RFC 3021](https://www.rfc-editor.org/rfc/rfc3021). `/32` describes a single address. Neither has a directed broadcast entry.
- IPv6 has no broadcast entry and no invented generic usable-host count. The inclusive first and last addresses and total address count describe the mathematical range. IPv4 host counts are the conventional subnet calculation, not a guarantee that every address is globally routable or assignable.

### JSON

- Each input is limited to **512 KiB of UTF-8**, nesting depth **64**, and **50,000 parsed value nodes**. Comparison has a **100,000-node** traversal limit and returns at most **2,000 changes**. Truncated results are explicitly marked, and their summaries count only the returned changes.
- The parser rejects duplicate object keys instead of silently keeping the last value. It constructs objects with a null prototype, and comparisons use own-property checks, so keys such as `__proto__` and `constructor` are data.
- The parser rejects integers outside JavaScript's safe-integer range, overflow, underflow, and decimals whose significant digits would change in the shortest decimal round trip. For example, `9007199254740992`, `9007199254740991.1`, and `0.10000000000000001` are rejected. Ordinary decimals such as `0.1` are accepted. This protects comparisons and formatting from silently hiding numeric differences; it is not arbitrary-precision arithmetic.
- Numeric spellings such as `1`, `1.0`, and `1e0` compare as equal. Negative zero and zero compare as equal. Formatting normalizes numeric spellings.
- Paths use [RFC 6901 JSON Pointer](https://www.rfc-editor.org/rfc/rfc6901) escaping. Empty string means the document root; `/` refers to an object property whose name is empty. Array order is significant. Diff records are a change report, not an RFC 6902 patch-document API.

### Unicode

- Input is limited to **512 KiB of UTF-8**. At most **1,000 finding rows** and **20,000 preview characters** are rendered, while the total finding count covers the complete accepted input.
- Locations include a zero-based UTF-16 offset, a one-based code-point position, and one-based line and code-point column. CRLF is counted as one line break.
- Unicode joiners, variation selectors, unusual spaces, and directional controls can be legitimate language or emoji content. Detection is informational; the tool does not classify text as malicious and does not silently remove characters.
- Unicode property classifications and normalization use the browser's Unicode implementation. UTF-8 byte counts use `TextEncoder`; unpaired UTF-16 surrogates are shown explicitly and encode as replacement characters.

### Contrast

- Uses the [WCAG 2 relative luminance and contrast calculation](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) for **opaque sRGB** `#RGB` or `#RRGGBB` colors. Alpha colors are rejected instead of silently discarding transparency.
- Pass/fail thresholds use the unrounded ratio. Displaying `4.5` after rounding does not turn a value below `4.5` into a passing result.
- Normal-text AA uses `4.5:1`, large-text AA and non-text contrast use `3:1`, normal-text AAA uses `7:1`, and large-text AAA uses `4.5:1`. The two-color calculation does not by itself establish the accessibility of an entire interface.

## Vite+ references

The project uses VoidZero's **Vite+**, not only Vite. Its [local CLI documentation](https://viteplus.dev/guide/local-cli) supports project-pinned `vite-plus` installations; [test APIs](https://viteplus.dev/guide/test) are imported from `vite-plus/test` and configured in `vite.config.ts`. [Package management](https://viteplus.dev/guide/install) supports `vp install --frozen-lockfile`. The [CI guide](https://viteplus.dev/guide/ci) recommends the official `voidzero-dev/setup-vp` action with an exact release or commit SHA; the moving `v1` tag is no longer updated.

## New inspector classifications (Issues #29, #30, #66, #76, #97)

- **Text statistics/case & string escaping: Off.** These overlap with general DevToys text-encoding/utility functionality. Explicit opt-in is required.
- **HEX/RGB/HSL/HSV conversion: Off.** DevToys offers color picking/conversion. Keep the new overlapping tool disabled by default.
- **HTTP status/MIME offline reference: On.** A curated, local reference for response semantics and media types, distinct from sending or diagnosing live requests.
- **Git merge/diff3 conflict inspector: On.** Passive parsing and independent copying; never applies a patch, resolves a conflict or performs Git operations.
- These conservative decisions use the documented bundled DevToys snapshot above, without claiming absence of third-party extensions. Inputs are memory-only; preferences are the only persistent app data.

## ETag preconditions

The [official bundled list](https://devtoys.app/) was checked on 2026-11-02 JST.
Generic hashes and text comparison do not inspect recorded ETag conditions or
strong/weak If-Match / If-None-Match precedence. This complementary tool defaults
**on**; third-party extensions are outside the comparison. Its [bounded model,
unknown states and non-goals](etag.md) do not predict a live HTTP response.

## OAuth PKCE S256

The [PKCE specification](pkce.md) describes strictly bounded native Web Crypto
operations, full RFC unreserved verifier syntax, manual random generation, optional
independent state and cancellation by discarding late results. No Worker or WASM
is required for the maximum 128-byte digest. No added runtime dependency or license
is introduced; existing self-hosted Noto/Sarasa font delivery is reused.

## Server-Timing

The official bundled list at [devtoys.app](https://devtoys.app/) was checked on
2026-10-22 JST. It has no dedicated Server-Timing sender-syntax inspector, so this
complementary tool defaults **on**. The comparison excludes third-party extensions.
[Scope, strict grammar, precision and bounds](server-timing.md) describe the
offline interpretation; no duration summation or live request diagnosis is made.
