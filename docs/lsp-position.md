# LSP position converter

Use this tool when a diagnostic points at the wrong token after non-ASCII
text. Paste the document that the editor sent to the language server, or
open a local UTF-8 file. Choose the position encoding negotiated by the
client and server, then enter the diagnostic's zero-based `line` and
`character`. UTF-16 is the default. The tool never connects to a server.

## Try the sample

```text
start
A😀界z
```

At line 1, character 3 in UTF-16, the cursor is just before 界 (U+754C).
The same position on that line is 5 in UTF-8 and 2 in UTF-32. With the
sample's LF, the document offsets are 11 bytes in UTF-8 and 9 code units
in UTF-16. Changing the character to 2 in UTF-16 lands inside the emoji.
Change the encoding to UTF-32 to reach the original boundary again.

## Interpretation and limits

- [LSP 3.17 positions](https://github.com/microsoft/language-server-protocol/blob/gh-pages/_specifications/lsp/3.17/types/position.md)
  count bytes in UTF-8, code units in UTF-16 and code points in UTF-32.
  An offset past the end of a line maps to the line end with a notice.
  The tool rejects nonexistent lines and split code points because they
  have no unambiguous equivalent in all three encodings.
- [Line endings](https://github.com/microsoft/language-server-protocol/blob/gh-pages/_specifications/lsp/3.17/types/textDocuments.md)
  can be LF, CRLF or CR. Each starts a new line, including an empty final
  line. Document offsets include every unit of the original line ending.
  A leading BOM counts as U+FEFF when present. For matching offsets, use
  the same BOM and newline handling as the editor.
- Import a file to preserve original bytes. When the text contains CR,
  the shared input shows a read-only preview. Use **Replace text** to edit
  a new document. Empty files have a valid first position at (0, 0).
- Inputs are limited to 16 KiB of UTF-8. Coordinates accept 1–10 ASCII
  decimal digits in the [LSP uinteger range](https://github.com/microsoft/language-server-protocol/blob/gh-pages/_specifications/lsp/3.17/specification.md#uinteger)
  (0 through 2147483647). All counts use exact integers. The tool rejects
  malformed UTF-8 files and unpaired surrogates. Tabs, combining marks
  and emoji sequences count according to the encoding, irrespective of
  how many screen cells or glyphs the editor draws.
