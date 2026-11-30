# HTTP Vary comparison

Paste the stored response’s `Vary` field, the request headers that originally
selected the response, and the headers of a later request. The comparison uses
the cache selection condition described in [RFC 9111 §4.1](https://www.rfc-editor.org/rfc/rfc9111.html#section-4.1).
URI, method, freshness, cache directives and validation separately affect reuse.

## Input

- Enter a comma-separated `Vary` value or one or more `Vary:` lines. A blank field
  represents an absent `Vary`. Empty comma positions are ignored for matching
  and count toward the 64-position limit. Field names are case-insensitive and
  deduplicated in first-seen order. Any `*` member makes the condition fail.
- Paste one `Name: value` field line per line in each request box. A blank box
  represents a request with no headers. LF and CRLF are accepted, with an
  optional final empty line. Paste each request’s field section without its
  request line or body. A field value can contain tabs and characters in
  U+0020–U+007E or U+0080–U+00FF. Embedded blank lines and folding are rejected.
- The byte limits are 2 KiB for `Vary` and 8 KiB per request, measured as UTF-8
  before CRLF paste normalization. A request can contain up to 64 field lines.
  Invalid input or a rejected edit clears the current verdict.

## Comparison

- Absence on both sides matches. Presence on one side fails to match,
  including when the present field is empty.
- For `Accept-Encoding` and `Accept-Language`, combine repeated lines in order.
  Ignore surrounding list whitespace and empty comma positions. Normalize
  token or basic language-range case and equivalent quality weights, including
  the default weight of 1. Repeated members and invalid syntax are uncertain.
  Matching items with a changed order are also uncertain. When normalized
  lists differ, wildcards, zero weights, overlapping language ranges, and
  reserved or historical coding names can require further interpretation.
  Otherwise, differing lists express different preferences.
- A single line on each side matches when the values are identical after
  trimming surrounding spaces and tabs. Other differences and repeated
  lines require field-specific rules and are reported as uncertain.
- A definite difference takes priority over an uncertain field. When all
  nominated fields match, the `Vary` condition is satisfied.

The browser compares the recorded values in memory. The result displays field
names, line counts, and reasons. Navigation and reload clear the input.
