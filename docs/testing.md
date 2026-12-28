# Testing and deployment

## Packed DIB row stride (2026-12-29 JST)

A bit-by-bit row writer checks independently where pixel data ends and where DWORD-aligned rows end. Vectors cover all supported depths, nibble-packed widths and exact large products. Browser coverage includes all eleven locales, keyboard input, privacy, narrow layouts and invalid dimensions.

## Interleaved PCM byte locator (2026-12-28 JST)

Sequential-writer enumeration covers channel and frame boundaries, packed versus padded 24-bit storage, exact 20-digit positions, and invalid input. Browser cases exercise local search, all eleven languages, keyboard, narrow layouts, stale result clearing, and no input transmission or persistence.

## Disk sector boundaries (2026-12-27 JST)

Independent sector intersection enumeration checks empty, partial and full sectors for varied alignments. Unit tests cover the positive offset convention, exact large LBAs and unknown offsets. Browser cases cover the UI, invalidation, narrow layouts, localization and local-only behavior.

## CPU affinity mask (2026-12-26 JST)

Unit tests cover high bits, ranges, overlaps and invalid masks. Browser tests
cover search, keyboard switching, clipboard payloads with a stub, all locales,
long lists at narrow widths and privacy. The published test starts at the
Japanese home, crosses bit 31 and rejects CPU 256.

## A1 range to GridRange (2026-12-25 JST)

Tests cover column transitions, absolute markers, reversed and invalid ranges,
full-grid counts and stale output. Browser tests cover search, keyboard copy
with a clipboard stub, 11 locales, narrow layouts and privacy. The published
test starts at the Japanese home and crosses column Z.

## ISO week date (2026-12-24 JST)

Tests cover both conversion directions, calendar and week-year boundaries,
nonexistent dates and weeks, the final partial display and Vapor edits. Browser
tests check all locales, narrow layouts, keyboard selection, search, privacy and
reload. The published test starts at the Japanese home and changes days.

## SQLite rowid varint (2026-12-23 JST)

Unit vectors exercise every length transition, signed limits and invalid bytes.
The Vapor mount and browser tests cover editing both ways, clearing stale output,
keyboard focus, all locales, narrow layouts and request/storage checks. The
public test enters from the Japanese home and checks the ninth byte and errors.

## CSS width constraints (2026-12-22 JST)

Unit tests cover conflicting constraints, ties, zero, none, padding and border
floors, and invalid input. The Vapor integration test checks invalidation and
recovery. Chromium and Firefox compare both sizes to native layout and exercise
11 languages, keyboard reset, desktop and mobile, both themes, paste rejection,
search, reload and request privacy. The public test edits both constraints.
[Examples and limits](css-width.md).

## CSS stacking order (2026-12-21 JST)

Unit and Vapor tests check tree order, negative levels, ties, invalid values
and recovery. Chromium and Firefox use elementsFromPoint to check the
painted order against the displayed order. Tests cover all 11 languages,
desktop and mobile, both themes, keyboard use, search, paste and privacy.
The public test opens the Japanese home and toggles the parent level.
[Examples and limits](stacking-context.md).

## CSS object-fit preview (2026-12-20 JST)

Unit tests cover five sizing modes, positive and negative free space, invalid
dimensions and extreme aspect ratios. The Vapor route checks stale output.
Chromium and Firefox exercise five languages, both themes, keyboard alignment,
SVG geometry, search, copy, invalid paste, reload and network privacy.
The public smoke test switches from cover to contain and checks invalidation.
[Examples and limits](object-fit.md).

## DNS SOA serial comparison (2026-12-19 JST)

Unit tests cover both directions across zero, equality, half-cycle boundaries,
valid ranges and invalid input. The Vapor integration test checks recovery.
Chromium and Firefox cover home search, five languages, desktop and mobile,
keyboard input, invalid pastes, both invalid fields, requests and reload.
The Pages test checks wraparound and undefined order from the Japanese home.
[Examples and limits](dns-serial.md).

## PostgreSQL NUMERIC preview (2026-12-17 JST)

Unit tests cover exact decimal arithmetic, both signs, ties, carries,
negative scales, scales above precision, extreme limits and invalid input.
The Vapor route checks that edits update the copy action and remove stale
results. Browser checks cover five languages, both themes, narrow and wide
layouts, keyboard input, paste rejection, search, copy, reload and local
requests. The Pages smoke test checks overflow and recovery by increasing
precision. [Examples and limits](pg-numeric.md).

## Frame and timecode converter (2026-12-16 JST)

The unit suite checks both directions, exact-rate elapsed time, the first
and last frame of each minute of both DF cycles, skipped labels and day
limits. The Vapor route covers sample, navigation, error recovery and rate
changes. Browser tests cover five locales, keyboard stepping, desktop light
and mobile dark layouts, search, rejected pastes, explicit copy, local
requests and reload. The Pages test checks the transition from index 1799
to 1800 and rejects a skipped label. [Reference examples](frame-timecode.md).

## Git .mailmap preview (2026-12-15 JST)

Unit tests cover all four rule forms, field updates, priority, duplicate
contacts, ASCII case folding, CRLF, ambiguous comments and input limits.
The Vapor integration test edits and clears the sample. Chromium and
Firefox cover five locales, keyboard activation, desktop light and mobile
dark layouts, home search, file import, paste rejection, copy, requests and
reload. The Pages test opens the tool from the Japanese home page and
removes a specific rule to check the fallback. [Git comparison](git-mailmap.md).

## LSP position converter (2026-12-14 JST)

Unit tests check UTF-8, UTF-16 and UTF-32 boundaries, line terminators,
combining marks, BOMs, clamping and input limits. The Vapor route covers
invalidation and recovery. Chromium and Firefox exercise all five locales,
desktop light and 390 px dark themes, keyboard input, search, empty files,
CRLF imports, rejected pastes, request auditing and reload. The Pages test
checks the deployed revision and edits the sample from the Japanese home.
[Examples and limits](lsp-position.md).

## WebVTT subtitle timing coverage (2026-12-13 JST)

Unit tests cover timing grammar, block markers, optional identifiers, line
endings, exact milliseconds, order, simultaneous and touching cues, and
input limits. The Vapor route tests invalidation and recovery. Production
Chromium and Firefox cover home search, keyboard input, five locales, both
themes, desktop and 390 px layouts, pagination, local file import, pending
read replacement, rejected paste, inert markup and request auditing. The
Pages smoke test checks the deployed revision and edits the sample to remove
the overlap. [Timing rules and limits](webvtt.md).

## PostgreSQL sequence headroom coverage (2026-12-12 JST)

