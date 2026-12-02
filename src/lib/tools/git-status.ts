export const GIT_STATUS_LIMITS = { bytes: 32 * 1024, rows: 200 } as const;

export const GIT_STATUS_SAMPLE = [
  "MM src/app.ts",
  "A  tests/app.test.ts",
  'R  "old -> notes.md" -> "release notes.md"',
  "UU src/config.ts",
  "?? scratch/",
  "!! build/",
].join("\n");

export const GIT_STATUS_COUNTS = ["staged", "unstaged", "untracked", "ignored", "conflicted"] as const;
type StatusCounts = Record<(typeof GIT_STATUS_COUNTS)[number], number>;

const conflictCodes = ["DD", "AU", "UD", "UA", "DU", "AA", "UU"] as const;
type ConflictCode = (typeof conflictCodes)[number];
const conflicts = new Set<string>(conflictCodes);

type Change = " " | "M" | "T" | "A" | "D" | "R" | "C";
type StatusEntry =
  | { kind: "tracked"; xy: string; index: Change; worktree: Change }
  | { kind: "conflicted"; xy: ConflictCode }
  | { kind: "untracked"; xy: "??" }
  | { kind: "ignored"; xy: "!!" };
type StatusRow = StatusEntry & { line: number; path: string; originalPath?: string };

export type GitStatusInspection =
  | { counts: StatusCounts; rows: StatusRow[] }
  | { error: "bytes" | "rows" | "nul" }
  | { error: "line"; line: number };

const encoder = new TextEncoder();
const worktreeByIndex: Readonly<Partial<Record<string, string>>> = {
  " ": "MTADRC",
  M: " MTD",
  T: " MTD",
  A: " MTD",
  // Removing an index entry and re-adding it with git add -N can produce
  // DA or a worktree rename/copy into that path.
  D: " ARC",
  R: " MTD",
  C: " MTD",
};

function parseCode(xy: string): StatusEntry | undefined {
  if (xy === "??") return { kind: "untracked", xy };
  if (xy === "!!") return { kind: "ignored", xy };
  if (conflicts.has(xy)) return { kind: "conflicted", xy: xy as ConflictCode };
  const [index, worktree] = xy;
  if (!worktreeByIndex[index]?.includes(worktree)) return undefined;
  return { kind: "tracked", xy, index: index as Change, worktree: worktree as Change };
}

// Git emits C-style escapes for quotes, backslashes and unusual bytes, and
// quotes paths containing spaces. An arrow can occur inside a quoted path.
const pathToken = String.raw`(?:"(?:[^"\\]|\\(?:[abfnrtv"\\]|[0-3][0-7]{2}))+"|[^ "\\]+)`;
const singlePath = new RegExp(`^(${pathToken})$`, "u");
const movedPaths = new RegExp(`^(${pathToken}) -> (${pathToken})$`, "u");

export function exceedsGitStatusBytes(raw: string): boolean {
  return raw.length > GIT_STATUS_LIMITS.bytes || encoder.encode(raw).length > GIT_STATUS_LIMITS.bytes;
}

export function inspectGitStatus(raw: string): GitStatusInspection {
  if (exceedsGitStatusBytes(raw)) return { error: "bytes" };
  if (raw.includes("\0")) return { error: "nul" };
  const counts: StatusCounts = { staged: 0, unstaged: 0, untracked: 0, ignored: 0, conflicted: 0 };
  const rows: StatusRow[] = [];
  if (!raw) return { counts, rows };

  const lines = raw.split(/\r?\n/u);
  if (lines.at(-1) === "") lines.pop();
  if (lines.length > GIT_STATUS_LIMITS.rows) return { error: "rows" };

  for (const [offset, text] of lines.entries()) {
    const line = offset + 1;
    // Raw C0 controls and DEL do not occur in Git-rendered paths.
    if (text[2] !== " " || Array.from(text).some(character => character < " " || character === "\x7f")) {
      return { error: "line", line };
    }
    const entry = parseCode(text.slice(0, 2));
    if (!entry) return { error: "line", line };
    const moves = entry.kind === "tracked" && /[RC]/u.test(entry.xy);
    const paths = (moves ? movedPaths : singlePath).exec(text.slice(3));
    if (!paths) return { error: "line", line };

    rows.push(moves
      ? { ...entry, line, originalPath: paths[1], path: paths[2] }
      : { ...entry, line, path: paths[1] });
    if (entry.kind === "tracked") {
      if (entry.index !== " ") counts.staged++;
      if (entry.worktree !== " ") counts.unstaged++;
    } else {
      counts[entry.kind]++;
    }
  }
  return { counts, rows };
}
