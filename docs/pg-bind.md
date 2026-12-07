# PostgreSQL bind parameter check

Paste the SQL for one PostgreSQL statement and enter how many positional
arguments the application passes to its driver. Use 0 for a call without
arguments. A single array argument occupies one slot, including with casts
such as `$3::text[]`.

The result shows every reference in source order and groups occurrences by
position. A repeated reference can reuse the same argument. A position past
the supplied count is missing. Supplied positions without a reference are
unused. For example, the sample with four arguments shows two references to
`$3`, a missing `$5`, and unused positions `$2` and `$4`.

The lexical scan follows the relevant [PostgreSQL 19 lexical rules](https://www.postgresql.org/docs/19/sql-syntax-lexical.html)
with `standard_conforming_strings` enabled. It skips line comments, nested
block comments, quoted identifiers, regular and escape strings, and matching
tagged or untagged dollar quotes. It recognizes numeric `$n` references and
ignores client-side `:name` and `?` binding conventions. It scans the whole
input as one binding scope. SQL grammar, statement boundaries, type
inference, server acceptance and client rewriting are outside its scope.

Input is capped at 8,192 UTF-8 bytes, 128 argument positions and 256
references. Invalid positions, NUL, malformed Unicode, and an unclosed quote
or block comment suppress the entire report. The bounded scan runs immediately
in the browser with no Worker or added dependency. SQL and count are held
in memory and cleared when the tool unloads. The tool accepts no argument
values and performs no interpolation, execution, storage or transmission.
