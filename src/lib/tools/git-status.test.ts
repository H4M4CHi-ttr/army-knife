import { execFileSync } from "node:child_process";
import { mkdtempSync, renameSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, expect, it } from "vite-plus/test";
import { GIT_STATUS_LIMITS, inspectGitStatus } from "./git-status";

describe("Git status porcelain v1", () => {
  it("counts entries independently and keeps conflict codes out of change totals", () => {
    const conflicts = ["DD", "AU", "UD", "UA", "DU", "AA", "UU"];
    const lines = [
      " M unstaged.txt", "M  staged.txt", "MM both.txt", " T symlink", " A intent.txt",
      "DA readded.txt", "?? untracked/", "!! ignored/", ...conflicts.map(xy => xy + " conflict-" + xy),
    ];
    const result = inspectGitStatus(lines.join("\n") + "\n");
    expect(result).toMatchObject({
      counts: { staged: 3, unstaged: 5, untracked: 1, ignored: 1, conflicted: 7 },
      rows: [
        { xy: " M", kind: "tracked", index: " ", worktree: "M", path: "unstaged.txt" },
        { xy: "M ", kind: "tracked", index: "M", worktree: " ", path: "staged.txt" },
        { xy: "MM", kind: "tracked", index: "M", worktree: "M", path: "both.txt" },
        { xy: " T", kind: "tracked" }, { xy: " A", kind: "tracked" },
        { xy: "DA", kind: "tracked" }, { xy: "??", kind: "untracked" },
        { xy: "!!", kind: "ignored" }, ...conflicts.map(xy => ({ xy, kind: "conflicted" })),
      ],
    });
    expect(inspectGitStatus(lines.join("\r\n"))).toEqual(result);
  });

  it("distinguishes the rename delimiter from quoted arrows and preserves escapes", () => {
    const input = String.raw`RM "old -> path" -> "new\"path"
C  plain -> "tab\t\303\251\n"
 R " leading space " -> other
 C "src\\path" -> 北京
?? "path -> a literal arrow"`;
    expect(inspectGitStatus(input)).toMatchObject({
      counts: { staged: 2, unstaged: 3, untracked: 1, ignored: 0, conflicted: 0 },
      rows: [
        { originalPath: '"old -> path"', path: String.raw`"new\"path"` },
        { originalPath: "plain", path: String.raw`"tab\t\303\251\n"` },
        { originalPath: '" leading space "', path: "other" },
        { originalPath: String.raw`"src\\path"`, path: "北京" },
        { path: '"path -> a literal arrow"' },
      ],
    });
  });

  it.each([
    "1 M. N... 100644 100644 100644 a b tracked", "? untracked", "!! ",
    "## main", "# branch.head main", "On branch main", "   clean",
    "X  unknown", " M", "?? missing quotes", '?? "unclosed',
    String.raw`?? "\x7F"`, String.raw`?? "\777"`, '?? ""',
    "R  missing-destination", "R  old -> new -> extra", " M old -> new",
    "?? tab\tname", "?? filename\u001b", "?? file\r", "\n", "\ufeff?? bom",
  ])("rejects %j with a line number and no partial report", line => {
    expect(inspectGitStatus("?? valid\n" + line)).toEqual({ error: "line", line: 2 });
  });

  it("distinguishes empty results from invalid records and rejects NUL output", () => {
    expect(inspectGitStatus("")).toEqual({
      counts: { staged: 0, unstaged: 0, untracked: 0, ignored: 0, conflicted: 0 }, rows: [],
    });
    expect(inspectGitStatus("?? filename\0")).toEqual({ error: "nul" });
    expect(inspectGitStatus("?? filename\n\n")).toEqual({ error: "line", line: 2 });
  });

  it("enforces the raw UTF-8 byte limit and the entry limit without truncating", () => {
    const exact = "?? " + "é".repeat((GIT_STATUS_LIMITS.bytes - 6) / 2) + "a\r\n";
    expect(inspectGitStatus(exact)).toHaveProperty("counts.untracked", 1);
    expect(inspectGitStatus(exact + "\n")).toEqual({ error: "bytes" });
    const rows = Array.from({ length: GIT_STATUS_LIMITS.rows }, (_, i) => "?? f" + i + "\n").join("");
    expect(inspectGitStatus(rows)).toHaveProperty("counts.untracked", GIT_STATUS_LIMITS.rows);
    expect(inspectGitStatus(rows + "?? extra")).toEqual({ error: "rows" });
  });

  it("reads real Git output with index and worktree renames, intent-to-add and quoted names", () => {
    const cwd = mkdtempSync(join(tmpdir(), "army-knife-git-status-"));
    // Git hooks can export repository and index paths for their caller.
    const nonGitEnv = Object.fromEntries(
      Object.entries(process.env).filter(([name]) => !/^GIT_/iu.test(name)),
    );
    const env = {
      ...nonGitEnv,
      GIT_CONFIG_NOSYSTEM: "1",
      GIT_CONFIG_GLOBAL: process.platform === "win32" ? "NUL" : "/dev/null",
    };
    const git = (...args: string[]) => execFileSync("git", args, { cwd, env, encoding: "utf8" });
    try {
      git("init", "--quiet", "--template=");
      git("config", "core.quotePath", "true");
      git("config", "status.renames", "true");
      for (const [name, body] of [
        [".gitignore", "ignored\n"], ["old name", "rename data\n"],
        ["working", "different source\n"], ["readded", "restore data\n"], ["both", "first\n"],
        ["move-source", "new content\n"], ["move-target", "old content\n"],
      ]) writeFileSync(join(cwd, name), body);
      git("add", ".");
      git("-c", "user.name=Test", "-c", "user.email=test@example.invalid", "-c", "commit.gpgSign=false", "commit", "--quiet", "-m", "fixture");
      git("mv", "old name", "new name");
      renameSync(join(cwd, "working"), join(cwd, "moved"));
      git("rm", "--quiet", "--cached", "readded", "move-target");
      renameSync(join(cwd, "move-source"), join(cwd, "move-target"));
      git("add", "-N", "moved", "readded", "move-target");
      writeFileSync(join(cwd, "both"), "today\n");
      git("add", "both");
      writeFileSync(join(cwd, "both"), "tomorrow\n");
      writeFileSync(join(cwd, "日本"), "");
      writeFileSync(join(cwd, "ignored"), "");
      expect(inspectGitStatus(git("status", "--porcelain=v1", "--ignored", "--untracked-files=all"))).toMatchObject({
        counts: { staged: 4, unstaged: 4, untracked: 1, ignored: 1, conflicted: 0 },
        rows: expect.arrayContaining([
          { xy: "MM", kind: "tracked", line: expect.any(Number), index: "M", worktree: "M", path: "both" },
          expect.objectContaining({ xy: " R", originalPath: "working", path: "moved" }),
          expect.objectContaining({ xy: "R ", originalPath: '"old name"', path: '"new name"' }),
          expect.objectContaining({ xy: "DA", path: "readded" }),
          expect.objectContaining({ xy: "DR", originalPath: "move-source", path: "move-target" }),
          expect.objectContaining({ xy: "??", path: String.raw`"\346\227\245\346\234\254"` }),
        ]),
      });
    } finally {
      rmSync(cwd, { recursive: true, force: true });
    }
  });
});
