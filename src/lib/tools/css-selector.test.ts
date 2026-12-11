import { describe, expect, it, vi } from "vite-plus/test";
import { inspectCssSelector } from "./css-selector";
import { CSS_SELECTOR_LIMITS as limits, CSS_SELECTOR_SAMPLE, CSS_SELECTOR_TARGET_CARD } from "./css-selector-input";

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
    for (const selector of ["i ~ i ~ i", "i ".repeat(limits.broadCombinators + 1) + "i",
      ".price".repeat(limits.selectorTokens + 1),
      ":is(".repeat(limits.selectorDepth + 1) + "i" + ")".repeat(limits.selectorDepth + 1)]) {
      expect(() => inspectCssSelector({ html: "<i></i>", selector })).toThrow("complexity");
    }
  });

  it("finds the price under the targeted card and leaves other cards unmatched", () => {
    expect(inspectCssSelector(CSS_SELECTOR_SAMPLE).rows.map(row => row.text)).toEqual(["$12"]);
    const html = CSS_SELECTOR_SAMPLE.html.replace(CSS_SELECTOR_TARGET_CARD, "");
    expect(inspectCssSelector({ html, selector: CSS_SELECTOR_SAMPLE.selector }).count).toBe(0);
  });

  it("matches static attributes and reports unsupported CSS explicitly", () => {
    const html = '<section><p title="Alpha">Tea</p><p>Other</p></section>';
    expect(inspectCssSelector({ html, selector: 'SECTION > p:first-child[TITLE="alpha" i]' }).rows.map(row => row.text))
      .toEqual(["Tea"]);
    for (const selector of ["p:hover", "p::before", ":has(:has(p))", "svg|text", "[title!=alpha]", "p < section", "p:nth-child(n of .price)"])
      expect(() => inspectCssSelector({ html, selector })).toThrow("unsupported");
    for (const selector of ["p[", "p:has(>", "", "p:not()"])
      expect(() => inspectCssSelector({ html, selector })).toThrow("syntax");
  });

  it("anchors supported :has() relationships and rejects chains inside :has()", () => {
    const html = '<section class="price"><p class="price">$12</p></section><section class="price"></section>';
    expect(inspectCssSelector({ html, selector: "section:has(.price)" }).rows.map(row => row.path)).toEqual(["section[1]"]);
    expect(inspectCssSelector({ html, selector: "section:has(+ section)" }).rows.map(row => row.path)).toEqual(["section[1]"]);
    for (const selector of ["section:has(section .price)", "section:has(> p + p)", "section:has(:is(section .price))"])
      expect(() => inspectCssSelector({ html, selector })).toThrow("unsupported");
  });

  it("ignores comments but includes whitespace text in the static empty check", () => {
    const html = "<i><!--comment--></i><i> </i><i><b></b></i>";
    expect(inspectCssSelector({ html, selector: "i:empty" }).rows.map(row => row.path)).toEqual(["i[1]"]);
  });

  it("discards a result when matching exceeds the display budget", () => {
    vi.spyOn(performance, "now").mockReturnValueOnce(0).mockReturnValueOnce(1)
      .mockReturnValue(limits.timeMs + 1);
    expect(() => inspectCssSelector({ html: "<p>Tea</p>", selector: "p" })).toThrow("time");
  });
});
