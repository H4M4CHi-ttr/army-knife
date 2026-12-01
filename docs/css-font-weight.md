# CSS font-weight matching

Find which available weight and faces survive the weight selection step in
[CSS Fonts 4 §5.2](https://www.w3.org/TR/2026/WD-css-fonts-4-20261112/#font-matching-algorithm).
Use the faces of one font family that already match the requested width and
style. Enter the computed weight and the available face weights.

- Enter one decimal from 1 to 1000 or the case-insensitive alias `normal`
  (400) or `bold` (700). Use ASCII digits and an optional decimal point
  followed by one to three digits. Values are compared exactly without
  rounding. For a relative keyword such as `bolder`, enter its computed
  numeric value. The requested value can be up to 32 UTF-8 bytes.
- Enter one face per line. Give each face one weight or the two endpoints
  of an inclusive interval separated by spaces or tabs. Either endpoint
  can be an alias. Descending endpoints are swapped as specified for
  [the font-weight descriptor](https://www.w3.org/TR/2026/WD-css-fonts-4-20261112/#font-prop-desc).
  CSS declarations, math functions, scientific notation and `auto` are
  outside this input format.
- Use LF or CRLF line endings. The face list allows 64 physical lines
  and 2,048 UTF-8 bytes before paste normalization. Blank lines count
  toward the line limit and preserve line numbers, and a final line
  terminator does not add a line. Invalid input clears the current match.

An exact weight match wins. For requests from 400 through 500, the search
first moves up to 500, then below the request, then above 500. Below 400 it
searches lighter weights first, then heavier weights. Above 500 it searches
heavier weights first, then lighter weights. The result lists every line
including the winning weight, including overlapping and duplicate faces.

For example, a request of `450` with faces `449`, `475.25 500` and `501`
matches `475.25` on line 2. The search reaches that interval before looking
below 450, even though 449 is numerically closer.

Font loading, glyph coverage, synthesis and other matching steps can change
what the browser renders. Input and results stay in browser memory and
clear on navigation away or reload.
