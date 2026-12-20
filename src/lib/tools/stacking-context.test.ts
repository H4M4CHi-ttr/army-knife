import { describe, expect, it } from "vite-plus/test";
import { paintOrder } from "./stacking-context";

describe("painting three absolutely positioned boxes", () => {
  it.each([
    ["0", "999", "1", "ABC"],
    ["auto", "999", "1", "ACB"],
    ["auto", "-1", "-2", "CBA"],
    ["auto", "-1", "0", "BAC"],
    ["auto", "auto", "auto", "ABC"],
    ["auto", "1", "1", "ABC"],
    ["auto", "0", "-1", "CAB"],
    ["-1", "-9999", "-2", "CAB"],
    ["-1", "9999", "-1", "ABC"],
    ["9999", "auto", "auto", "CAB"],
    ["-0", "0001", "0", "ABC"],
  ])("orders A=%s B=%s C=%s", (A, B, C, order) => {
    expect(paintOrder({ A, B, C })?.join("")).toBe(order);
  });

  it.each(["", "-", " 0", "+1", "1.5", "1e3", "AUTO", "1\n2", "０", "-10000", "00000"])("rejects %j", invalid => {
    for (const key of ["A", "B", "C"]) {
      expect(paintOrder({ A: "auto", B: "0", C: "1", [key]: invalid })).toBeNull();
    }
  });
});
