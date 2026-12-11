import { compile, type Options } from "css-select";
import { parse, SelectorType, type Selector } from "css-what";
import { defaultTreeAdapter, parseFragment, type DefaultTreeAdapterTypes } from "parse5";
import { CSS_SELECTOR_LIMITS as limits, type CssSelectorInput } from "./css-selector-input.ts";
import { assertInputSize, ToolError } from "./errors.ts";

type Node = DefaultTreeAdapterTypes.Node;
type Element = DefaultTreeAdapterTypes.Element;

interface MatchRow {
  path: string;
  text: string;
  shortened: boolean;
}

function getChildren(node: Node) {
  return "childNodes" in node ? node.childNodes : [];
}

function getParent(node: Node) {
  return "parentNode" in node ? node.parentNode : null;
}

function getAttribute(element: Element, name: string) {
  return element.attrs.find(attr => !attr.namespace && attr.name.toLowerCase() === name)?.value;
}

function getText(node: Node): string {
  if (defaultTreeAdapter.isTextNode(node)) return node.value;
  return getChildren(node).map(getText).join("");
}

const adapter: NonNullable<Options<Node, Element>["adapter"]> = {
  isTag: defaultTreeAdapter.isElementNode,
  getAttributeValue: getAttribute,
  getChildren,
  getName: element => element.tagName.toLowerCase(),
  getParent,
  getSiblings: node => {
    const parent = getParent(node);
    return parent ? getChildren(parent) : [node];
  },
  getText,
  hasAttrib: (element, name) => getAttribute(element, name) !== undefined,
  removeSubsets: nodes => {
    const unique = new Set(nodes);
    return [...unique].filter(node => {
      for (let parent = getParent(node); parent; parent = getParent(parent)) {
        if (unique.has(parent)) return false;
      }
      return true;
    });
  },
};

const staticPseudos = new Set([
  "empty", "first-child", "last-child", "only-child",
  "first-of-type", "last-of-type", "only-of-type", "has", "is", "where", "not",
]);

function checkSelectorBudget(groups: Selector[][]) {
  let tokens = 0;
  let broad = 0;
  let siblings = 0;
  function visit(lists: Selector[][], depth: number, insideHas: boolean, directHasArgument = false) {
    if (!lists.length || lists.some(list => !list.length)) throw new ToolError("syntax");
    if (depth > limits.selectorDepth) throw new ToolError("complexity");
    for (const list of lists) {
      for (const [index, token] of list.entries()) {
        if (++tokens > limits.selectorTokens) throw new ToolError("complexity");
        if (("namespace" in token && token.namespace !== null) ||
            (token.type === SelectorType.Attribute && token.action === "not") ||
            token.type === SelectorType.PseudoElement ||
            token.type === SelectorType.Parent ||
            token.type === SelectorType.ColumnCombinator) throw new ToolError("unsupported");

        const leadingRelation = token.type === SelectorType.Child ||
          token.type === SelectorType.Adjacent || token.type === SelectorType.Sibling;
        if (insideHas && (token.type === SelectorType.Descendant || leadingRelation && !(directHasArgument && index === 0)))
          throw new ToolError("unsupported");

        if (token.type === SelectorType.Sibling && ++siblings > limits.siblingCombinators) {
          throw new ToolError("complexity");
        }
        const isHas = token.type === SelectorType.Pseudo && token.name === "has";
        if (isHas || token.type === SelectorType.Sibling || token.type === SelectorType.Descendant) {
          if (++broad > limits.broadCombinators) throw new ToolError("complexity");
        }
        if (token.type === SelectorType.Pseudo) {
          if (!staticPseudos.has(token.name) || (isHas && insideHas)) throw new ToolError("unsupported");
          if (Array.isArray(token.data)) visit(token.data, depth + 1, isHas || insideHas, isHas);
        }
      }
    }
  }
  visit(groups, 0, false);
}

function makeMatcher(selector: string) {
  let tokens: Selector[][];
  try {
    tokens = parse(selector);
  } catch {
    throw new ToolError("syntax");
  }
  checkSelectorBudget(tokens);
  try {
    return compile(tokens, {
      adapter,
      relativeSelector: false,
      pseudos: {
        // Match the deployed browsers' handling of whitespace-only text.
        empty: element => getChildren(element).every(child =>
          !defaultTreeAdapter.isElementNode(child) && (!defaultTreeAdapter.isTextNode(child) || !child.value)),
      },
    });
  } catch {
    throw new ToolError("syntax");
  }
}

function clip(value: string, limit: number) {
  if (value.length <= limit) return value;
  const end = limit - 1;
  const previous = value.charCodeAt(end - 1);
  return value.slice(0, previous >= 0xd800 && previous <= 0xdbff ? end - 1 : end) + "…";
}

function indexPaths(fragment: DefaultTreeAdapterTypes.DocumentFragment) {
  const paths = new Map<Element, { path: string; shortened: boolean }>();
  function visit(parent: Node, prefix: string, depth: number, shortened: boolean) {
    let index = 0;
    for (const child of getChildren(parent)) {
      if (!adapter.isTag(child)) continue;
      if (paths.size >= limits.elements || depth > limits.depth) throw new ToolError("structure");
      index++;
      const tag = clip(child.tagName, limits.tagCharacters);
      const path = `${prefix}${tag}[${index}]`;
      const isShortened = shortened || tag !== child.tagName;
      paths.set(child, { path, shortened: isShortened });
      visit(child, path + " › ", depth + 1, isShortened);
    }
  }
  visit(fragment, "", 1, false);
  return paths;
}

export function inspectCssSelector(input: CssSelectorInput) {
  assertInputSize(input.html, limits.htmlBytes);
  assertInputSize(input.selector, limits.selectorBytes);
  const start = performance.now();
  function checkTime() {
    if (performance.now() - start > limits.timeMs) throw new ToolError("time");
  }

  const matches = makeMatcher(input.selector);
  // parse5 stores the source as plain nodes. No browser DOM objects are created,
  // so resource attributes and inline handlers remain ordinary strings.
  const paths = indexPaths(parseFragment(input.html));
  checkTime();

  const rows: MatchRow[] = [];
  let count = 0;
  for (const [element, location] of paths) {
    const matched = matches(element);
    checkTime();
    if (!matched) continue;
    count++;
    if (rows.length >= limits.rows) continue;
    const content = getText(element).replace(/\s+/g, " ").trim();
    const text = clip(content, limits.textCharacters);
    rows.push({ path: location.path, text, shortened: location.shortened || text !== content });
  }
  checkTime();
  return { count, omitted: count - rows.length, rows };
}

export type CssSelectorReport = ReturnType<typeof inspectCssSelector>;
