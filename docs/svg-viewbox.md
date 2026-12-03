# SVG viewBox fit preview

Enter the four `viewBox` numbers and the width and height of the viewport
in the same relative units you want to inspect. The viewport starts at (0, 0).
Select any of the nine SVG alignments and use `meet` to fit the whole
box or `slice` to fill the viewport. Select `none` to stretch each axis
independently. The outline marks the viewport, and the legend identifies
the visible box, blank margins and any part of the box outside the viewport.

The sample uses `viewBox="0 0 100 100"` in a 240 × 120 viewport.
With `xMidYMid meet`, the matrix is `matrix(1.2 0 0 1.2 60 0)`.
With `xMidYMid slice`, it is `matrix(2.4 0 0 2.4 0 -60)`.
In SVG matrix notation the first and fourth entries scale the X and Y axes,
and the last two translate them. See the
[SVG 2 viewport transform algorithm](https://www.w3.org/TR/SVG2/coords.html#ComputingAViewportsTransform)
and [MDN's preserveAspectRatio examples](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/preserveAspectRatio).

Each field accepts up to 24 characters including surrounding whitespace.
Use an ASCII decimal point and at most six fractional digits. Coordinates
range from −1,000,000 through 1,000,000. Dimensions range from 0.000001
through 1,000,000. The tool uses binary floating-point arithmetic. The shortest decimal
representation that preserves each computed coefficient is displayed.
Rounding error can be noticeable when a large offset and a small box are combined. Very thin regions
may be too small for the preview to display. The preview draws a synthetic
rectangle so its bounds match the viewBox. CSS sizing and overflow, and
other element transforms, can change how an actual document renders.
Inputs and results stay in the current tool session.
