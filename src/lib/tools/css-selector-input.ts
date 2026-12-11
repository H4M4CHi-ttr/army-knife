export const CSS_SELECTOR_LIMITS = {
  htmlBytes: 16 * 1024,
  selectorBytes: 512,
  elements: 250,
  depth: 12,
  rows: 50,
  textCharacters: 160,
  tagCharacters: 32,
  selectorTokens: 32,
  selectorDepth: 3,
  broadCombinators: 4,
  siblingCombinators: 1,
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
