import { describe, expect, it } from "vite-plus/test";
import { isInstantJsonPatch, JSON_PATCH_LIMITS, previewJsonPatch } from "./json-patch";
import { JSON_PATCH_EXAMPLE_RESULT, JSON_PATCH_SAMPLE, JSON_PATCH_TARGET_SAMPLE } from "./json-patch-sample";

function apply(target: unknown, operations: unknown) {
  return previewJsonPatch(JSON.stringify(target), JSON.stringify(operations));
}

describe("RFC 6902 JSON Patch Apply Preview", () => {
  it("resolves move destinations after removal, tests the resulting state and copies by value", () => {
    const report = previewJsonPatch(JSON_PATCH_TARGET_SAMPLE, JSON_PATCH_SAMPLE);
    expect(report).toMatchObject({ status: "success", json: JSON_PATCH_EXAMPLE_RESULT, applied: 4, total: 4 });
    expect(report).toHaveProperty("rows", [
      { index: 1, op: "move", path: "/items/2" },
      { index: 2, op: "test", path: "/items/0" },
      { index: 3, op: "copy", path: "/meta/snapshot" },
      { index: 4, op: "replace", path: "/meta/x~1y/n" },
    ]);
    expect(previewJsonPatch(JSON_PATCH_TARGET_SAMPLE.replace('"a","b"', '"b","a"'), JSON_PATCH_SAMPLE)).toEqual({
      status: "operation-error", applied: 1, total: 4,
      rows: [{ index: 1, op: "move", path: "/items/2" }],
      failure: { index: 2, op: "test", path: "/items/0", code: "JSON_PATCH_TEST" },
    });
  });

  it("uses decoded own keys and distinguishes the root from the empty property name", () => {
    const target = '{"":0,"~1":1,"/":2,"01":3,"-":4,"__proto__":{"constructor":1}}';
    const patch = [
      { op: "test", path: "/~01", value: 1 },
      { op: "test", path: "/~1", value: 2 },
      { op: "test", path: "/01", value: 3 },
      { op: "test", path: "/-", value: 4 },
      { op: "add", path: "/", value: "empty" },
      { op: "replace", path: "/__proto__/constructor", value: null },
      { op: "add", path: "/toString", value: false, extra: true },
    ];
    expect(previewJsonPatch(target, JSON.stringify(patch))).toMatchObject({
      status: "success", json: '{"":"empty","~1":1,"/":2,"01":3,"-":4,"__proto__":{"constructor":null},"toString":false}',
    });
    expect(apply({}, [{ op: "test", path: "/constructor", value: null }])).toMatchObject({
      failure: { code: "JSON_PATCH_MISSING" },
    });
    expect(apply({}, [{ op: "test", path: "/__proto__/constructor", value: null }])).toMatchObject({
      failure: { code: "JSON_PATCH_PARENT" },
    });
  });

  it("allows valid root values and rejects removal of the complete document explicitly", () => {
    expect(apply({}, [{ op: "replace", path: "", value: null }])).toMatchObject({ json: "null" });
    expect(apply([true], [{ op: "move", from: "/0", path: "" }])).toMatchObject({ json: "true" });
    expect(apply([true], [{ op: "move", from: "", path: "" }])).toMatchObject({ json: "[true]" });
    expect(apply({}, [{ op: "remove", path: "" }])).toMatchObject({ failure: { code: "JSON_PATCH_REMOVE_ROOT" } });
  });

  it("allows array insertion at its length or dash, including move and copy", () => {
    expect(apply([1], [
      { op: "add", path: "/1", value: [2, 3] },
      { op: "copy", from: "/0", path: "/-" },
      { op: "move", from: "/1", path: "/-" },
      { op: "replace", path: "/1", value: 4 },
      { op: "remove", path: "/0" },
    ])).toMatchObject({ json: "[4,[2,3]]" });
  });

  it.each(["/-", "/01", "/+1", "/-0", "/1e0", "/1 ", "/2", "/9007199254740992", "/length", "/\n"])(
    "rejects %s as an array position for removal", path => {
      expect(apply([0, 1], [{ op: "remove", path }])).toMatchObject({ failure: { code: "JSON_PATCH_ARRAY_INDEX" } });
    },
  );

  it.each([
    [{ op: "move", from: "/a~1b", path: "/a~1b/child" }, "JSON_PATCH_MOVE_CHILD"],
    [{ op: "move", from: "/missing", path: "/missing" }, "JSON_PATCH_MISSING"],
    [{ op: "move", from: "/a~1b", path: "/absent/child" }, "JSON_PATCH_PARENT"],
    [{ op: "add", path: "#/a", value: 0 }, "JSON_PATCH_POINTER"],
    [{ op: "add", path: "/foo~", value: 0 }, "JSON_PATCH_POINTER"],
    [{ op: "add", path: "/foo~2", value: 0 }, "JSON_PATCH_POINTER"],
    [{ op: "add", path: "/a~1b/missing/child", value: 0 }, "JSON_PATCH_PARENT"],
    [{ op: "copy", from: "/list/-", path: "/out" }, "JSON_PATCH_ARRAY_INDEX"],
    [{ op: "replace", path: "/list/1", value: 0 }, "JSON_PATCH_ARRAY_INDEX"],
    [{ op: "add", path: "/list/2", value: 0 }, "JSON_PATCH_ARRAY_INDEX"],
    [{ op: "replace", path: "/missing", value: 0 }, "JSON_PATCH_MISSING"],
    [{ op: "test", path: "/list" }, "JSON_PATCH_VALUE"],
    [{ op: "copy", path: "/out" }, "JSON_PATCH_FROM"],
    [{ op: "merge", path: "" }, "JSON_PATCH_UNKNOWN"],
    [{ path: "" }, "JSON_PATCH_OPERATION"],
    [null, "JSON_PATCH_OPERATION"],
  ])("reports the first failure's metadata for %j", (operation, code) => {
    const report = apply({ "a/b": {}, list: [1] }, [
      { op: "add", path: "/added", value: null }, operation,
      { op: "replace", path: "", value: "later" },
    ]);
    expect(report).toMatchObject({
      status: "operation-error", applied: 1,
      failure: { index: 2, op: operation && "op" in operation ? operation.op : null, path: operation?.path ?? null, code },
    });
    expect(report).not.toHaveProperty("json");
  });

  it("compares object keys independently of order, with array order and value types significant", () => {
    expect(previewJsonPatch('{"a":[1,-0],"b":null}', '[{"op":"test","path":"","value":{"b":null,"a":[1e0,0]}}]'))
      .toMatchObject({ status: "success" });
    for (const value of [[0, 1], ["1", 0], [1, null]]) {
      expect(apply([1, 0], [{ op: "test", path: "", value }])).toMatchObject({ failure: { code: "JSON_PATCH_TEST" } });
    }
    expect(apply([], [{ op: "test", path: "", value: {} }])).toMatchObject({ failure: { code: "JSON_PATCH_TEST" } });
  });

  it("preflights compact output bytes, including escaped properties and multibyte text", () => {
    const { outputBytes } = JSON_PATCH_LIMITS;
    // Array syntax accounts for three bytes per element (two quotes
    // and a separator) plus one overall. The final element pads to the cap.
    const value = "🌳".repeat(2047);
    const base = [value];
    const copies = Array.from({ length: 15 }, () => ({ op: "copy", from: "/0", path: "/-" }));
    const exact = outputBytes - new TextEncoder().encode(JSON.stringify(Array(16).fill(value))).length - 3;
    const add = { op: "add", path: "/-", value: "x".repeat(exact) };
    const report = apply(base, [...copies, add]);
    expect(report.status).toBe("success");
    if (report.status === "success") expect(new TextEncoder().encode(report.json)).toHaveLength(outputBytes);
    expect(apply(base, [...copies, { ...add, value: add.value + "x" }, { op: "remove", path: "/16" }]))
      .toMatchObject({ failure: { index: 16, code: "JSON_PATCH_OUTPUT" } });
    expect(apply({ s: value }, [{ op: "copy", from: "", path: '/a"🌳' }, { op: "remove", path: "/s" }]))
      .toMatchObject({ json: JSON.stringify({ 'a"🌳': { s: value } }) });
  });

  it("preflights copied nodes and depth at the operation where the limit would be exceeded", () => {
    const baseline = [Array(1998).fill(0)];
    const copy = { op: "copy", from: "/0", path: "/-" };
    expect(apply(baseline, [copy])).toMatchObject({ status: "success" });
    expect(apply(baseline, [copy, copy, { op: "remove", path: "/2" }]))
      .toMatchObject({ failure: { index: 2, code: "JSON_PATCH_NODES" } });

    const nested = JSON.parse("[".repeat(31) + "0" + "]".repeat(31));
    expect(apply({ source: nested }, [{ op: "copy", from: "/source", path: "/dest" }])).toMatchObject({ status: "success" });
    expect(apply({ source: nested, dest: {} }, [{ op: "copy", from: "/source", path: "/dest/child" }]))
      .toMatchObject({ failure: { code: "JSON_PATCH_DEPTH" } });
  });

  it("reports precise input limits, invalid shapes and shared strict parser errors", () => {
    const exact = '"' + "あ".repeat(5460) + '"  ';
    expect(previewJsonPatch(exact, "[]")).toMatchObject({ status: "success" });
    expect(previewJsonPatch(exact + " ", "[]")).toEqual({ status: "input-error", field: "target", code: "INPUT_TOO_LARGE" });
    expect(previewJsonPatch("{}", "[]".padEnd(JSON_PATCH_LIMITS.inputBytes + 1))).toEqual({
      status: "input-error", field: "patch", code: "INPUT_TOO_LARGE",
    });
    for (const [input, code] of [
      ['{"a":1,"\\u0061":2}', "JSON_DUPLICATE_KEY"],
      ["9007199254740993", "JSON_NUMBER_PRECISION"],
      ["0.10000000000000001", "JSON_NUMBER_PRECISION"],
      ["[".repeat(33) + "0" + "]".repeat(33), "JSON_PATCH_DEPTH"],
      [JSON.stringify(Array(2000).fill(0)), "JSON_PATCH_NODES"],
    ] as const) {
      expect(previewJsonPatch(input, "[]")).toEqual({ status: "input-error", field: "target", code });
      expect(previewJsonPatch("{}", input)).toEqual({ status: "input-error", field: "patch", code });
    }
    expect(apply({}, {})).toMatchObject({ status: "input-error", field: "patch", code: "JSON_PATCH_ARRAY" });
  });

  it("defers compact patches with many operations or nested closing braces", () => {
    const target = JSON_PATCH_TARGET_SAMPLE;
    const operation = { op: "copy", from: "", path: "/more" };
    const patch = JSON.stringify(Array(6).fill(operation));
    expect(isInstantJsonPatch({ target, patch })).toBe(true);
    expect(isInstantJsonPatch({ target, patch: JSON.stringify(Array(7).fill(operation)) })).toBe(false);
    expect(isInstantJsonPatch({ target, patch: JSON.stringify([{ op: "test", path: "", value: "}".repeat(6) }]) }))
      .toBe(false);
    expect(isInstantJsonPatch({ target, patch: JSON_PATCH_SAMPLE })).toBe(true);
  });

  it("caps the trace without implying incomplete processing and still reports a later failure", () => {
    const operations = Array.from({ length: 128 }, () => ({ op: "test", path: "", value: true }));
    const complete = apply(true, operations);
    expect(complete).toMatchObject({ status: "success", applied: 128, total: 128, json: "true" });
    expect(complete).toHaveProperty("rows", operations.slice(0, 32).map(({ op, path }, index) => ({ index: index + 1, op, path })));
    expect(apply(true, [...operations, operations[0]])).toMatchObject({ code: "JSON_PATCH_OP_LIMIT" });
    operations[127]!.value = false;
    expect(apply(true, operations)).toMatchObject({ applied: 127, failure: { index: 128, code: "JSON_PATCH_TEST" } });
  });
});
