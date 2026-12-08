# MCP tools/list inspector

Copy one saved `tools/list` result into Record A. For a comparison, copy a
second result into Record B. Either field accepts a bare result object with
a `tools` array or a JSON-RPC 2.0 success response with a string or numeric ID
and a result object. The built-in examples use fictional astronomy tools.
Load the samples to see `sector` declared only in B for `find_planet` and
`list_moons` observed only in A.

The inspector lists the names in each record and projects the explicit
top-level `inputSchema.required` array. The individual listings distinguish an
omitted array from an empty array. The comparison matches tool names exactly,
including case and Unicode encoding, and compares required names as sets, so
array order is immaterial. An omitted array contributes no explicit names.
Other JSON Schema keywords, nested rules, references, schema dialects and
compatibility are outside the comparison scope.

An absent tool name means the tool was unobserved in that record. A capture
can cover a subset of results, and paging or authorization can affect
which tools are observed. A string `nextCursor` is flagged by its presence,
even if empty. A record without a cursor does not establish coverage across
all pages or permissions. The report omits cursor contents and JSON-RPC IDs.

Limits apply separately to each record. A record can be up to 16 KiB in UTF-8,
with 64 tools, up to 64 distinct required names per tool, JSON nesting depth
32 and 4,096 JSON values. A malformed record, duplicate JSON key, duplicate
tool name, or invalid field used by the inspector suppresses the report for
that input. Each tool needs a nonempty name with valid Unicode and an
`inputSchema` object with `type` set to `object`. The inspector processes the
bounded input immediately in the browser. Records live in memory until
cleared or the tool is unloaded. Inspection does not connect to servers,
call tools, resolve references, fetch icons, store inputs, or transmit results.

[Model Context Protocol tools specification](https://modelcontextprotocol.io/specification/2025-11-25/server/tools)
