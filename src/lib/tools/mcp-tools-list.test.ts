import { describe, expect, it } from "vite-plus/test";
import { MCP_TOOLS_LIST_SAMPLES } from "./mcp-tools-list-sample";
import {
  compareMcpToolsLists,
  formatMcpName,
  inspectMcpToolsList,
  MCP_TOOLS_LIST_LIMITS,
} from "./mcp-tools-list";

function tool(name: string, required?: string[]) {
  return { name, inputSchema: { type: "object", required } };
}

function read(input: string) {
  const result = inspectMcpToolsList(input);
  if ("error" in result) throw new Error(result.error);
  return result.record;
}

describe("MCP tools/list records", () => {
  it("projects bare and wrapped results without retaining cursors, RPC IDs or unrelated fields", () => {
    const bare = '{"tools":[{"name":"list_moons","inputSchema":{"type":"object","allOf":[{"required":["hidden"]}],"$ref":"https://example.invalid/schema"},"icons":[{"src":"https://example.invalid/icon"}]}],"nextCursor":""}';
    const record = { tools: [{ name: "list_moons", required: null }], hasNextPage: true };
    expect(read(bare)).toEqual(record);
    // The numeric identifier does not enter the report or need IEEE 754 conversion.
    expect(read('{"jsonrpc":"2.0","id":900719925474099123,"result":' + bare + "}")).toEqual(record);
    expect(read('{"tools":[],"id":"capture-1"}')).toEqual({ tools: [], hasNextPage: false });
  });

  it("matches exact names and compares only explicit required sets, in source order", () => {
    const a = read(JSON.stringify({ tools: [
      tool("PLOT", ["a", "b", ""]), tool("plot"), tool("é"), tool("__proto__", ["x", "y"]), tool("count", []),
    ] }));
    const b = read(JSON.stringify({ tools: [
      tool("PLOT", ["c", "b"]), tool("e\u0301"), tool("__proto__", ["y", "x"]), tool("count"),
    ] }));
    expect(compareMcpToolsLists(a, b)).toEqual([
      { name: "PLOT", status: "matched", onlyA: ["a", ""], onlyB: ["c"] },
      { name: "plot", status: "notObservedB" },
      { name: "é", status: "notObservedB" },
      { name: "__proto__", status: "matched", onlyA: [], onlyB: [] },
      { name: "count", status: "matched", onlyA: [], onlyB: [] },
      { name: "e\u0301", status: "notObservedA" },
    ]);
    expect(a.tools.at(-1)?.required).toEqual([]);
    expect(b.tools.at(-1)?.required).toBeNull();
  });

  it("reproduces the bundled example projections", () => {
    const [a, b] = MCP_TOOLS_LIST_SAMPLES.map(read);
    expect(compareMcpToolsLists(a!, b!)).toEqual([
      { name: "find_planet", status: "matched", onlyA: [], onlyB: ["sector"] },
      { name: "list_moons", status: "notObservedB" },
      { name: "read_star_chart", status: "notObservedA" },
    ]);
  });

  it.each([
    ["[]", "shape"],
    ['{"tools":{} }', "shape"],
    ['{"jsonrpc":"1.0","id":1,"result":{"tools":[]}}', "shape"],
    ['{"jsonrpc":"2.0","id":null,"result":{"tools":[]}}', "shape"],
    ['{"jsonrpc":"2.0","result":{"tools":[]}}', "shape"],
    ['{"jsonrpc":"2.0","id":1,"tools":[],"result":{"tools":[]}}', "shape"],
    ['{"jsonrpc":"2.0","id":1,"nextCursor":"secret","result":{"tools":[]}}', "shape"],
    ['{"jsonrpc":"2.0","id":1,"result":{"tools":[]},"error":null}', "shape"],
    ['{"error":{"message":"error"}}', "shape"],
    ['{"tools":[],"method":"tools/list"}', "shape"],
    ['{"tools":[],"nextCursor":null}', "cursor"],
    ['{"tools":[],"to\\u006fls":[]}', "JSON_DUPLICATE_KEY"],
    ['{"tools":[}', "JSON_INVALID"],
  ])("rejects malformed or ambiguous input %s", (source, error) => {
    expect(inspectMcpToolsList(source)).toEqual({ error });
  });

  it.each([
    [null, "name"],
    [{ name: "" }, "name"],
    [{ name: "\ud800" }, "name"],
    [{ name: "x" }, "schema"],
    [{ name: "x", inputSchema: [] }, "schema"],
    [{ name: "x", inputSchema: { type: "array" } }, "schema"],
    [tool("x", ["repeat", "repeat"]), "required"],
    [{ name: "x", inputSchema: { type: "object", required: "x" } }, "required"],
    [{ name: "x", inputSchema: { type: "object", required: [42] } }, "required"],
    [tool("x", ["\udfff"]), "required"],
  ])("identifies the malformed projected field and original tool ordinal", (value, error) => {
    expect(inspectMcpToolsList(JSON.stringify({ tools: [tool("before"), value] }))).toEqual({ error, row: 2 });
  });

  it("rejects duplicate decoded tool names and keeps display escapes inert", () => {
    const duplicate = '{"tools":[{"name":"X","inputSchema":{"type":"object"}},{"name":"\\u0058","inputSchema":{"type":"object"}}]}';
    expect(inspectMcpToolsList(duplicate)).toEqual({ error: "duplicateName", row: 2 });
    expect(formatMcpName("\u202e\n")).toBe('"\\u202e\\n"');
    expect(formatMcpName("🪐")).toBe('"🪐"');
  });

  it("enforces byte, depth, node, tool, and required-entry caps without truncating", () => {
    const { inputBytes, depth, nodes, tools, required } = MCP_TOOLS_LIST_LIMITS;
    const text = '{"tools":[],"note":"€"}';
    const exact = text + " ".repeat(inputBytes - new TextEncoder().encode(text).byteLength);
    expect(inspectMcpToolsList(exact)).toHaveProperty("record");
    expect(inspectMcpToolsList(exact + " ")).toEqual({ error: "INPUT_TOO_LARGE" });
    expect(inspectMcpToolsList('{"tools":[],"extra":' + "[".repeat(depth) + "0" + "]".repeat(depth) + "}")).toEqual({ error: "JSON_LIMIT" });
    expect(inspectMcpToolsList('{"tools":[],"extra":[' + "0,".repeat(nodes - 1) + "0]}")).toEqual({ error: "JSON_LIMIT" });
    const names = Array.from({ length: tools }, (_, i) => tool(String(i)));
    expect(read(JSON.stringify({ tools: names })).tools).toHaveLength(tools);
    expect(inspectMcpToolsList(JSON.stringify({ tools: [...names, tool("extra")] }))).toEqual({ error: "toolLimit" });
    const argumentsList = Array.from({ length: required }, (_, i) => String(i));
    expect(read(JSON.stringify({ tools: [tool("x", argumentsList)] })).tools[0]?.required).toHaveLength(required);
    expect(inspectMcpToolsList(JSON.stringify({ tools: [tool("x", [...argumentsList, "extra"])] }))).toEqual({ error: "required", row: 1 });
  });
});
