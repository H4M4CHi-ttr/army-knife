import { assertInputSize, ToolError } from "./errors";
import { decodeJsonPointer, parseJsonSafely, type JsonValue } from "./json";

export const JSON_PATCH_LIMITS = {
  inputBytes: 16 * 1024,
  inputNodes: 2000,
  operations: 128,
  depth: 32,
  resultNodes: 4000,
  outputBytes: 128 * 1024,
  traceRows: 32,
  deferredCharacters: 2048,
  instantClosingBraces: 6,
} as const;

export interface JsonPatchInput {
  target: string;
  patch: string;
}

interface TraceRow {
  index: number;
  op: string | null;
  path: string | null;
}

interface Trace {
  rows: TraceRow[];
  applied: number;
  total: number;
}

export type JsonPatchPreview =
  | (Trace & { status: "success"; json: string })
  | (Trace & { status: "operation-error"; failure: TraceRow & { code: string } })
  | { status: "input-error"; field: keyof JsonPatchInput; code: string };

type JsonObject = Record<string, JsonValue>;
type Location =
  | { kind: "root"; existing: JsonValue }
  | { kind: "array"; parent: JsonValue[]; index: number; existing?: JsonValue }
  | { kind: "object"; parent: JsonObject; key: string; existing?: JsonValue };

interface Size {
  nodes: number;
  depth: number;
  bytes: number;
}

const encoder = new TextEncoder();
const limits = JSON_PATCH_LIMITS;

/** Every operation object contributes a closing brace; overcounts are safe. */
export function isInstantJsonPatch(input: JsonPatchInput): boolean {
  if (input.target.length + input.patch.length > limits.deferredCharacters) return false;
  let braces = 0;
  for (const character of input.patch) {
    if (character === "}" && ++braces > limits.instantClosingBraces) return false;
  }
  return true;
}

