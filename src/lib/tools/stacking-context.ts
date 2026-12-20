export const layers = ["A", "B", "C"] as const;
export type Layer = typeof layers[number];
export type Levels = Record<Layer, string>;
export const exampleLevels: Levels = { A: "0", B: "999", C: "1" };

export function validLevel(text: string) {
  return text === "auto" || /^-?[0-9]{1,4}$/u.test(text);
}

// CSS 2 Appendix E. A and C are siblings. B is A's only child.
// Equal levels paint in tree order, including auto at level zero.
export function paintOrder(levels: Levels): Layer[] | null {
  if (!layers.every(key => validLevel(levels[key]))) return null;
  const level = (key: Layer) => levels[key] === "auto" ? 0 : Number(levels[key]);
  if (levels.A === "auto") return [...layers].sort((a, b) => level(a) - level(b));
  // A paints its own background first, even for a negative child.
  return level("A") <= level("C") ? ["A", "B", "C"] : ["C", "A", "B"];
}
