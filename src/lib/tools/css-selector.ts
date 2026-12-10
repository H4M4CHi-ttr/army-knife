import { assertInputSize, ToolError } from "./errors.ts";

export const CSS_SELECTOR_LIMITS = {
  htmlBytes: 16 * 1024,
  selectorBytes: 512,
  elements: 250,
  depth: 12,
  rows: 50,
  textCharacters: 160,
  tagCharacters: 32,
  whitespaceRuns: 10,
  siblingTokens: 1,
  functions: 6,
  commas: 8,
  timeMs: 250,
  instantCharacters: 2_048,
} as const;

export const CSS_SELECTOR_TARGET_CARD = `<article class="product">
  <h2 data-sku="tea">Green tea</h2>
  <span class="price">$12</span>
</article>`;

export const CSS_SELECTOR_SAMPLE = {
  html: `${CSS_SELECTOR_TARGET_CARD}
<article class="product">
  <h2 data-sku="cup">Ceramic cup</h2>
  <span class="price">$24</span>
</article>`,
  selector: 'article.product:has(> [data-sku="tea"]) > .price',
};

export interface CssSelectorInput {
  html: string;
  selector: string;
}

interface MatchRow {
  path: string;
  text: string;
  shortened: boolean;
}

function clip(value: string, limit: number) {
  if (value.length <= limit) return value;
  const end = limit - 1;
  const previous = value.charCodeAt(end - 1);
  return value.slice(0, previous >= 0xd800 && previous <= 0xdbff ? end - 1 : end) + "…";
}

function indexPaths(fragment: DocumentFragment): Map<Element, { path: string; shortened: boolean }> {
  const paths = new Map<Element, { path: string; shortened: boolean }>();
  function visit(parent: DocumentFragment | Element, prefix: string, depth: number, shortened: boolean) {
    let index = 0;
    for (let child = parent.firstElementChild; child; child = child.nextElementSibling) {
      if (paths.size >= CSS_SELECTOR_LIMITS.elements || depth > CSS_SELECTOR_LIMITS.depth)
        throw new ToolError("structure");
      index++;
      const tag = clip(child.localName, CSS_SELECTOR_LIMITS.tagCharacters);
      const path = `${prefix}${tag}[${index}]`;
      const isShortened = shortened || tag !== child.localName;
      paths.set(child, { path, shortened: isShortened });
      visit(child, path + " › ", depth + 1, isShortened);
    }
  }
  visit(fragment, "", 1, false);
  return paths;
}

function checkSelectorBudget(selector: string) {
  // A conservative lexical bound. Counting tokens even inside strings avoids
  // reimplementing selector parsing. The original input goes to the browser.
  const limits = CSS_SELECTOR_LIMITS;
  if (
    (selector.match(/[\t\n\f\r ]+/g)?.length ?? 0) > limits.whitespaceRuns ||
    (selector.match(/~/g)?.length ?? 0) > limits.siblingTokens ||
    (selector.match(/\(/g)?.length ?? 0) > limits.functions ||
    (selector.match(/,/g)?.length ?? 0) > limits.commas
  ) throw new ToolError("complexity");
}

export function inspectCssSelector(input: CssSelectorInput) {
  const limits = CSS_SELECTOR_LIMITS;
  assertInputSize(input.html, limits.htmlBytes);
  assertInputSize(input.selector, limits.selectorBytes);
  checkSelectorBudget(input.selector);

  const start = performance.now();
  function checkTime() {
    if (performance.now() - start > limits.timeMs) throw new ToolError("time");
  }

  // Template contents have an inert owner document. Never insert the
  // template, import its nodes, or render the source as application markup.
  const template = document.createElement("template");
  template.innerHTML = input.html;
  const fragment = template.content;
  const paths = indexPaths(fragment);
  checkTime();

  let matches: NodeListOf<Element>;
  try {
    matches = fragment.querySelectorAll(input.selector);
  } catch (failure) {
    if (failure instanceof DOMException && failure.name === "SyntaxError") throw new ToolError("syntax");
    throw failure;
  }
  checkTime();

  const rows: MatchRow[] = [];
  for (let index = 0; index < Math.min(matches.length, limits.rows); index++) {
    const element = matches[index]!;
    const location = paths.get(element)!;
    const content = (element.textContent ?? "").replace(/\s+/g, " ").trim();
    const text = clip(content, limits.textCharacters);
    rows.push({ path: location.path, text, shortened: location.shortened || text !== content });
  }
  checkTime();
  return { count: matches.length, omitted: matches.length - rows.length, rows };
}
