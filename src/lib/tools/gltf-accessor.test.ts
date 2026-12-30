import { describe, expect, it } from "vite-plus/test";
import { accessorLayout, type AccessorInput } from "./gltf-accessor";

const input: AccessorInput = {
  type: "VEC3", component: "5126", count: "3",
  offset: "12", viewOffset: "64", viewLength: "72", stride: "24",
};

describe("glTF dense accessor layout", () => {
  it("uses an exclusive end without padding after the last vertex", () => {
    expect(accessorLayout(input)).toEqual({
      componentBytes: 4, packedBytes: 12, elementBytes: 12, stride: 24,
      span: 60, required: 72, start: 76, end: 136, remaining: 0,
    });
    expect(accessorLayout({ ...input, viewLength: "71" })?.remaining).toBe(-1);
    expect(accessorLayout({ ...input, count: "1" })?.span).toBe(12);
    expect(accessorLayout({ ...input, count: "1", offset: "0", viewLength: "12" })).toMatchObject({ span: 12, required: 24, remaining: -12 });
    expect(accessorLayout({ ...input, stride: "" })?.required).toBe(48);
  });
  it("includes every aligned matrix column, including the final padding", () => {
    const matrix = (type: AccessorInput["type"], component: AccessorInput["component"]) =>
      accessorLayout({ ...input, type, component, count: "2", offset: "0", stride: "" });
    expect(matrix("MAT2", "5121")).toMatchObject({ packedBytes: 4, elementBytes: 8, stride: 8, span: 16 });
    expect(matrix("MAT3", "5120")).toMatchObject({ packedBytes: 9, elementBytes: 12, stride: 12, span: 24 });
    expect(matrix("MAT3", "5123")).toMatchObject({ packedBytes: 18, elementBytes: 24, stride: 24, span: 48 });
    expect(accessorLayout({ ...input, type: "MAT3", component: "5123", offset: "0", viewLength: "46", count: "2", stride: "" })?.remaining).toBe(-2);
    expect(matrix("MAT4", "5126")).toMatchObject({ packedBytes: 64, elementBytes: 64, stride: 64, span: 128, remaining: -56 });
    expect(matrix("VEC3", "5121")).toMatchObject({ packedBytes: 3, elementBytes: 3, stride: 3, span: 6 });
    expect(accessorLayout({ ...input, type: "MAT2", component: "5121", stride: "4" })).toBeNull();
  });
  it("rejects invalid components, strides and offset alignment", () => {
    for (const patch of [
      { stride: "8" }, { stride: "13" }, { stride: "256" }, { stride: "0" },
      { offset: "1" }, { viewOffset: "65" },
      { type: "MAT3", component: "5121", offset: "2", stride: "" },
      { type: "toString" }, { component: "5124" },
    ]) expect(accessorLayout({ ...input, ...patch } as AccessorInput)).toBeNull();
  });
  it("rejects unsupported input while preserving exact bounded integers", () => {
    for (const count of ["", "0", "-1", "+2", "1.5", " 2", "1e3", "2\n", "4294967296", "00000000003"])
      expect(accessorLayout({ ...input, count })).toBeNull();
    expect(accessorLayout({ ...input, viewLength: "0" })).toBeNull();
    expect(accessorLayout({ ...input, offset: "4294967292", viewOffset: "4294967292", viewLength: "4294967295", count: "4294967295", stride: "252" }))
      .toMatchObject({ start: 8589934584, span: 1082331758100, end: 1090921692684, remaining: -1082331758097 });
  });
});
