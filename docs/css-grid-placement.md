# CSS Grid placement visualizer

Enter the number of explicit rows and columns, then enter the numeric
`grid-row` and `grid-column` shorthands for one in-flow item. The shaded
area shows the item, and the dashed outline shows the explicit grid.
The axis summaries give the resolved lines, span and implicit track counts.

Use one nonzero line number, two nonzero line numbers separated by `/`, or
one line and one positive integer span separated by `/`. The span may
appear on either side of the slash and accepts `span 2` or `2 span`.
Positive lines count from the start of the explicit grid. Negative lines
count from its end. A bare line extends one track toward the end. Reversed
lines swap, and coincident lines extend one track toward the end. These are
the numeric cases of [CSS Grid Level 2 line placement](https://www.w3.org/TR/css-grid-2/#line-placement).

For example, enter `3` explicit rows and columns, `-6 / span 3` for
`grid-row`, and `2 / 6` for `grid-column`. The item spans three rows and
four columns, adding two rows before the explicit grid and two columns
after it.

The tool uses exact integers, 1–12 explicit tracks and up to 24 total
tracks per axis. Each input field accepts up to 48 characters. The diagram
uses equal track sizes and horizontal left-to-right writing, and covers
one item with a definite line on each axis. It excludes named lines, CSS
track sizing, automatic placement and interactions with other items.
Input stays in memory in the open tool. The browser renders only numeric
geometry from the parsed values.
