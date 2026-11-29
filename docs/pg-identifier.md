# PostgreSQL identifier preview

Check proposed table, index, column or constraint names before a migration.
The tool models the standard **63-byte** identifier limit on a PostgreSQL
server using UTF-8. Custom builds can change the byte limit. A different
server encoding can change the byte counts and clipping. [PostgreSQL 19 identifier rules](https://www.postgresql.org/docs/19/sql-syntax-lexical.html#SQL-SYNTAX-IDENTIFIERS).

## How to use

1. Paste one logical identifier per line.
2. Choose **Preserve case (literal names)** for names already decoded by
   the driver or source. Quotes, dots, spaces and backslashes are literal,
   including spaces at either end. Preserve mode keeps the original Unicode
   code points without normalization.
3. Choose **Fold unquoted ASCII to lowercase** for names with the shape
   `[A-Za-z_][A-Za-z0-9_$]*`. The tool changes A–Z to a–z before clipping.
   This mode checks only the ASCII shape. Check SQL keywords in the context
   of the statement and use preserve mode for decoded non-ASCII names.
4. Review the original byte counts, stored-name previews and potential
   same-name groups. A group includes every source line whose preview
   matches when at least two distinct original names produce that preview.
   Repeating an identical original name alone produces no group.

The **Sample** button shows two 65-byte names ending in different
three-byte characters after a shared 62-byte prefix. Both previews stop at
that prefix. In ASCII fold mode, the sample instead matches `Orders` and
`orders` and marks the two non-ASCII inputs as invalid.

## Boundaries and scope

- A preview keeps the longest UTF-8 prefix that fits in 63 bytes. A
  multibyte code point that spans the boundary is omitted in full, even if
  that leaves spare bytes. The scanner uses the server encoding when
  clipping. [Scanner truncation and ASCII folding](https://github.com/postgres/postgres/blob/REL_19_STABLE/src/backend/parser/scansup.c#L41-L98),
  [multibyte clipping](https://github.com/postgres/postgres/blob/REL_19_STABLE/src/backend/utils/mb/mbutils.c#L1121-L1161).
- The input limit is **8,192 UTF-8 bytes total**, including line endings,
  with up to **64 physical lines**. A final line separator adds no additional
  line. Only empty lines are ignored, and source line numbers stay the same.
  An oversized batch has no result. A name exceeding **512 bytes**, containing
  NUL or an unpaired surrogate, or failing the chosen ASCII rules is marked
  invalid and excluded from the comparison. The result states how many lines
  were excluded.
- LF and CRLF are accepted. Paste limits are checked before CRLF becomes
  editable LF. A paste containing a standalone CR is rejected. Rejected edits
  clear the old result while leaving the editor available for correction.
- The text is a list of names. Enter decoded values for SQL-quoted identifiers
  and split qualified names into the names you intend to compare. Identical
  previews can matter when names share a namespace. SQL syntax, existing
  objects, namespace membership and actual migration conflicts are outside
  this preview.
- The display puts quotes around names and escapes control and formatting
  characters for visibility. The comparison still uses the original characters.

Bounded calculation is immediate and runs in browser memory. The tool accepts
typed or pasted names and does not connect to a database. Navigating away or
reloading clears names and results. No new runtime dependencies or services
are used.
