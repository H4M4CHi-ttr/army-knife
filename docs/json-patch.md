# JSON Patch Apply Preview

Paste a baseline JSON document and an [RFC 6902 JSON Patch](https://www.rfc-editor.org/rfc/rfc6902.html) array. Choose **Sample** to see a move, test, copy and replacement in order. The trace shows successful operations and identifies the first failed operation by its one-based index, operation, path and reason. The final JSON can be copied or downloaded once all operations succeed. Editing either input clears the previous output, including while a new operation is waiting or running.

## Example

Baseline:

```json
{"items":["a","b","c"],"meta":{"x/y":{"n":1}}}
```

Patch:

```json
[
  {"op":"move","from":"/items/0","path":"/items/2"},
  {"op":"test","path":"/items/0","value":"b"},
  {"op":"copy","from":"/meta/x~1y","path":"/meta/snapshot"},
  {"op":"replace","path":"/meta/x~1y/n","value":2}
]
```

The result is `{"items":["b","c","a"],"meta":{"x/y":{"n":2},"snapshot":{"n":1}}}`. If the baseline starts with `["b","a","c"]`, the test fails at step 2 and the partially changed document is unavailable for export.

[Successful preview on desktop](screenshots/json-patch-en-light-success.png) · [First failure on a narrow viewport](screenshots/json-patch-ja-dark-failure.png)

## Semantics and limits

- Supports `add`, `remove`, `replace`, `move`, `copy` and `test`. Extra members have no effect after parsing. An empty patch succeeds with the original document.
- Paths and `from` use the [RFC 6901 JSON Pointer string representation](https://www.rfc-editor.org/rfc/rfc6901.html). The empty string targets the root and `/` targets a key with an empty name. Array indexes use canonical decimal notation. For an existing array, its length and `-` are valid insertion destinations, including for move and copy. Property names such as `01`, `-`, `__proto__` and `constructor` are ordinary own keys in JSON objects.
- Move resolves the destination after removing the source. Moving a value into its own descendant fails. A move to the same pointer succeeds when the source exists. Copy by value creates an independent subtree. Test compares object members regardless of insertion order and arrays in order, using the shared parser’s numeric representation.
- The shared strict parser rejects duplicate keys and numbers outside its precision policy, including in extra operation members. A direct root removal is rejected because it would leave no JSON document. Replacing the root with `null` produces an exportable JSON value.
- Each input accepts up to 16 KiB of UTF-8 and 2,000 values. A patch can contain 128 operations. The root has depth zero. Maximum depth is 32. Every intermediate document and the final result must fit 4,000 values and 128 KiB of compact UTF-8 JSON. Copy checks projected growth before cloning. The trace shows the first 32 successful operations and always shows the first failure, even beyond row 32. Trace display limits do not limit the export.
- Input applies immediately when the combined length is at most 2,048 UTF-16 code units and the patch contains at most six closing braces. Counting braces also catches patches that can grow a result quickly despite their short input. Braces in nested values and strings can conservatively send work to the Worker. Other inputs use the shared 800 ms countdown or manual apply and run in a cancellable same-origin Worker. Input and output stay in tab memory. No HTTP PATCH is sent, and the tool does not generate patches.

Related use case [#34](https://github.com/H4M4CHi-ttr/army-knife/issues/34).