Unit tests cover ascending and descending steps, no-cycle and cycling
boundaries, unknown state, exact 64-bit inputs, CSV validation and input
bounds. The Vapor route and the production browsers exercise edits,
stale-result removal and recovery. Chromium and Firefox cover all five
locales, both themes, keyboard activation, 390 px layouts and privacy.
The public smoke test binds the static assets to the deployed revision and
recomputes the sample after an edit. [Export and calculation details](pg-sequence.md).

## CSS selector tester coverage (2026-12-11 JST)

Unit tests cover tree order, exact counts, text shortening, byte and
structure boundaries, selector complexity and the display budget. The
Vapor route checks input changes and empty fragments. Production Chromium
and Firefox exercise the product-card sample, unsupported and invalid selectors,
cancellation during the countdown and Worker execution, five languages,
both themes, keyboard operation,
390 px layouts and request auditing with inert markup. The Pages smoke
test checks both the deployed revision and the no-fallback sample.
[Sample and limits](css-selector.md).

## SVG path command viewer coverage (2026-12-10 JST)

Unit tests cover relative and absolute commands, implicit groups, compact
arc flags, exponent notation, zero-length paths, syntax errors and limits.
The real Vapor route validates immediate updates and stale result removal.
Production Chromium and Firefox compare curve bounds with native SVG,
check degenerate paths and exercise five locales, both themes, keyboard
activation, narrow layouts, rejected paste and exact-distribution request
auditing. The Pages smoke test verifies the deployed revision and recalculates
geometry after an edit. [Input format and limits](svg-path.md).

## MCP tools/list inspector coverage (2026-12-09 JST)

Unit tests cover bare and wrapped responses, shape and duplicate validation,
exact names, required-name sets, pagination presence and input limits.
The real Vapor route tests separate inspection, comparison and invalidation.
Production Chromium and Firefox test five locales, both themes, keyboard
activation, desktop and 390 px layouts, inert names, oversized paste,
reload and exact-distribution request auditing. The Pages smoke test checks
the deployed revision and edits an input to recompute the comparison.
[Formats and comparison scope](mcp-tools-list.md).

## PostgreSQL bind parameter check coverage (2026-12-08 JST)

Unit tests cover quoting, comments, identifier boundaries, positional array
arguments, repeated references, malformed input and exact limits. Production
Chromium and Firefox test five locales, both themes, keyboard activation,
desktop and 390 px layouts, stale-result removal, reload and exact-distribution
request auditing. The public smoke test checks the deployed revision and
recalculates a missing argument after editing the count.
[Scope and limits](pg-bind.md).

## Chrome Trace Long Tasks coverage (2026-12-07 JST)

Parser tests cover observed Chrome metadata and task timings, identity by
process/thread pair, complete-phase and category matching, the exact 50 ms
boundary, duplicate and overlapping traces, precision, and invalid or empty
input. File tests exercise plain UTF-8, bounded native gzip decompression,
and malformed data. Production Chromium and Firefox tests run in desktop and
390 px projects, cover five locales, both themes, keyboard input, real Worker
cancellation and timeout, raw and gzip files, memory lifetime, and requests
against the exact distribution manifest. A Pages test checks the published
revision and processes the recorded fixture projection.
[Format, limits, and capture provenance](chrome-trace.md).

## JSON Patch Apply Preview coverage (2026-12-06 JST)

Unit tests cover ordered operations, pointer escaping, object and array rules,
root policy, numeric precision, exact UTF-8 and copy growth limits, and trace
truncation. Real Vapor integration checks stale exports, rejected paste,
editable CR whitespace, clipboard and countdown cancellation. Production
Chromium and Firefox cover all five locales, both themes, narrow widths,
keyboard access, actual export, Worker cancellation, memory lifecycle and the
exact distribution asset audit. The Pages smoke test checks the deployed
revision and verifies success and first-failure behavior from the public home.
[Patch rules and limits](json-patch.md).

## CSS Grid placement coverage (2026-12-05 JST)

Unit tests cover signed lines, span order, conflicts, tracks on either side
of the explicit grid, and bounds. The real Vapor route checks edits and stale
result removal. Chromium and Firefox compare the preview with native CSS Grid
geometry and cover five locales, both themes, keyboard use, narrow widths
and the exact distribution asset audit. The Pages smoke test opens the tool
from the public home and checks the deployed revision.
[Placement rules and input limits](css-grid-placement.md).

## SVG viewBox fit coverage (2026-12-04 JST)

Unit tests cover all nine anchors, meet, slice, none, signed origins,
decimal and size bounds, and finite extreme previews. The real Vapor route
checks editable values and stale-result removal. Production Chromium and
Firefox exercise keyboard controls, both themes, five locales, narrow
layouts, native SVG matrix comparisons and the exact distribution asset
audit. The Pages smoke test checks the revision and two fit modes.
[Calculation and input limits](svg-viewbox.md).

## Git status porcelain v1 coverage (2026-12-03 JST)

Parser tests cover all seven conflicts, index and worktree counts, paths with
quoted arrows and C-style escapes, UTF-8 and row limits, and unsupported
formats. A temporary Git repository exercises native staged and unstaged
renames and intent-to-add combinations. Vapor integration checks editing and
stale result removal. Chromium and Firefox cover five locales, both themes,
keyboard correction after CRLF paste, narrow layout, memory reset and exact
distribution assets. The Pages smoke test binds its manifest to the deployed
revision and checks both a sample and an edited snapshot.
[Status semantics and input limits](git-status.md).

## CSS font-weight matching coverage (2026-12-02 JST)

Parser and matcher tests cover the directional search at 400 and 500,
fractional precision, exact matches, reversed and overlapping intervals,
duplicate faces, and input limits. The real Vapor route checks invalidation
and recovery. Chromium and Firefox cover the five locales, both themes,
keyboard operation, 390 px layout, CRLF paste boundaries, memory reset and
the exact distribution asset manifest. The public Pages smoke test binds
the asset manifest to the deployment revision and checks a fallback and
an exact interval match. [Matching rules and input limits](css-font-weight.md).

## HTTP Vary comparison coverage (2026-12-01 JST)

The parser tests cover case, absence versus a present empty value, wildcard,
ordered repeated lists, quality weights, uncertain comparisons, malformed
input and raw byte and line limits. The real Vapor route tests invalidation
and recovery. Chromium and Firefox cover all five locales, both themes,
keyboard operation, 390 px layout, CRLF paste boundaries, memory-only lifecycle
and the exact distribution asset manifest. The live Pages smoke test uses the
merge revision and verifies both a matching field and a wildcard.
See [comparison rules and limits](http-vary.md).

## PostgreSQL identifier preview coverage (2026-11-30 JST)

