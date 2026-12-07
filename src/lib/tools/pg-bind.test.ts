import { describe, expect, it } from "vite-plus/test";
import { inspectPgBind, PG_BIND_SAMPLE, PG_BIND_SAMPLE_COUNT } from "./pg-bind";

describe("PostgreSQL positional bind scan", () => {
  it("reports first-seen rows and full reference order without values", () => {
    expect(inspectPgBind(PG_BIND_SAMPLE, PG_BIND_SAMPLE_COUNT)).toEqual({
      order: [3, 1, 3, 5],
      rows: [
        { position: 3, occurrences: 2, supplied: true },
        { position: 1, occurrences: 1, supplied: true },
        { position: 5, occurrences: 1, supplied: false },
        { position: 2, occurrences: 0, supplied: true },
        { position: 4, occurrences: 0, supplied: true },
      ],
    });
  });

  it("skips quoted literals and identifiers, nested comments and matching dollar tags", () => {
    const sql = `SELECT '$9 '' $8', "$7 "" $6", $$ $5 $$, $標$ $other$ $4 $標$,
      a$9, 標$8, /* $7 /* $6 */ $5 */ $01, -- $8\r\n $2::int[], data ? 'flag', :client`;
    expect(inspectPgBind(sql, "2")).toMatchObject({ order: [1, 2] });
  });

  it("handles escaped quotes and escape-string continuation", () => {
    const sql = String.raw`SELECT E'\' $8', E'x' -- $9
      '\' $7', '\', $1`;
    expect(inspectPgBind(sql, "1")).toMatchObject({ order: [1] });
  });

  it("rejects malformed input atomically", () => {
    for (const sql of ["$1, '", '$1, "', "$1 /* /* */", "$1, $x$ $X$", "E'\\"]) {
      expect(inspectPgBind(sql, "1")).toBe("unclosed");
    }
    for (const sql of ["$0", "$129", "$2oops", "$3漢", "$99999999999999999999999999"]) {
      expect(inspectPgBind(sql, "1")).toBe("position");
    }
    for (const count of ["", "-1", "129", "1.0", "1e1", " 1", "1\n"]) {
      expect(inspectPgBind("$1", count)).toBe("count");
    }
    expect(inspectPgBind("SELECT '\0'", "0")).toBe("character");
    expect(inspectPgBind("\uD800", "0")).toBe("character");
  });

  it("enforces exact byte and result bounds", () => {
    const exact = "--" + "界".repeat(2730);
    expect(inspectPgBind(exact, "0")).toEqual({ order: [], rows: [] });
    expect(inspectPgBind(exact + " ", "0")).toBe("size");
    expect(inspectPgBind("$128, ".repeat(256), "128")).toMatchObject({
      rows: expect.arrayContaining([{ position: 128, occurrences: 256, supplied: true }]),
    });
    expect(inspectPgBind("$128, ".repeat(257), "128")).toBe("references");
  });
});