function isObject(value: JsonValue | undefined): value is JsonObject {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function own(object: JsonObject, key: string): JsonValue | undefined {
  return Object.hasOwn(object, key) ? object[key] : undefined;
}

function quotedBytes(value: string | number | boolean | null): number {
  return encoder.encode(JSON.stringify(value)).byteLength;
}

/** Exact compact JSON size, including UTF-8 keys, escaping and delimiters. */
function measure(value: JsonValue): Size {
  if (value === null || typeof value !== "object") {
    return { nodes: 1, depth: 0, bytes: quotedBytes(value) };
  }
  const size: Size = { nodes: 1, depth: 0, bytes: 2 };
  const array = Array.isArray(value);
  const keys = Object.keys(value);
  size.bytes += Math.max(0, keys.length - 1);
  for (const key of keys) {
    const child = array ? value[Number(key)]! : value[key]!;
    const measured = measure(child);
    size.nodes += measured.nodes;
    size.depth = Math.max(size.depth, measured.depth + 1);
    size.bytes += measured.bytes + (array ? 0 : quotedBytes(key) + 1);
  }
  return size;
}

function cloneValue(value: JsonValue): JsonValue {
  if (Array.isArray(value)) return value.map(cloneValue);
  if (!isObject(value)) return value;
  const clone: JsonObject = Object.create(null);
  for (const key of Object.keys(value)) clone[key] = cloneValue(value[key]!);
  return clone;
}

function equal(left: JsonValue, right: JsonValue): boolean {
  if (left === right) return true;
  if (Array.isArray(left)) {
    return Array.isArray(right) && left.length === right.length &&
      left.every((value, index) => equal(value, right[index]!));
  }
  if (!isObject(left) || !isObject(right)) return false;
  const keys = Object.keys(left);
  return keys.length === Object.keys(right).length &&
    keys.every(key => Object.hasOwn(right, key) && equal(left[key]!, right[key]!));
}

function pointer(value: JsonValue | undefined): string[] {
  const decoded = typeof value === "string" ? decodeJsonPointer(value) : null;
  if (decoded === null) throw new ToolError("JSON_PATCH_POINTER");
  return decoded;
}

function locateChild(parent: JsonValue, token: string, inserting: boolean): Location {
  if (Array.isArray(parent)) {
    const index = inserting && token === "-" ? parent.length : Number(token);
    if ((!inserting || token !== "-") &&
      (!Number.isSafeInteger(index) || index < 0 || String(index) !== token)) {
      throw new ToolError("JSON_PATCH_ARRAY_INDEX");
    }
    if (index > parent.length || (!inserting && index === parent.length)) {
      throw new ToolError("JSON_PATCH_ARRAY_INDEX");
    }
    const existing = Object.hasOwn(parent, index) ? parent[index] : undefined;
    return { kind: "array", parent, index, existing };
  }
  if (isObject(parent)) return { kind: "object", parent, key: token, existing: own(parent, token) };
  throw new ToolError("JSON_PATCH_PARENT");
}

function locate(document: JsonValue, path: string[], inserting = false): Location {
  let location: Location = { kind: "root", existing: document };
  for (const [index, token] of path.entries()) {
    if (location.existing === undefined) throw new ToolError("JSON_PATCH_PARENT");
    location = locateChild(location.existing, token, inserting && index === path.length - 1);
  }
  return location;
}

function requireExisting(location: Location): JsonValue {
  if (location.existing === undefined) throw new ToolError("JSON_PATCH_MISSING");
  return location.existing;
}

/** Preflight all additions, including copies, before allocating a cloned subtree. */
function applyOperations(document: JsonValue, initial: Size, operations: JsonValue[]): JsonPatchPreview {
  let nodes = initial.nodes;
  let bytes = initial.bytes;
  const rows: TraceRow[] = [];

  function remove(location: Location): void {
    if (location.kind === "root") throw new ToolError("JSON_PATCH_REMOVE_ROOT");
    const removed = measure(requireExisting(location));
    nodes -= removed.nodes;
    bytes -= removed.bytes;
    if (location.kind === "array") {
      if (location.parent.length > 1) bytes--;
      location.parent.splice(location.index, 1);
    } else {
      if (Object.keys(location.parent).length > 1) bytes--;
      bytes -= quotedBytes(location.key) + 1;
      delete location.parent[location.key];
    }
  }

  function write(path: string[], value: JsonValue, inserting: boolean, copy = false): void {
    const location = locate(document, path, inserting);
    if (!inserting) requireExisting(location);
    const added = measure(value);
    const existing = location.kind === "array" && inserting ? undefined : location.existing;
    const replaced = existing === undefined ? undefined : measure(existing);
    let extraBytes = 0;
    if (replaced === undefined) {
      if (location.kind === "array" && location.parent.length > 0) extraBytes++;
      if (location.kind === "object") {
        extraBytes += quotedBytes(location.key) + 1;
        if (Object.keys(location.parent).length > 0) extraBytes++;
      }
    }
    const nextNodes = nodes + added.nodes - (replaced?.nodes ?? 0);
    const nextBytes = bytes + added.bytes - (replaced?.bytes ?? 0) + extraBytes;
    if (path.length + added.depth > limits.depth) throw new ToolError("JSON_PATCH_DEPTH");
    if (nextNodes > limits.resultNodes) throw new ToolError("JSON_PATCH_NODES");
    if (nextBytes > limits.outputBytes) throw new ToolError("JSON_PATCH_OUTPUT");

    const next = copy ? cloneValue(value) : value;
    if (location.kind === "root") {
      document = next;
    } else if (location.kind === "object") {
      location.parent[location.key] = next;
    } else if (inserting) {
      location.parent.splice(location.index, 0, next);
    } else {
      location.parent[location.index] = next;
    }
    nodes = nextNodes;
    bytes = nextBytes;
  }

  for (const [index, operation] of operations.entries()) {
    const op = isObject(operation) ? own(operation, "op") : undefined;
    const pathText = isObject(operation) ? own(operation, "path") : undefined;
    const row: TraceRow = {
      index: index + 1,
      op: typeof op === "string" ? op : null,
      path: typeof pathText === "string" ? pathText : null,
    };
    try {
      if (!isObject(operation) || typeof op !== "string") throw new ToolError("JSON_PATCH_OPERATION");
      const path = pointer(pathText);
      switch (op) {
        case "add":
        case "replace":
        case "test": {
          const value = own(operation, "value");
          if (value === undefined) throw new ToolError("JSON_PATCH_VALUE");
          if (op === "test") {
            if (!equal(requireExisting(locate(document, path)), value)) {
              throw new ToolError("JSON_PATCH_TEST");
            }
          } else {
            // The patch parse tree is private. This value belongs only to this
            // operation; it cannot alias any later operation or existing value.
            write(path, value, op === "add");
          }
          break;
        }
        case "remove":
          remove(locate(document, path));
          break;
        case "copy":
        case "move": {
          const fromText = own(operation, "from");
          if (typeof fromText !== "string") throw new ToolError("JSON_PATCH_FROM");
          const from = pointer(fromText);
          const source = locate(document, from);
          const value = requireExisting(source);
          if (op === "copy") {
            write(path, value, true, true);
            break;
          }
          if (from.length <= path.length && from.every((token, i) => token === path[i])) {
            if (from.length < path.length) throw new ToolError("JSON_PATCH_MOVE_CHILD");
            break;
          }
          remove(source);
          write(path, value, true);
          break;
        }
        default:
          throw new ToolError("JSON_PATCH_UNKNOWN");
      }
    } catch (error) {
      if (!(error instanceof ToolError)) throw error;
      return {
        status: "operation-error", rows, applied: index, total: operations.length,
        failure: { ...row, code: error.code },
      };
    }
    if (rows.length < limits.traceRows) rows.push(row);
  }
  return {
    status: "success", rows, applied: operations.length, total: operations.length,
    json: JSON.stringify(document),
  };
}

export function previewJsonPatch(targetInput: string, patchInput: string): JsonPatchPreview {
  function read(input: string): { value: JsonValue; size: Size } {
    assertInputSize(input, limits.inputBytes);
    const value = parseJsonSafely(input);
    const size = measure(value);
    if (size.depth > limits.depth) throw new ToolError("JSON_PATCH_DEPTH");
    if (size.nodes > limits.inputNodes) throw new ToolError("JSON_PATCH_NODES");
    return { value, size };
  }

  let field: keyof JsonPatchInput = "target";
  let target: ReturnType<typeof read>;
  let patch: JsonValue[];
  try {
    target = read(targetInput);
    if (target.size.bytes > limits.outputBytes) throw new ToolError("JSON_PATCH_OUTPUT");
    field = "patch";
    const value = read(patchInput).value;
    if (!Array.isArray(value)) throw new ToolError("JSON_PATCH_ARRAY");
    if (value.length > limits.operations) throw new ToolError("JSON_PATCH_OP_LIMIT");
    patch = value;
  } catch (error) {
    if (!(error instanceof ToolError)) throw error;
    return { status: "input-error", field, code: error.code };
  }
  return applyOperations(target.value, target.size, patch);
}