The pure tests cover UTF-8 clipping at the 63-byte boundary, ASCII folding,
distinct-name groups, invalid rows, exact input bounds and visible escapes.
The real Vapor route checks sample, mode switching, rejection and recovery.
Production Chromium and Firefox cover all five locales, both themes, keyboard,
desktop and 390 px viewports, raw CRLF paste boundaries, inert rendering, local
state reset and requests against the exact distribution manifest. The public
smoke test checks the existing Pages revision and both modes.
See [comparison assumptions and limits](pg-identifier.md).

## .gitignore rule tester coverage (2026-11-28 JST)

Pure tests compare decisions, winning patterns and their line numbers with
native Git and cover path types, ancestor exclusions, encodings and bounds.
The real Vapor route verifies CRLF paste editing, stale-result invalidation and
pending cancellation. The four Chromium/Firefox projects cover five languages,
both themes, 390 px layouts, keyboard operation, Worker cancellation,
complete JSON download and exact-distribution request and storage audits.
The Pages smoke test checks the deployed revision and the sample.
See the [matching rules and limits](gitignore.md).

## CSV/TSV key diff coverage (2026-11-27 JST)

The pure tests check exact key tuples, reordered input, mixed CSV/TSV, schema
changes, invalid or ambiguous records, resource limits, spreadsheet CSV
escaping and completeness beyond the preview. The real Vapor route covers
key selection, stale results, pending cancellation and recovery. Production
browser tests exercise the five locales, the four Chromium/Firefox projects,
local file import, explicit download and the exact-distribution asset audit.
The Pages smoke tests check the revision and run the sample comparison.
See the [comparison rules and bounds](csv-key-diff.md).

## HTML hreflang pair coverage (2026-11-26 JST)

Pure tests cover actual head links, HTML recovery and entity decoding, fallback,
both directions of language matching, third-page scope and exact byte/count
limits. The real Vapor route covers immediate updates, stale-result invalidation,
raw CRLF paste rejection and pending cancellation. The production browsers
cover the five languages, themes, keyboard activation, 390 px layouts, manual
Worker application and memory-only lifecycle. Passive resource tags are tested
through both parsing paths with an exact asset allowlist and CSP violation
monitoring. The public smoke test checks the Pages revision and sample.
See the [scope and comparison rules](hreflang.md).

## HTTP Cache Age coverage (2026-11-23 JST)

Pure tests pin the conservative maximum, ties, future Date, missing Age, invalid
and missing inputs, duplicate fields, exact bounds and millisecond precision.
The real Vapor view tests immediate execution, stale-result invalidation,
rejected paste, ignored file drops, clear and the mounted status region.
Production browser tests cover five locales, both themes, keyboard, narrow
viewports, clearing on reload and navigation, and exact-distribution asset
and storage auditing. Public smoke tests use the Pages revision manifest.
See the [calculation and limits](cache-age.md).

## Cache-Status coverage (2026-11-22 JST)

Parser tests cover wire order, exact signed values, false and missing values,
opaque extensions, malformed structured fields and exact input bounds. The
real Vapor view checks stale-result invalidation, raw CRLF paste bounds,
immediate output, the 800 ms boundary, cancellation and manual apply.
Production browser cases exercise the five localized routes, keyboard and
viewport behavior, both themes, explicit JSON download and exact-distribution
network auditing. Pages cases use its revision manifest. See the
[Cache-Status scope and limits](cache-status.md).

## Exact CIDR aggregation coverage (2026-11-21 JST)

Pure tests cover duplicates, containment, gaps, non-alignable adjacency, /0 and
final addresses, /32-/128 precision, mapped IPv6, all input/output bounds and
indexed atomic rejection. Native Python collapse comparisons cover every prefix
width and deterministic corpora; existing CIDR tests keep shared parser/formatter
behavior intact. Actual Vapor verifies both complete exports, all locales,
imports/late reads, immediate/800ms/manual/cancel/disposal and raw CRLF bounds.
Four-project production browser tests check five languages, themes, keyboard/
390px, actual full text/JSON downloads, lifecycle and exact-asset privacy. Paused
clock tests pin the 799/800ms boundary; delayed native-read setup is explicitly
awaited before completion. Live Pages cases retain strict merge-revision checks.
See [bounded union-only semantics](cidr-aggregate.md). Screenshots contain only
documentation addresses; no workflow/test budgets or protections are weakened.

## Literal Git branch coverage (2026-11-20 JST)

Pure tests check each documented rule, native Git outside a repository across
non-NUL ASCII and Unicode edge cases, literal refs, empty/duplicate names, raw
and decoded byte/count bounds, surrogates and atomic parse failures. Real Vapor
checks 32-row preview versus complete copy, translated reasons, imports and late
reads, immediate/800ms/manual/cancel/disposal and original CRLF byte boundaries.
Four-project production E2E checks five locales, both themes, keyboard/390px,
actual complete downloads, pending imports, memory lifecycle and the shared
exact-asset network audit. Public cases extend the existing Pages job and check
its manifest revision. No tests or workflow budgets are removed or relaxed.
See [branch-only scope and limits](git-branch.md); screenshots use synthetic names.

## Redis Cluster slot coverage (2026-11-18 UTC)

Pure tests cover the documented CRC vector, independent Python binascii vectors,
all first-brace rules, duplicate/empty/control/Unicode keys, exact byte/count
bounds, lone surrogates and atomic errors. Real Vapor covers full copy versus
32-row preview, five locales, immediate/800ms/manual/cancel/disposal and pending
file-read invalidation, including raw 8,192/8,193-byte CRLF paste boundaries. Four-project production E2E covers keyboard/mobile,
themes, all languages, complete actual downloads, imports, input lifecycle and
exact-dist-asset privacy. A separate production-hostname route serves the same
distribution to catch hostname-conditional telemetry. Public tests exercise the
existing Pages deployment. CSP verifier regressions reject third-party
script/image/connect exceptions. The build-generated `public-assets.json`
contains the Git revision and exact distribution paths. Distribution verification
rejects stale inventories; local and live audits use its shared parser and reject
unlisted paths. Live CI verifies that the manifest matches the deployed revision. Synthetic screenshot keys contain no real data.
These verify [offline slot arithmetic](redis-slots.md), not Redis command success.

## WebSocket Accept coverage (2026-11-18 JST)

