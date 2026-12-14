import { describe, expect, it } from "vite-plus/test";
import { inspectMailmap, MAILMAP_SAMPLE, MAILMAP_LIMITS } from "./git-mailmap";

const old = "Dev <old@example.test>";

describe("Git mailmap preview", () => {
  it("prefers a name match, falls back by email and preserves unknown contacts", () => {
    const result = inspectMailmap(MAILMAP_SAMPLE.rules, MAILMAP_SAMPLE.contacts);
    expect(result).toMatchObject({
      kind: "report", changed: 2, rows: [
        { line: 1, after: "Ren Ito <ren@example.test>", rules: [2] },
        { line: 2, after: "Mira Chen <mira@example.test>", rules: [1] },
        { line: 3, after: "Alex <alex@example.test>", rules: [] },
      ],
    });
  });

  it.each([
    ["New <old@example.test>", "New <old@example.test>"],
    ["<new@example.test> <old@example.test>", "Dev <new@example.test>"],
    ["New <new@example.test> <old@example.test>", "New <new@example.test>"],
    ["New <new@example.test> dEV <OLD@example.test>", "New <new@example.test>"],
  ])("supports %s", (rule, after) => {
    expect(inspectMailmap("# test\r\n\r\n" + rule + " # end", "\r\n" + old)).toMatchObject({
      kind: "report", rows: [{ before: old, after, line: 2, rules: [3] }],
    });
  });

  it("combines partial replacements, retaining the last source of each field", () => {
    const rules = "First <old@example.test>\n<new@example.test> <old@example.test>\nLast <OLD@example.test>";
    expect(inspectMailmap(rules, old)).toMatchObject({ rows: [{ after: "Last <new@example.test>", rules: [2, 3] }] });
  });

  it("replaces a specific mapping as a unit and does not chain aliases", () => {
    const rules = [
      "One <first@example.test> " + old, "Two <two@example.test> " + old,
      "Default <old@example.test>", "Three <three@example.test> <two@example.test>",
    ].join("\n");
    expect(inspectMailmap(rules, old)).toMatchObject({ rows: [{ after: "Two <two@example.test>", rules: [2] }] });
  });

  it("uses ASCII case folding and preserves Unicode without normalization", () => {
    const rule = "名 前 <new@example.test> ÉVA <old@example.test>";
    expect(inspectMailmap(rule, "Éva <old@example.test>\néva <old@example.test>")).toMatchObject({
      changed: 1, rows: [{ after: "名 前 <new@example.test>" }, { rules: [] }],
    });
  });

  it("distinguishes matched but unchanged contacts from misses, preserving duplicates", () => {
    expect(inspectMailmap(old, old + "\n" + old + "\n<n@example.test>")).toMatchObject({
      changed: 0, rows: [{ rules: [1] }, { rules: [1] }, { rules: [] }],
    });
    expect(inspectMailmap("", "dev@example.test")).toMatchObject({
      changed: 0, rows: [{ before: "<dev@example.test>", after: "<dev@example.test>" }],
    });
  });

  it.each(["  # Ignored <a@b>", "Canon <a@b>\rOther <b@c>", "not a rule", "<a@b>", "Dev <>","<a@b> X <c@d>", "Name <a@b> trailing", "Bad <x y>", "x\u0000 <a@b>", "\uFEFFName <a@b>"])(
    "rejects unsupported rule %j without a partial report", rule => {
      expect(inspectMailmap(old + "\n" + rule, old)).toEqual({ kind: "rule", line: 2 });
    },
  );

  it.each(["A <a@b>\rB <b@c>", "bad", "Nameless <>", "x <a@b> <b@c>", "A <x@y> text", "\ud800 <a@b>"])("rejects contact %j", contact => {
    expect(inspectMailmap(old, old + "\n" + contact)).toEqual({ kind: "contact", line: 2 });
  });

  it("bounds UTF-8 bytes per input, per line and the number of entries", () => {
    const line = "名".repeat(168) + "xx <a@b>";
    expect(inspectMailmap(line + " ", old).kind).toBe("rule");
    expect(inspectMailmap(line, old).kind).toBe("report");
    const exact = "\n".repeat(MAILMAP_LIMITS.bytes - 3) + "#aa";
    expect(inspectMailmap(exact, old).kind).toBe("report");
    expect(inspectMailmap(exact + "a", old).kind).toBe("size");
    expect(inspectMailmap("", "界".repeat(5500)).kind).toBe("size");
    const hundred = Array<string>(100).fill(old).join("\n");
    expect(inspectMailmap(hundred, hundred).kind).toBe("report");
    expect(inspectMailmap(hundred + "\n" + old, old)).toEqual({ kind: "ruleLimit", line: 101 });
    expect(inspectMailmap(old, hundred + "\n" + old)).toEqual({ kind: "contactLimit", line: 101 });
  });
});
