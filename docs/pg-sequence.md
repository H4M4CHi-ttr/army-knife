# PostgreSQL sequence headroom

Use this tool to find sequences that may soon stop or wrap. Open **Show the
export query** and run the following read-only export in your PostgreSQL
client. Replace the schema filter as needed. Paste the CSV output or import it
as a file. Include the header and omit any client status lines.

```sql
COPY (
  SELECT schemaname, sequencename, min_value, max_value, increment_by, cycle, last_value
  FROM pg_catalog.pg_sequences
  WHERE schemaname = 'public'
  ORDER BY schemaname, sequencename
) TO STDOUT WITH (FORMAT csv, HEADER true, ENCODING 'UTF8');
```

The result puts sequences with the fewest remaining values first, followed
by sequences with unavailable state. An ascending sequence divides the
distance from `last_value` to `max_value` by the increment. A descending
sequence divides the distance from `min_value` to `last_value` by the
increment's magnitude. Both round down. A nonzero count also shows the
final allocatable value, which can fall short of the configured limit when
the increment skips over it. A cycling sequence resumes at the opposite
bound. See [CREATE SEQUENCE](https://www.postgresql.org/docs/current/sql-createsequence.html).

The count starts after the recorded `last_value`. Session caches can still
hold values that were already allocated, and other sessions can advance
the sequence after export. Use the count as headroom at the snapshot time.
The tool leaves a blank `last_value` unknown. PostgreSQL can return NULL
when a sequence is unused, permissions are insufficient, or an unlogged
sequence is viewed on a standby. See [pg_sequences](https://www.postgresql.org/docs/current/view-pg-sequences.html).

The CSV may contain up to 16 KiB of UTF-8 and 100 sequence records under the
exact header. It accepts quoted fields, comma and quote characters in names,
and CRLF or LF delimiters. When an input contains carriage returns, the
editor shows a read-only preview to preserve names and line endings. Use
**Replace text** to enter a new snapshot. Numeric input is signed 64-bit decimal. BigInt
arithmetic preserves counts above the JavaScript safe integer range.
Malformed or duplicate records invalidate the snapshot. The tool parses
CSV and performs arithmetic entirely in memory in the current tab.