`src/lib/tools/websocket-accept.test.ts` checks the RFC 6455 vector, independent
native Node hash vectors, exact raw UTF-8 limits, canonical padding, ASCII/field
grammar, omitted/null/false distinctions and sanitized crypto/abort/watchdog
failures. Real Vapor tests exercise actual cryptography, immediate auto-off
behavior, both independent exports, rejected edits, all five locales and
running/cancel/retry/supersession/timeout/disposal. Production browser tests run
all four specified Chromium/Firefox desktop/390px projects: native crypto,
five locales/themes, keyboard, real independent downloads, raw file/BOM/UTF-8
rejection, independently pending file reads, memory lifecycle and exact-dist-asset
request/privacy audits. The
timing test delays completion of an actual native digest to verify cancellation
and the watchdog. Existing-Pages public cases check the deployed workflow;
synthetic screenshots contain only the public RFC vector. This verifies a
[bounded field-value calculation](websocket-accept.md), not a complete handshake.

## PostgreSQL text-array coverage (2026-11-14 JST)

`src/lib/tools/pg-text-array.test.ts` covers quoted/escaped/case-insensitive NULL,
empty and numeric-looking strings, ASCII vs Unicode whitespace, all non-NUL
ASCII round trips, Unicode/BOM/surrogate handling, malformed and unsupported
dimensions/SQL/JSON forms, exact raw UTF-8/item/output bounds and atomic errors.
The real Vapor suite exercises both modes, explicit complete copy, the labelled
32-item preview, file/paste rejection, immediate work with auto off, deterministic
800ms/manual/cancel/mode/disposal behavior and all five locales.
`tests/e2e/pg-text-array.spec.ts` runs 40 production cases across Chromium/Firefox
desktop/390px projects: five locales, both themes, keyboard, independent copy and
actual downloads, valid/invalid file imports, BOM, stale-output invalidation,
deferred controls, clearing and exact-dist-asset network/privacy auditing.
Real-browser CR/CRLF/escaped-CR cases reproduce textarea normalization and verify
raw paste/import, protected read-only preview, keyboard edits, original-byte
download and explicit replacement. The opt-in CodeInput behavior is used only
by this tool's PostgreSQL input; existing tools keep their previous behavior.
`tests/public/pg-text-array.spec.ts` adds 20 actual Pages checks after deployment.
Synthetic screenshots contain no real database values. See [scope](pg-text-array.md).

## Recorded Content-Range coverage (2026-11-13 JST)

The [bounded byte-field inspector](content-range.md) checks inclusive endpoints,
known/unknown/unsatisfied-zero states, adjacent large integers, 40 input digits
and 41 derived digits, canonical form, raw UTF-8/ASCII limits and atomic errors.
Real Vapor covers null/zero/false, immediate auto-off behavior, rejected paste,
explicit local file/BOM/UTF-8 rejection, exact JSON, five locales and disposal.
Four-project production E2E checks five languages/themes, keyboard/mobile,
actual downloads, input lifecycle and exact-dist-asset privacy. Public checks
extend the existing Pages suite. No status, body or real transfer is validated.

## DNS TXT coverage (2026-11-12 JST)

The [bounded TXT codec](dns-txt.md) checks 255/256-octet boundaries, UTF-8
scalars crossing fragments, exact decimal/quoted escapes, empty values, BOM,
strict decoding and every raw/data/count cap. Real Vapor checks both modes,
intentional empty exports, rejected edits, five locales, inert text and
instant/800ms/manual/cancel/disposal. Four-project production E2E covers
five locales, themes, keyboard/mobile, exact downloads, state clearing and
exact-dist-asset privacy. Public tests extend the existing Pages suite.
These verify text conversion, not DNS publication or mail authentication.
Reader/actual-worker tests cover opt-in file BOM preservation with unchanged
defaults. Real Vapor and browser drops cover BOM-only/prefixed files and
multibyte byte-limit rejection retaining invalid state after async fallback.

## PostgreSQL WAL LSN coverage (2026-11-11 JST)

`src/lib/tools/pg-lsn.test.ts` checks exact 64-bit arithmetic, adjacent values
above Number.MAX_SAFE_INTEGER, high-half rollover, signed/equal/zero cases,
all supported segment sizes, raw UTF-8 bounds and input-free syntax errors.
`PgLsnTool.test.ts` mounts real Vapor and checks dual-input/segment updates,
immediate operation with auto-apply off, either rejected paste, stale exports,
explicit JSON, all five locales and remount clearing.
`tests/e2e/pg-lsn.spec.ts` runs Chromium/Firefox desktop/small with five locales,
themes, keyboard, responsive screenshots, exact downloads, bounds/lifecycle
and exact-dist-asset network/privacy auditing. `tests/public/pg-lsn.spec.ts`
exercises the same existing Pages destination after deployment. These checks
verify offline arithmetic, not a live database or replication condition.

## Forwarded coverage (2026-11-10 JST)

The [recorded structure inspector](forwarded.md) covers exact grouping,
quoted delimiters/pairs, original order, empty positions, opaque/prototype-like
names, duplicates, strict ASCII and raw byte/count boundaries. Actual Vapor
tests check five locales, inert output, explicit JSON, rejected edits and
instant/800ms/manual/cancel/disposal behavior. Four-project production E2E
checks all five languages/themes, keyboard/mobile, exact download, memory-only
lifecycle and exact-dist-asset privacy. Synthetic screenshots are attached.
No node/host/scheme semantic validation or trusted client inference is made.

After the existing Pages deployment succeeds, the contents-read-only
`verify-public` job runs `pnpm exec playwright test --config playwright.public.config.ts`.
It checks actual published operation in all four Chromium/Firefox projects,
five locales and both themes, attaches screenshots, and verifies private-marker
absence from requests/storage/URL. Analytics and telemetry are removed; the same-origin asset policy applies on
both local and published hosts.


## HTTP Accept coverage (2026-11-09 JST)

The [bounded negotiation preview](http-accept.md) checks exact q grammar and all
1,001 thousandths, specificity before q, explicit exclusion, absent/empty fields,
quoted delimiters, literal parameter matching, ambiguity and raw/count limits.
Real Vapor tests check both inputs, independent rejected edits, inert rendering,
exact explicit JSON copy, five locales and combined-input delayed/manual/cancel
execution and disposal. Dedicated Chromium/Firefox desktop/390px E2E covers
five locales, both themes, keyboard, JSON download, memory-only clearing and
exact-dist-asset request/privacy audits, with synthetic screenshots. This is
a local model; no live server behavior or HTTP 406 response is verified.

## JSON Merge Patch coverage (2026-11-08 JST)

The [RFC 7396 local preview](json-merge-patch.md) covers recursive object merging,
null member deletion, unchanged keys, non-object/array replacement and root null.
Pure cases cover dangerous property names, duplicate decoded keys, precision
rejection and raw byte/depth/node/formatted-output limits. Real Vapor cases
check both inputs' invalidation and independent rejected-edit state, falsy root
outputs, inert rendering, explicit merged-document copy, five locales and the
combined-input 800ms/manual/cancel/disposal lifecycle. Dedicated production E2E
runs in all four Chromium/Firefox desktop/390px projects with five locales,
both themes, keyboard, actual JSON download, memory-only clearing and an
exact-distribution request/privacy audit. Synthetic screenshots are attached.
These checks do not issue HTTP PATCH requests or simulate a particular server.

