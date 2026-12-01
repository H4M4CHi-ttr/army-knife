import { describe, expect, it } from "vite-plus/test";
import { CSS_FONT_WEIGHT_LIMITS, inspectFontWeight } from "./css-font-weight";

describe("CSS font-weight matching", () => {
  it.each([
    ["400", "399\n500\n501", 500, "toward500"],
    ["450", "449\n501\n480 525\n460.125", 460.125, "toward500"],
    ["450", "449\n501\n430 440", 449, "belowTarget"],
    ["500", "499\n501", 499, "belowTarget"],
    ["500", "510 550\n501.001", 501.001, "above500"],
    ["399.999", "400\n300 395", 395, "belowTarget"],
    ["399.999", "400 500\n700", 400, "aboveTarget"],
    ["500.001", "500\n650 700\n600", 600, "aboveTarget"],
    ["500.001", "450 500\n499.999", 500, "belowTarget"],
    ["1", "1000", 1000, "aboveTarget"],
    ["1000", "1", 1, "belowTarget"],
  ])("matches weight %s among %s", (request, faces, weight, phase) => {
    expect(inspectFontWeight(request, faces)).toMatchObject({ weight: String(weight), phase });
  });

  it("keeps inclusive range endpoints, aliases, duplicate faces, and physical line numbers", () => {
    expect(inspectFontWeight(" NoRmAl ", "399.5 400\r\n\r\nnormal\r\n400\r\n400 600\r\nbold")).toEqual({
      weight: "400", phase: "exact", lines: [1, 3, 4, 5],
    });
    expect(inspectFontWeight("450", "475.25\n475.25 500\n500")).toEqual({
      weight: "475.25", phase: "toward500", lines: [1, 2],
    });
    expect(inspectFontWeight("700.001", "BOLD\n700 800")).toMatchObject({
      weight: "700.001", phase: "exact", lines: [2],
    });
  });

  it("normalizes descending intervals and accepts aliases at either endpoint", () => {
    expect(inspectFontWeight("500.125", "bold normal\n600 500\nnormal 500.125")).toEqual({
      weight: "500.125", phase: "exact", lines: [1, 2, 3],
    });
  });

  it.each(["0.999", "1000.001", "600.0000", "+400", "4e2", "400.", "bolder", "300 400", "400\n", "normal\n", "\u00a0400"])(
    "rejects unsupported requested value %j",
    (request) => expect(inspectFontWeight(request, "400")).toEqual({ error: "request" }),
  );

  it.each(["auto", "normal auto", "1000.0001", "300,400", "400 500 600", "400\r500"])(
    "identifies the invalid face line in %j",
    (face) => expect(inspectFontWeight("400", "300\n\n" + face)).toEqual({ error: "face", line: 3 }),
  );

  it("bounds inputs and permits an optional final newline", () => {
    const faces = "400\r\n".repeat(CSS_FONT_WEIGHT_LIMITS.lines);
    expect(inspectFontWeight("400", faces)).toMatchObject({ weight: "400", lines: Array.from({ length: 64 }, (_, i) => i + 1) });
    expect(inspectFontWeight("400", faces + "400")).toEqual({ error: "lines" });
    expect(inspectFontWeight("400", " \n\t")).toEqual({ error: "noFaces" });
    expect(inspectFontWeight("400", "é".repeat(CSS_FONT_WEIGHT_LIMITS.facesBytes / 2 + 1))).toEqual({ error: "facesSize" });
    expect(inspectFontWeight(" ".repeat(CSS_FONT_WEIGHT_LIMITS.requestBytes) + "400", "400")).toEqual({ error: "requestSize" });
  });
});
