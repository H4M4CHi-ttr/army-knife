import { describe, expect, it } from "vite-plus/test";
import { PG_NUMERIC_SAMPLE, previewPgNumeric } from "./pg-numeric";

function cast(value: string, precision = "5", scale = "2") {
  return previewPgNumeric({ value, precision, scale });
}

describe("PostgreSQL 15+ constrained NUMERIC", () => {
  it("rounds before checking precision and keeps a rejected candidate distinct", () => {
    expect(previewPgNumeric(PG_NUMERIC_SAMPLE)).toEqual({
      kind: "result", rounded: "1000.00", changed: true, overflow: true,
      minimumPrecision: 6, maxAbsolute: "999.99", step: "0.01",
    });
    expect(cast("999.994")).toMatchObject({ rounded: "999.99", overflow: false });
    expect(cast("-999.995")).toMatchObject({ rounded: "-1000.00", overflow: true });
    expect(cast("999.995", "6")).toMatchObject({ rounded: "1000.00", overflow: false });
  });

  it.each([
    ["+001.20", "1.20", false], ["1.", "1.00", false], ["-.00", "0.00", false],
    [".005", "0.01", true], ["-0.005", "-0.01", true], ["-0.004", "0.00", true],
    ["2.345", "2.35", true], ["-2.345", "-2.35", true], ["1.230000", "1.23", false],
  ] as const)("normalizes %s without confusing padding and rounding", (value, rounded, changed) => {
    expect(cast(value)).toMatchObject({ rounded, changed, overflow: false });
  });

  it("preserves digits beyond binary64 and handles a carry at zero scale", () => {
    expect(cast("9007199254740993.015", "18")).toMatchObject({ rounded: "9007199254740993.02", overflow: false });
    expect(cast("-9.5", "1", "0")).toMatchObject({ rounded: "-10", step: "1", overflow: true });
  });

  it("rounds left of the decimal point and treats rounded zero as zero", () => {
    expect(cast("-98500", "2", "-3")).toMatchObject({
      rounded: "-99000", maxAbsolute: "99000", step: "1000", minimumPrecision: 2, overflow: false,
    });
    expect(cast("99500", "2", "-3")).toMatchObject({ rounded: "100000", overflow: true });
    expect(cast("-499.9999", "1", "-3")).toMatchObject({ rounded: "0", minimumPrecision: 1, overflow: false });
  });

  it("allows scale greater than precision but requires the leading fractional zeroes", () => {
    expect(cast(".009994", "3", "+5")).toMatchObject({
      rounded: "0.00999", step: "0.00001", maxAbsolute: "0.00999", minimumPrecision: 3, overflow: false,
    });
    expect(cast(".009995", "3", "5")).toMatchObject({ rounded: "0.01000", overflow: true });
    expect(cast("-0", "1", "5")).toMatchObject({ rounded: "0.00000", overflow: false });
  });

  it("bounds the work while covering both scale extremes and maximum precision", () => {
    const max = "9".repeat(1000) + "0".repeat(1000);
    expect(cast(max, "1000", "-1000")).toMatchObject({ rounded: max, maxAbsolute: max, overflow: false });
    expect(cast("0." + "9".repeat(1000), "1000", "1000")).toMatchObject({ changed: false, overflow: false });
    expect(cast("1", "1000", "1000")).toMatchObject({ minimumPrecision: 1001, overflow: true });
    expect(cast("9".repeat(2048), "1000", "1000")).toMatchObject({ minimumPrecision: 3048, overflow: true });
  });

  it.each(["", "0 ", " 1", "\n1", "1\r", "1\n2", ".", "-", "+.", "1..2", "3,000", "2e3", "NaN", "Infinity", "１２", "9".repeat(2049)])(
    "does not silently coerce malformed or unbounded literals (%#)", value => {
      expect(cast(value)).toEqual({ kind: "invalid", field: "value" });
    },
  );

  it.each(["", "0", "-1", "+2", "1001", "00001", "1.0", "1 ", "１２"])("rejects precision %s", precision => {
    expect(cast("1", precision)).toEqual({ kind: "invalid", field: "precision" });
  });
  it.each(["", "+", "--1", "1001", "-1001", "00001", "2e2", "1.5", "0\n"])("rejects scale %s", scale => {
    expect(cast("1", "1", scale)).toEqual({ kind: "invalid", field: "scale" });
  });
});