## HSTS coverage (2026-11-07 JST)

The [recorded HSTS inspector](hsts.md) uses a bounded ASCII field-value model.
Pure tests cover RFC examples, quoted digits/delimiters, all-name duplicate
rejection, opaque extensions, exact BigInt duration, zero and raw byte/digit/
directive/slot boundaries. Real Vapor tests cover all-or-nothing invalidation,
inert values, explicit exact JSON copy, rejected paste, five locales and
800ms/manual/cancel/disposal. `tests/e2e/hsts.spec.ts` checks the production
route in all four Chromium/Firefox desktop/390px projects: five languages,
both themes, keyboard, exact JSON download, memory-only lifecycle and the
exact-dist-asset request/privacy audit. Synthetic screenshots are attached.
These tests do not install a browser policy or query a host/preload service.

## HTTP Link coverage (2026-11-06 JST)

The [bounded Link structure inspector](http-link.md) preserves unresolved targets,
quoted separators, ordered/opaque attributes and first-rel precedence. Parser
tests exercise escapes, missing/repeated rel, null/empty values, malformed
structure and exact byte/link/slot/parameter limits. Real Vapor tests cover
inert rendering, invalidation, 800ms/manual/cancel flow, explicit copy, translations
and disposal. `tests/e2e/http-link.spec.ts` checks five locales, both themes,
keyboard/narrow layout, actual exact JSON downloads, rejected paste, manual-mode
persistence, navigation/reload/locale clearing and exact-dist privacy in all four
Chromium/Firefox desktop/small projects. There is no live API or URI validation.

## Trace Context coverage (2026-11-05 JST)

The [bounded Trace Context specification](trace-context.md) defines recorded
Level 1 version 00 values, exact hexadecimal IDs, bit-mask interpretation and
ordered opaque vendor entries. Pure tests cover all 256 flag bytes, nonzero
IDs, unsupported versions, key/value grammar, duplicate and empty members and
exact raw byte/count limits. Real Vapor tests cover dual-input invalidation,
rejected edits, inert text, explicit copy, translations and memory disposal.
`tests/e2e/trace-context.spec.ts` runs five locales and both themes in all four
Chromium/Firefox desktop/390px projects, verifies actual JSON downloads and
navigation/reload/locale clearing, and audits exact-dist-asset requests for
input leakage. These checks do not test a live tracing backend or propagation.

The repository's [GitHub Actions workflow](../.github/workflows/ci.yml) tests the production build on every pull request, push to `main`, and manual workflow run. A successful run on `main` deploys that same build to GitHub Pages. Pull requests and manual runs on other branches run the complete quality gate without deploying.

## Reproducible build inputs

| Component               | Version or lock                                                                                              |
| ----------------------- | ------------------------------------------------------------------------------------------------------------ |
| Linux runner            | `ubuntu-24.04`                                                                                               |
| Vue / Vapor             | `3.6.0-rc.11`, including the test-only server renderer                                                       |
| Vite+                   | `1.1.0`                                                                                                      |
| Node.js                 | `24.19.0`                                                                                                    |
| pnpm                    | `11.25.0`, selected by `package.json`                                                                        |
| JavaScript dependencies | `pnpm-lock.yaml`, installed with `vp install --frozen-lockfile`                                              |
| Rust                    | `1.99.0`, with Clippy and `wasm32-unknown-unknown`                                                           |
| Rust dependencies       | Exact direct versions and `crates/army-knife-core/Cargo.lock`; Cargo commands use `--locked`                 |
| wasm-bindgen CLI        | `0.2.129`, installed with `cargo install --locked`; the build script also verifies that it matches the crate |
| Python                  | `3.12.12`                                                                                                    |
| Font build dependencies | Exact versions in `scripts/requirements-fonts.txt`                                                           |
| Upstream fonts          | Versioned download URLs and SHA-256 checksums in `scripts/font-sources.lock.json`                            |
| Browser binaries        | The versions selected by the locked Playwright package                                                       |

Actions use explicit release versions; the report uploader is additionally pinned to its full commit SHA. The `setup-vp` action is pinned to `v1.21.2`. Its `version` and `node-version` inputs select Vite+ and Node, and its package manager support reads the project's `packageManager` field. Installation is a separate, visible `vp install --frozen-lockfile` step. See the [Vite+ CI guide](https://viteplus.dev/guide/ci) and the [pinned action definition](https://github.com/voidzero-dev/setup-vp/blob/v1.21.2/action.yml).

The font source archives and generated output are cached together under a key that includes the source lock, build script, and pinned Python requirements. Every restored build still passes the font script's manifest, file checksum, naming, and license checks. Rust dependencies, crate outputs, and the exact wasm-bindgen executable have separate caches. Caches accelerate verified work; they do not replace tests or checksum checks.

## Quality gate

The workflow splits verification into a `build` job, twelve parallel `e2e` browser shards (six Chromium shards and six Firefox shards, each running both desktop and 390 px viewports against the exact `dist` artifact published via `build` outputs), a `browser-report` job that selects the latest attempt per shard for that build (requiring all 12 shards when E2E passes and preserving partial reports when a shard fails) to build one `browser-report-<run ID>-<attempt>` HTML report, and a lightweight `quality` (`if: always()`) gate that requires `build`, `e2e`, and `browser-report` to all succeed (never passing as `skipped` on build failure) before uploading the GitHub Pages artifact on `main`. Each heavy verification job (`build`, `e2e`, `browser-report`, `verify-public`, and `verify-public-report`) has a **180-minute (3-hour) timeout** as headroom against upstream mirror or runner slowdowns, while parallel browser sharding, per-browser Playwright binary caching, adaptive CI workers (`2`–`4` based on `os.availableParallelism()`), and in-memory static file caching in `scripts/serve-dist.mjs` keep normal wall-clock runs fast.

