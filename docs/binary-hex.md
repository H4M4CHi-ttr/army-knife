# Hex dump / binary viewer

Open a local binary file, or paste complete hexadecimal byte pairs such as
`41 00 FF`. Byte pairs can touch or be separated by ASCII spaces, tabs, CR or
LF. Prefixes such as `0x`, colons, other whitespace and incomplete byte pairs
make the paste invalid. An empty field clears the input. A zero-byte file has
an explicit empty result.

The dump shows absolute, zero-based offsets, up to 16 bytes per row, and an
ASCII column where bytes outside 0x20–0x7E are dots. Each page starts at the
exact requested offset and contains up to 512 bytes. Enter a nonnegative
decimal value or a `0x` hexadecimal value to jump, or step 512 bytes at a time
with the page controls. The end offset displayed for each page is exclusive.
Jump to the exact input length to see EOF. A larger offset is an error.

The UTF-8 preview decodes each page independently. Malformed sequences and
characters split by a page boundary display the Unicode replacement character
U+FFFD. The preview keeps a UTF-8 BOM and shows control, format (including
bidirectional controls) and line/paragraph separator characters as literal
escapes such as `\u{0000}`. Filename controls are escaped in the same way.
Use the hexadecimal column to recover the original bytes. Copy writes the
current page's offset/hex/ASCII text to the clipboard when requested.

## Byte-pattern search

Enter a hexadecimal pattern, a start offset and a length in bytes. The range
`[start, start + length)` must fit within the input. A match must be contained
entirely within that range. Matches can overlap. The count covers the complete
range and the preview shows up to the first 64 absolute offsets. Activate one
of those offsets to jump and move focus to the page heading.

| Item | Limit |
| --- | --- |
| Local file | 1 TiB |
| Pasted hex | 65,536 characters including separators |
| Viewing | 512 bytes per exact slice |
| Search range | 1 byte to 4 MiB per search |
| Search pattern | 1 to 256 bytes, at most 1,024 characters including separators |
| Decimal or hexadecimal field | 18 characters, must represent a safe integer |

Local files use binary `Blob.slice()` and `arrayBuffer()` reads. A page or
search reads only its bounded slice, so file size does not determine the
size of the read. Up to 4 KiB of search data is processed immediately.
Larger searches pass only their slice to a cancellable same-origin Worker
with a five-second watchdog, using the shared 800 ms automatic delay or
manual apply. Editing the pattern or range, replacing the input, or leaving
the tool discards pending work and its result.

The filename, input, and result stay in browser memory. The input is treated
as data, including bytes that decode to HTML. The tool adds no dependency,
network service, font, or license requirement.
