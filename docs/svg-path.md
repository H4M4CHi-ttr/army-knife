# SVG path command viewer

Paste the value of one SVG `d` attribute. The viewer draws the outline, lists
each command with its arguments and absolute endpoint, and reports the
browser's geometry bounds as `x`, `y`, `width`, and `height` in SVG user units.
Each implicit argument group gets its own row. After `M` or `m`, additional
coordinate pairs appear as `L` or `l`. Close-path endpoints return to the
beginning of the current subpath. The input accepts absolute and relative
forms of every command in the [SVG 2 path grammar](https://www.w3.org/TR/SVG2/paths.html),
including adjacent signed and fractional coordinates, exponents, and compact
arc flags.

The preview uses the browser's SVG path implementation. Negative radii are
made positive, a zero radius produces a straight segment, and the browser
handles drawing and radius correction for arcs. The preview shows the outline
with a fixed display stroke. Geometry bounds exclude that stroke and any
original SVG styling, transforms, markers, or fill. A horizontal or vertical
line can have zero height or width. Move-only and entirely zero-length paths
still show the commands and endpoints. The geometry and preview are omitted
when there is no measurable outline.

Input is limited to 8,192 UTF-16 code units and 256 command groups. Input
numbers and resolved coordinates are bounded by ±1,000,000. Nonzero input
numbers must have magnitude at least 0.000001. Errors include a 1-based
UTF-16 position where applicable and suppress the whole result. The parser
iterates over bounded input with no recursion or deferred job. Oversized
edits are rejected, and the next edit, sample, or clear action resets the
error. Endpoint arithmetic uses binary floating point. Reported values are
rounded to nine significant digits. Browser precision and arc approximation
can affect bounds and the rendering of very small features.

Only the validated commands and normalized numbers enter a local SVG path
element. The tool accepts path data alone and rejects SVG markup. Input,
preview, and results live in tab memory and clear on navigation, locale
change, or reload. There are no requests containing this data and no added
runtime dependencies or license requirements.