The per-test 45-second timeout, CI retry policy, all four browser projects, every quality gate, and read-only PR permissions remain intact. Earlier runs had expanded the single-job budget from 30 → 40 → 60 minutes as the E2E suite grew past 2,000 cases (with PR #200 and #199 hitting the 60-minute limit on a single runner). The current pipeline performs these steps in order:

1. Install locked JavaScript dependencies and the pinned Python font dependencies.
2. Build fonts and run `python scripts/build-fonts.py --check` against the resulting assets.
3. Run native Rust tests and `cargo clippy --all-targets --locked -- -D warnings`.
4. Compile the Rust crate for `wasm32-unknown-unknown` and generate browser bindings with the matching wasm-bindgen CLI.
5. Load and execute the actual generated `.wasm` in Node through `pnpm test:wasm`. This verifies the CSV, log, set, and HAR operations, structured errors, limits, and large integer preservation across the JavaScript/WASM boundary.
6. Type-check the Vue application, run the Vite+ unit tests, and run `pnpm verify:vapor` for production Vapor compilation and VDOM interoperability.
7. Produce the production build for `/army-knife/` and verify its deployable asset graph with `pnpm verify:dist`.
8. Install Chromium and Firefox with their system dependencies and run all Playwright projects against the built site.
9. Upload the browser report and visual evidence, including on browser test failure. Only a fully successful `main` run uploads the Pages artifact.

The pure TypeScript tests cover IPv4 and IPv6 parsing and subnet boundaries, exact address counts, bounded JSON parsing and structural diffs, JSON Pointer escaping, decimal precision rejection, prototype-safe objects, Unicode positions and invisible character classification, WCAG contrast thresholds, preference storage validation and migration, dotenv diagnostics and comparison, ordered URL query editing, PostgreSQL EXPLAIN metrics, and automatic/manual execution scheduling. Boundary and failure cases are tested alongside successful examples.

The App integration tests use `@vue/test-utils` and happy-dom to mount the actual Vue application, settings dialog, and tool components. They execute the real JSON comparison and inspect its displayed changes, enforce disabled-tool routing, check that CSV and log inputs are discarded on navigation, and verify theme, language, opt-in, and preference-only persistence through the UI. Only the network-dependent font loader is replaced in this suite. WASM success is never simulated; the routing test verifies that switching tools before the 800ms automatic deadline cancels the pending engine start. Small JSON input updates synchronously; large input waits for the debounce or an explicit manual action. The compiled engine and real browser loading are verified separately by the WASM smoke test and Playwright.

## CORS checker coverage

`src/lib/tools/cors.test.ts` exercises origin serialization and exact matching,
credentials on both responses, wildcard exceptions including Authorization,
Fetch method normalization, forced preflight, response status, repeated singleton
and list fields, Vary advisories, malformed input, and byte/line/list limits.
`tests/e2e/cors.spec.ts` runs the production Vapor view in all four browser projects:
five locales, empty/error/result states, keyboard checkboxes, light/dark screenshots,
responsive widths, 800ms/manual/cancel behavior, stale output removal, explicit JSON
download and reload clearing. Its own exact-dist-asset audit also rejects external
requests, query strings, request bodies, WebSockets, private-marker leakage and
browser errors. These tests check the offline analyzer; they do not contact a
cross-origin server or claim a complete browser CORS conformance test.

## Browser coverage

The [Docker image reference inspector](image-reference.md) adds default/explicit
registry, repository/tag grammar, alias/case, exact port text, IPv6, digest
precedence and input/structure boundary tests. Real Vapor tests check immediate
updates, all-or-nothing invalidation, localized errors, explicit export and
disposal. Its four-project browser suite covers five languages, themes,
keyboard/narrow layouts, exact JSON, rejected paste, saved auto-apply off,
navigation/reload clearing and exact-distribution network/privacy audits.

The [Retry-After inspector](retry-after.md) adds exact 40-digit delay, fractional
receipt, calendar/weekday, past/equal, unsupported-date and size-limit vectors.
Real Vapor tests cover rejected-edit invalidation and execution lifecycle.
Its dedicated four-project browser suite covers five locales, both themes,
keyboard/narrow layouts, explicit exact JSON, delayed/manual/cancel behavior,
memory-only clearing and exact-dist-asset privacy with synthetic screenshots.

The [ETag precondition inspector](etag.md) adds literal strong/weak, six-method,
present-empty/absent, wildcard, unknown, precedence, grammar/octet and limit
unit tests. Real Vapor tests check activation, stale-report invalidation,
pending/manual/cancel flow and exact explicit export. `tests/e2e/etag.spec.ts`
covers five locales, themes, keyboard and narrow layouts, real file import and
JSON download, rejected input, memory-only clearing and an exact-dist-asset
network/privacy audit in all four specified Chromium/Firefox projects.
Its 304/412 values describe the bounded model, not live server behavior.

The public [JWK/JWKS inspector](jwk.md) adds published RFC 8037 thumbprint,
canonical base64url/unsigned integer, exact RSA exponent, EC/OKP length,
private-material rejection, metadata, duplicate ID/material, algorithm-family,
deadline and cancellation tests. Its real Vapor tests cover delayed/manual
execution, rejected-input invalidation, explicit copy and late digest disposal.
`tests/e2e/jwk.spec.ts` checks all five locales, both themes, keyboard and narrow
layout, real JSON download/file import, exact integers, private-input rejection,
reload/locale clearing and exact-dist-asset request/privacy auditing in the four
specified Chromium/Firefox projects. Synthetic screenshots contain public test
vectors only. Structural acceptance never means cryptographic validity.

PR #149's ten inspectors have [dedicated parser, Vapor/Worker lifecycle and
four-project browser coverage](backlog.md#verification-and-independent-review).
It includes the five-locale/theme samples, strict JSON/date regressions,
adversarial robots patterns, >64 KiB JSON Pointer restore, secret redaction,
explicit downloads, cancelled pending work, rejected-input invalidation,
reload clearing and the exact-dist-asset privacy audit. Screenshots use synthetic
examples only. No WASM success is mocked or replaced for the full quality gate.

The Content-Disposition inspector adds strict response-field and extended-value
unit tests plus real Vapor execution/lifecycle tests. Its dedicated four-project
browser suite covers all five locales, both themes, keyboard operation, exact
filename* decoding/priority, errors and bounds, delayed/manual/cancel behavior,
explicit JSON export, input clearing and the exact-dist-asset privacy audit.
See [its specification and limits](content-disposition.md).

The lightweight converter engines have dedicated pure TypeScript regression tests in `src/lib/tools/quick-converters.test.ts` for SI/IEC precision, CSS font/viewport contexts, exact signed radix conversion, Unicode normalization, Slug collisions, and U+/JS escape parsing including invalid scalar values. `tests/e2e/quick.spec.ts` covers all five locales in Chromium and Firefox across desktop/small viewports, explicit opt-in, errors, and no secret persistence or network-parameter leakage. Radix coverage includes a value above JavaScript's safe-integer range and invalid base digits.

Base64 text conversion includes RFC 4648, Unicode, BOM, invalid UTF-8, alphabet/padding and size-limit unit tests. `tests/e2e/base64.spec.ts` covers fresh-install opt-in, standard and URL-safe conversions in all five locales across Chromium/Firefox desktop/small, noncanonical/error handling, Worker execution, output download and privacy checks.

The Linux permission calculator adds exhaustive 12-bit mode tests and bounded
symbolic/umask vectors. Its real-App tests exercise synchronous matrix/input
updates, special bits, preview errors and disposal. `tests/e2e/chmod.spec.ts`
checks Chromium/Firefox at both sizes, all five locales, keyboard checkboxes,
light/dark visual evidence, clipboard output, and input privacy.

The shortcut dictionary additionally has normalization and data-integrity tests plus real-App integration tests for focus-only capture, ordered strokes, OS distinctions, modifier-only prefixes, manual/on-screen input, filters, provenance, and all five locales. `tests/e2e/shortcuts.spec.ts` covers the production shortcut view in all four projects, including keyboard operation, responsive themes, source visibility, query clearing, and the exact-asset network/privacy audit. These tests validate the investigator; vendor bindings remain documentation-checked rather than execution-tested in each vendor application.

The HTML accessibility checker tests the limited rule set, input/finding bounds, incomplete-result state, and cancellation between scan batches. Its four-project browser test pastes scripts and remote resource URLs, verifies that neither executes nor makes a request, and checks responsive output; a successful screenshot is attached to the browser report.

[Playwright's configuration](../playwright.config.ts) runs the same scenarios in four projects:

| Project            | Engine   | Viewport    |
| ------------------ | -------- | ----------- |
| `chromium-desktop` | Chromium | 1440 × 1000 |
| `firefox-desktop`  | Firefox  | 1440 × 1000 |
| `chromium-small`   | Chromium | 390 × 844   |
| `firefox-small`    | Firefox  | 390 × 844   |

Tests start a fresh production preview at `http://127.0.0.1:4173/army-knife/`. Reusing an existing server is disabled, so a developer's unrelated or stale server cannot satisfy the test. Browser contexts use English initially, UTC, reduced motion, and blocked service workers. The suite explicitly exercises all eleven supported locales.

`tests/e2e/locales.spec.ts` adds Spanish, French, German, Brazilian Portuguese, Indonesian, and Vietnamese to the existing five-language coverage. In Chromium and Firefox at desktop and small viewports, it checks language selection and URLs, translated search and guides, an actual CIDR calculation with localized number formatting, loaded font faces, shared stylesheet reuse, light/dark screenshots, horizontal overflow, and language persistence across reloads. UI message tests require all 2,754 keys and matching interpolation parameters for every locale; guide tests require all 117 tools and preserve the English example inputs. Static-page verification checks all 1,298 localized documents and their reciprocal language links.

The browser scenarios verify:

- DevToys overlaps are disabled initially; opt-in, opt-out, theme, and language preferences survive reloads.
- The production WebAssembly asset is used for CSV, log, set, and HAR processing. Downloaded results are checked against the full expected data, including integers larger than JavaScript's safe integer range and quoted CSV fields.
- IPv6 `/0` produces the exact `2^128` address count, `/31` handles both point-to-point hosts, and changing valid lightweight input immediately replaces the old result.
- Unicode findings identify invisible and bidirectional controls with the expected positions.
- Large JSON input resets an 800ms countdown on every edit. Playwright Clock checks the remaining-time label and progress bar, then verifies the latest result. Manual apply bypasses waiting, manual-only mode persists, and stale results cannot be downloaded.
- HAR results count HTTP failures, aggregate only known response sizes, group hosts, and rank actual slow requests. Recorded URLs are never fetched.
- Dotenv comparisons distinguish missing, changed, and equal values and report duplicates; values are initially hidden in the result table but explicit exports include the full report.
- URL query editing preserves repeated keys, order, and bare flags and updates the output immediately.
- PostgreSQL EXPLAIN keeps per-loop rows/times, does not add parent and child durations, and accepts unrelated 64-bit identifiers without rounding.
- Vapor-rendered results and child component slots react to locale changes through the VDOM settings dialog.
- Structural JSON diffs escape JSON Pointer paths and reject inputs whose numeric precision would be lost.
- Internal tool, home, category, and language navigation keeps one document, updates the normal URL and page metadata, and supports Back/Forward. Refreshing a normal tool URL still loads its complete static HTML. Switching tools, changing language, or refreshing clears inputs.
- Inputs never appear in local storage, session storage, or the page URL. Reloading clears inputs while preserving only validated preferences.
- Each locale activates the correct self-hosted Noto and code font CSS, and those font faces actually load.
- The settings dialog accepts keyboard operation, traps focus while open, closes with Escape, and restores focus to its trigger.
- Both themes fit desktop and small viewports without page-level horizontal overflow. Screenshots are attached for human review.
- The HTML accessibility checker keeps pasted markup inert, performs no request for embedded resource URLs, does not persist input, and allows long scans to be canceled.

Every scenario also has a network audit. The same first-party-only policy applies to local and published hosts; no Analytics bootstrap or third-party CSP exceptions remain. The test walks the exact files in `dist` to build an allowed asset path set. Browser requests must be same-origin `GET` requests for those files or the site root, with no query string or request body. A private input marker must not appear in a URL, header, or body, and no WebSocket may open. Browser errors and loading errors fail the test. This checks observable browser behavior for the tested workflows; the production asset verification and content security policy provide additional coverage of the shipped bundle.

The suite uses [Playwright Clock](https://playwright.dev/docs/clock) for deterministic countdown testing, [Playwright downloads](https://playwright.dev/docs/downloads), [network events](https://playwright.dev/docs/network), and a [managed test web server](https://playwright.dev/docs/test-webserver). The viewport projects exercise layout in Chromium and Firefox at small widths; they do not emulate mobile Safari or claim coverage of every device.

## Reviewing the artifacts

Each run that reaches the browser tests uploads `browser-report-<run ID>-<attempt>` for 14 days. This artifact contains:

- `playwright-report/`: the HTML report and its embedded attachments.
- `test-results/`: screenshots and retained failure traces.

Open `playwright-report/index.html` from the downloaded artifact to inspect the test results and the explicit light/dark dashboard, IPv6, countdown, HAR, dotenv, URL editor, PostgreSQL plan, and HTML accessibility checker screenshots. The report is retained on successful runs too, so visual review does not depend on a failure. Failed scenarios retain a Playwright trace and an automatic failure screenshot. The suite uses one retry on CI; the report shows both the first attempt and the retry where applicable.

To inspect the report with Playwright's report viewer, run `pnpm exec playwright show-report /path/to/playwright-report`. Visual artifacts support review; there are no screenshot baseline comparisons that would silently accept a layout change.

## Running the checks

With the pinned runtimes installed, the following commands mirror the CI build and analysis gates:

```sh
vp install --frozen-lockfile
python -m pip install --requirement scripts/requirements-fonts.txt
pnpm build:fonts
python scripts/build-fonts.py --check
rustup toolchain install 1.99.0 --profile minimal --component clippy --target wasm32-unknown-unknown
export RUSTUP_TOOLCHAIN=1.99.0
cargo install wasm-bindgen-cli --version 0.2.129 --locked
cargo test --manifest-path crates/army-knife-core/Cargo.toml --locked
cargo clippy --manifest-path crates/army-knife-core/Cargo.toml --all-targets --locked -- -D warnings
pnpm build:wasm
pnpm test:wasm
pnpm typecheck
vp test
pnpm verify:vapor
vp build
pnpm verify:dist
```

Run the browser gate against the completed production build with:

```sh
pnpm exec playwright install --with-deps chromium firefox
pnpm test:e2e
```

GitHub Actions is the reference environment for the full browser gate. Its uploaded reports provide evidence for all four browser projects.

## Pages deployment and permissions

The workflow's default token permission is `contents: read`. Pull request code runs under that read-only job; it receives no Pages write or identity-token permission. The checkout does not persist Git credentials.

The separate deployment job depends on the entire quality job, runs only for `main`, and has a 15-minute timeout. It uses the `github-pages` environment, `pages: write`, and `id-token: write` to deploy the tested Pages artifact. Concurrent Pages deployments are serialized.

The subsequent public-verification stage runs Chromium and Firefox in parallel (`verify-public`, 2 workers per browser job with cached browser binaries) and merges both results into `public-browser-report-<run ID>-<attempt>` in `verify-public-report`, each with a **180-minute (3-hour) timeout**. The same Chromium/Firefox desktop/small projects, assertions, and read-only token permissions are retained.

In the repository's **Settings → Pages**, set **Build and deployment → Source** to **GitHub Actions**. The pinned [`configure-pages` action](https://github.com/actions/configure-pages/blob/v5.0.0/action.yml) has `enablement: false`; the workflow does not use an administrator token or attempt to enable Pages through an alternate path. A repository that has not enabled Pages will fail at configuration, leaving the quality report available for review. Once Pages is configured, rerun the workflow on `main`.

The Pages artifact is created by [`upload-pages-artifact`](https://github.com/actions/upload-pages-artifact/blob/v4.0.0/action.yml) and published by [`deploy-pages`](https://github.com/actions/deploy-pages/blob/v4.0.5/action.yml). The job output exposes the resulting site URL. Dependency and font downloads happen during the build; the deployed application serves its scripts, WASM, styles, and fonts from the GitHub Pages site itself.

## PKCE coverage (2026-10-20 JST)

`src/lib/tools/pkce.test.ts` checks the RFC 7636 Appendix B vector, exact 43/128
character boundaries, full unreserved alphabet, state omission/limits, malformed
settings, cryptographic failures, aborts and the five-second watchdog. The Vapor
view tests pin manual generation, immediate S256 checking, explicit per-field
copy, invalidation and late-result disposal on edits/clear/cancel/unmount.
`tests/e2e/pkce.spec.ts` covers five languages, light/dark, keyboard controls,
actual native digest values, privacy, reload/navigation and oversized pastes in
all Chromium/Firefox desktop/small projects. It audits the exact built asset graph
and fails on private-marker leakage, unexpected network calls or browser errors.

## Cache-Control coverage (2026-10-21 JST)

`src/lib/tools/cache-control.test.ts` checks response field grammar, quoted commas
and escapes, repeated directives/fields, exact decimal seconds, qualified fields,
unknown/prototype-like names, malformed input and every input/structure bound.
The Vapor view tests exercise immediate/deferred updates, the 800ms boundary,
manual apply, pending cancellation, rejected-paste recovery and inert text.
`tests/e2e/cache-control.spec.ts` runs all five languages, both themes and
Chromium/Firefox desktop/small. It verifies keyboard operation, JSON copy/download,
reload/navigation clearing and the exact-built-asset network/privacy audit. These
tests exercise the offline inspector, not browser HTTP-cache conformance.

## Git patch coverage (2026-10-24 JST)

The [Git patch specification](git-patch.md) defines the supported two-way format
and explicit failure of binary/combined/truncated input. Pure tests check hunk
counts, exact large line numbers, zero/omitted ranges, metadata, CRLF and bounds.
Real Vapor view tests cover selection, stale-result removal, delayed/manual/cancel
operation, disposal, rejected pastes, inert markup and memory-only data. The
four-project browser suite covers five languages, themes, keyboard controls,
explicit whole-report export and the exact-dist-asset network privacy audit.

## HTTP byte range coverage (2026-10-25 JST)

The [byte range specification](http-range.md) defines exact inclusive interval
resolution, suffix/zero semantics, strict grammar and bounds. Unit tests cover
large decimal precision, clamping, mixed satisfiability and union vs member sums.
Real Vapor tests cover dual-input invalidation, paste rejection, delayed/manual
apply, cancel and disposal. The four-project browser suite checks five locales,
themes, keyboard, narrow widths, explicit JSON exports, lifecycle clearing and
the exact-distribution-asset network/privacy audit with synthetic values.

## IDN / Punycode domain coverage (2026-10-26 JST)

`src/lib/tools/idn.test.ts` covers RFC/Unicode vectors, separator and width mapping,
emoji, normalized spelling, round trips, script advisory limitations, malformed
ACE, IP/URL rejection, byte/label/domain limits and input-free error messages.
`IdnTool.test.ts` exercises real Vapor updates, all-or-nothing invalidation,
rejected paste, deferred/manual/cancel/dispose behavior and memory-only rendering.
`tests/e2e/idn.spec.ts` runs the production route in all four browser projects:
five locales, themes, keyboard, responsive screenshots, exact JSON export,
malformed inputs, bounds, delayed/manual/cancel and navigation/reload clearing.
Its exact-dist-asset audit checks external requests, query/body/header leakage,
WebSockets and browser errors. Synthetic domains are rendered only as text.
This verifies the offline inspector, not domain safety or a DNS service.

## iCalendar coverage (2026-11-25 JST)

`src/lib/tools/icalendar.test.ts` covers CRLF folding, quoted parameters, the
four date kinds, recurrence definitions and overrides, calendar-local zone
references, malformed structures and resource bounds. `tests/e2e/icalendar.spec.ts`
runs all four browser projects and checks five locales, both themes, keyboard
operation, local ICS import, explicit JSON download, deferred manual apply and
countdown cancellation, active worker termination, input clearing, and the
built-asset network audit. The published smoke test exercises the tool against the verified Pages asset
manifest. All fixtures are synthetic.
