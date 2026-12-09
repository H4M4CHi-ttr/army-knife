export const svgPathInputLimit = 8_192;
export const svgPathCommandLimit = 256;
export const svgPathSample = "M 15 80 Q 35 20 55 70 t 40 0 A 22 32 35 0 1 125 90 L 125 105 H 15 Z";

const parameterCount = { M: 2, L: 2, H: 1, V: 1, C: 6, S: 4, Q: 4, T: 2, A: 7, Z: 0 };
type Command = keyof typeof parameterCount;
type Point = [number, number];
type Row = { command: string; arguments: number[]; end: Point };
type Failure = "length" | "commands" | "syntax" | "range";
type ParseResult =
  | { kind: "empty" }
  | { kind: "error"; error: Failure; position: number }
  | { kind: "valid"; rows: Row[]; path: string; hasOutline: boolean };

export function parseSvgPath(source: string): ParseResult {
  let offset = 0;
  const rows: Row[] = [];
  const normalized: string[] = [];
  let current: Point = [0, 0];
  let start: Point = current;
  let repeat = "";
  let hasOutline = false;
  const whitespace = /[\t\n\f\r ]*/y;
  const number = /[+-]?(?:\d*\.\d+|\d+)(?:[eE][+-]?\d+)?/y;

  function skipWhitespace() {
    whitespace.lastIndex = offset;
    whitespace.test(source);
    offset = whitespace.lastIndex;
  }

  function skipComma() {
    if (source[offset] === ",") {
      offset++;
      skipWhitespace();
    }
  }

  function fail(error: Failure, position = offset + 1): ParseResult {
    return { kind: "error", error, position };
  }

  if (source.length > svgPathInputLimit) return fail("length");
  skipWhitespace();
  if (offset === source.length) return { kind: "empty" };

  while (offset < source.length) {
    if (rows.length === svgPathCommandLimit) return fail("commands");
    const explicit = source[offset];
    const hasCommand = /[MmLlHhVvCcSsQqTtAaZz]/.test(explicit);
    const command = hasCommand ? explicit : repeat;
    const upper = command.toUpperCase() as Command;
    if (!command || (rows.length === 0 && upper !== "M")) return fail("syntax");
    if (hasCommand) {
      offset++;
      skipWhitespace();
    } else {
      skipComma();
    }

    const args: number[] = [];
    for (let index = 0; index < parameterCount[upper]; index++) {
      if (index > 0) {
        const beforeSeparator = offset;
        skipWhitespace();
        skipComma();
        if (upper === "A" && index === 3 && offset === beforeSeparator) return fail("syntax");
      }

      if (upper === "A" && (index === 3 || index === 4)) {
        const flag = source[offset];
        if (flag !== "0" && flag !== "1") return fail("syntax");
        args.push(Number(flag));
        offset++;
        continue;
      }

      number.lastIndex = offset;
      const token = number.exec(source)?.[0];
      if (!token) return fail("syntax");
      const value = Number(token);
      if (Math.abs(value) > 1_000_000 ||
          (Math.abs(value) < 0.000001 && /[1-9]/.test(token.split(/[eE]/)[0]))) return fail("range");
      args.push(value);
      offset = number.lastIndex;
    }

    const relative = command !== upper;
    const absolute = [...args];
    if (relative) {
      // Arc radii, rotation and flags are independent of the current point.
      const firstCoordinate = upper === "A" ? 5 : 0;
      for (let index = firstCoordinate; index < absolute.length; index++) {
        const axis = upper === "V" ? 1 : (index - firstCoordinate) % 2;
        absolute[index] += current[axis];
      }
    }
    if (absolute.some(value => Math.abs(value) > 1_000_000)) return fail("range");

    if (!hasOutline && upper !== "M" && upper !== "Z") {
      // Until the first nonzero segment, reflected controls on S/T coincide
      // with the segment start. A coincident-endpoint arc draws nothing.
      const coordinates = upper === "A" ? absolute.slice(5) : absolute;
      hasOutline = coordinates.some((value, index) =>
        value !== current[upper === "V" ? 1 : index % 2],
      );
    }

    switch (upper) {
      case "Z": current = start; break;
      case "H": current = [absolute[0], current[1]]; break;
      case "V": current = [current[0], absolute[0]]; break;
      case "A":
        current = [absolute[5], absolute[6]];
        absolute[0] = Math.abs(absolute[0]);
        absolute[1] = Math.abs(absolute[1]);
        absolute[2] %= 360;
        break;
      default:
        current = [absolute.at(-2)!, absolute.at(-1)!];
        if (upper === "M") start = current;
    }

    rows.push({ command, arguments: args, end: current });
    normalized.push([upper, ...absolute].join(" "));
    repeat = upper === "Z" ? "" : command === "M" ? "L" : command === "m" ? "l" : command;
    skipWhitespace();
  }

  return {
    kind: "valid",
    rows,
    path: normalized.join(" "),
    hasOutline,
  };
}
