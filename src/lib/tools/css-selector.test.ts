import { describe, expect, it, vi } from "vite-plus/test";
import { CSS_SELECTOR_LIMITS as limits, inspectCssSelector } from "./css-selector";

describe("HTML fragment selector", () => {
  it("reports matches in tree order with all element siblings counted", () => {
    const html = '<article><h2>Tea</h2>\n<!-- ignored --><span> $12 &amp; tax </span></article><span>$24</span>';
    expect(inspectCssSelector({ html, selector: "article > span, span" })).toEqual({
      count: 2, omitted: 0, rows: [
        { path: "article[1] › span[2]", text: "$12 & tax", shortened: false },
        { path: "span[2]", text: "$24", shortened: false },
      ],
    });
    expect(inspectCssSelector({ html: "", selector: "span" })).toEqual({ count: 0, omitted: 0, rows: [] });
  });

  it("keeps the exact count when displayed rows or text are shortened", () => {
    const long = "a".repeat(limits.textCharacters - 2) + "🍵more";
    const { count, omitted, rows } = inspectCssSelector({
      html: `<b>${long}</b>` + "<b>more</b>".repeat(limits.rows),
      selector: "b",
    });
    expect(count).toBe(limits.rows + 1);
    expect(omitted).toBe(1);
    expect(rows).toHaveLength(limits.rows);
    expect(rows[0]).toEqual({ path: "b[1]", text: "a".repeat(limits.textCharacters - 2) + "…", shortened: true });
  });

  it("refuses an oversized tree before matching any prefix of it", () => {
    const html = "<i></i>".repeat(limits.elements);
    expect(inspectCssSelector({ html, selector: "i" }).count).toBe(limits.elements);
    expect(() => inspectCssSelector({ html: html + "<b></b>", selector: "b" })).toThrow("structure");
    const nested = (depth: number) => "<i>".repeat(depth) + "</i>".repeat(depth);
    expect(inspectCssSelector({ html: nested(limits.depth), selector: "i" }).count).toBe(limits.depth);
    expect(() => inspectCssSelector({ html: nested(limits.depth + 1), selector: "b" })).toThrow("structure");
  });

  it("validates UTF-8 sizes and the selector’s lexical budget", () => {
    const html = "茶".repeat(Math.floor(limits.htmlBytes / 3));
    expect(inspectCssSelector({ html, selector: "i" }).count).toBe(0);
    expect(() => inspectCssSelector({ html: html + "茶", selector: "i" })).toThrow(expect.objectContaining({ code: "INPUT_TOO_LARGE" }));
    expect(() => inspectCssSelector({ html: "<div></div>", selector: "#" + "茶".repeat(171) })).toThrow(
      expect.objectContaining({ code: "INPUT_TOO_LARGE" }),
    );
    for (const selector of ["i ~ i ~ i", "i ".repeat(limits.whitespaceRuns + 1) + "i",
      "i,".repeat(limits.commas + 1) + "i", ":is(".repeat(limits.functions + 1) + "i" + ")".repeat(limits.functions + 1)]) {
      expect(() => inspectCssSelector({ html: "<i></i>", selector })).toThrow("complexity");
    }
  });

  it("discards a result when native matching exceeds the display budget", () => {
    vi.spyOn(performance, "now").mockReturnValueOnce(0).mockReturnValueOnce(1)
      .mockReturnValue(limits.timeMs + 1);
    expect(() => inspectCssSelector({ html: "<p>Tea</p>", selector: "p" })).toThrow("time");
  });
});
