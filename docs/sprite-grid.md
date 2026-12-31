# Sprite sheet frame locator

For a regular grid of unrotated, untrimmed frames, this tool returns the number of complete columns and rows and the source rectangle for one zero-based frame. Frame order is left to right, then top to bottom; pixel coordinates are measured from the sheet’s top-left corner. A source rectangle is x, y, width, height; the right and bottom edges are excluded. No image is opened, uploaded or saved.

The four outside margins have the same width. A gap is required only *between* neighboring frames; unused pixels at the right or bottom do not form another frame. This is a geometry calculator, not a TMX file importer; see the [Tiled tileset definitions](https://docs.mapeditor.org/en/stable/reference/tmx-map-format/#tileset) for common margin and spacing terminology. Variable or rotated rectangles, texture extrusion and padding inside sprites are out of scope.

For a 71 × 39 sheet, 16 × 16 frame, margin 2 and gap 1, four columns and two rows fit. Frame 5 is the second frame on the second row: (19, 19, 16, 16). Index 8 has no rectangle. With a 70-pixel sheet width, the last column no longer fits. A valid sheet may contain zero complete frames.

Dimensions 1–65535 px; margin and gap 0–65535 px; index 0–4294967295. Plain decimal ASCII digits only, up to five per dimension, margin or gap and ten for the index. All outputs are exact within these bounds. The preview locates the selected frame; it does not display image content or allocate a cell per possible frame.
