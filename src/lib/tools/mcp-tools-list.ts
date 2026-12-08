import { ToolError } from "./errors";
import { parseJsonSafely, type JsonValue } from "./json";

export const MCP_TOOLS_LIST_LIMITS = {
  inputBytes: 16_384,
  depth: 32,
  nodes: 4_096,
  tools: 64,
  required: 64,
} as const;

export interface ObservedMcpTool {
  name: string;
  required: string[] | null;
}

export interface McpToolsListRecord {
  tools: ObservedMcpTool[];
  hasNextPage: boolean;
}

type RecordError =
  | "INPUT_TOO_LARGE"
  | "JSON_INVALID"
  | "JSON_DUPLICATE_KEY"
  | "JSON_LIMIT"
  | "shape"
  | "cursor"
  | "toolLimit";

type ToolFieldError = "name" | "duplicateName" | "schema" | "required";

export type McpToolsListInspection =
  | { record: McpToolsListRecord }
  | { error: RecordError }
  | { error: ToolFieldError; row: number };

type JsonObject = { [key: string]: JsonValue };

function isObject(value: JsonValue | undefined): value is JsonObject {
  return value != null && typeof value === "object" && !Array.isArray(value);
}

function readResult(value: JsonValue): JsonObject | undefined {
  if (!isObject(value) || Object.hasOwn(value, "error") ||
      Object.hasOwn(value, "method") || Object.hasOwn(value, "params")) return;

  if (Object.hasOwn(value, "result") || Object.hasOwn(value, "jsonrpc")) {
    if (value.jsonrpc === "2.0" &&
        (typeof value.id === "string" || typeof value.id === "number") &&
        !Object.hasOwn(value, "tools") && !Object.hasOwn(value, "nextCursor") &&
        isObject(value.result)) return value.result;
    return;
  }
  return value;
}

export function exceedsMcpToolsListBytes(text: string): boolean {
  const { inputBytes } = MCP_TOOLS_LIST_LIMITS;
  return text.length > inputBytes || new TextEncoder().encode(text).byteLength > inputBytes;
}

export function inspectMcpToolsList(text: string): McpToolsListInspection {
  let parsed: JsonValue;
  try {
    parsed = parseJsonSafely(text, MCP_TOOLS_LIST_LIMITS, {
      // The envelope only needs the ID's type. No numeric data is reported.
      number: (_token, path) => path.length === 1 && path[0] === "id" ? 0 : null,
    });
  } catch (error) {
    if (!(error instanceof ToolError)) throw error;
    switch (error.code) {
      case "INPUT_TOO_LARGE":
      case "JSON_DUPLICATE_KEY":
        return { error: error.code };
      case "JSON_DEPTH_LIMIT":
      case "JSON_NODE_LIMIT":
        return { error: "JSON_LIMIT" };
      default:
        return { error: "JSON_INVALID" };
    }
  }

  const result = readResult(parsed);
  if (!result || !Array.isArray(result.tools)) return { error: "shape" };
  if (result.tools.length > MCP_TOOLS_LIST_LIMITS.tools) return { error: "toolLimit" };
  const hasNextPage = Object.hasOwn(result, "nextCursor");
  if (hasNextPage && typeof result.nextCursor !== "string") return { error: "cursor" };

  const tools: ObservedMcpTool[] = [];
  const seen = new Set<string>();
  for (const value of result.tools) {
    const row = tools.length + 1;
    if (!isObject(value) || typeof value.name !== "string" || value.name.length === 0 ||
        /[\uD800-\uDFFF]/u.test(value.name)) return { error: "name", row };
    if (seen.has(value.name)) return { error: "duplicateName", row };
    seen.add(value.name);

    const schema = value.inputSchema;
    if (!isObject(schema) || schema.type !== "object") return { error: "schema", row };
    let required: string[] | null = null;
    if (Object.hasOwn(schema, "required")) {
      if (!Array.isArray(schema.required) || schema.required.length > MCP_TOOLS_LIST_LIMITS.required) {
        return { error: "required", row };
      }
      const argumentsSeen = new Set<string>();
      for (const argument of schema.required) {
        if (typeof argument !== "string" || /[\uD800-\uDFFF]/u.test(argument) || argumentsSeen.has(argument)) {
          return { error: "required", row };
        }
        argumentsSeen.add(argument);
      }
      required = [...argumentsSeen];
    }
    tools.push({ name: value.name, required });
  }

  return { record: { tools, hasNextPage } };
}

type ComparedMcpTool =
  | { name: string; status: "notObservedA" | "notObservedB" }
  | { name: string; status: "matched"; onlyA: string[]; onlyB: string[] };

export function compareMcpToolsLists(a: McpToolsListRecord, b: McpToolsListRecord): ComparedMcpTool[] {
  const remaining = new Map(b.tools.map(tool => [tool.name, tool]));
  const rows: ComparedMcpTool[] = [];
  for (const tool of a.tools) {
    const other = remaining.get(tool.name);
    if (!other) {
      rows.push({ name: tool.name, status: "notObservedB" });
      continue;
    }
    remaining.delete(tool.name);
    const namesA = new Set(tool.required);
    const namesB = new Set(other.required);
    rows.push({
      name: tool.name,
      status: "matched",
      onlyA: [...namesA].filter(name => !namesB.has(name)),
      onlyB: [...namesB].filter(name => !namesA.has(name)),
    });
  }
  for (const name of remaining.keys()) rows.push({ name, status: "notObservedA" });
  return rows;
}

/** Quote names so spaces and empty property names stay distinct, and bidi controls stay visible. */
export function formatMcpName(name: string): string {
  return JSON.stringify(name).replace(/[\u061c\u200e\u200f\u2028-\u202e\u2066-\u2069]/gu, character =>
    "\\u" + character.charCodeAt(0).toString(16).padStart(4, "0"),
  );
}

export const MCP_TOOLS_LIST_SAMPLES = [
  JSON.stringify({
    jsonrpc: "2.0",
    id: "example-list",
    result: {
      tools: [
        { name: "find_planet", inputSchema: { type: "object", required: ["query"] } },
        { name: "list_moons", inputSchema: { type: "object" } },
      ],
      nextCursor: "example-next-page",
    },
  }, null, 2),
  JSON.stringify({
    tools: [
      { name: "find_planet", inputSchema: { type: "object", required: ["query", "sector"] } },
      { name: "read_star_chart", inputSchema: { type: "object", required: [] } },
    ],
  }, null, 2),
] as const;
