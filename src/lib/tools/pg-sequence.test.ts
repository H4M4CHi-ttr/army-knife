import { describe, expect, it } from "vite-plus/test";
import { inspectPgSequences, PG_SEQUENCE_LIMITS, PG_SEQUENCE_SAMPLE } from "./pg-sequence";

const header = PG_SEQUENCE_SAMPLE.split("\n")[0];
const snapshot = (...records: string[]) => [header, ...records].join("\n");

describe("PostgreSQL sequence headroom", () => {
  it("sorts low headroom first and leaves missing states unknown", () => {
    expect(inspectPgSequences(PG_SEQUENCE_SAMPLE)).toEqual({
      kind: "report",
      rows: [
        { schema: "public", name: "descending_seq", boundary: { kind: "wrap", remaining: 0n, finalValue: null, restartValue: 10n } },
        { schema: "public", name: "orders_id_seq", boundary: { kind: "stop", remaining: 2n, finalValue: 9223372036854775806n } },
        { schema: "public", name: "unseen_seq", boundary: { kind: "unknown" } },
      ],
    });
  });

  it("computes both directions across the full bigint range", () => {
    const min = "-9223372036854775808";
    const max = "9223372036854775807";
    const result = inspectPgSequences(snapshot(
      `s,up,${min},${max},1,f,${min}`,
      `s,down,${min},${max},-1,t,${max}`,
      `s,large_step,${min},${max},${min},t,${max}`,
    ));
    expect(result.kind === "report" && result.rows.map(row => row.boundary)).toEqual([
      { kind: "wrap", remaining: 1n, finalValue: -1n, restartValue: BigInt(max) },
      { kind: "stop", remaining: 18446744073709551615n, finalValue: BigInt(max) },
      { kind: "wrap", remaining: 18446744073709551615n, finalValue: BigInt(min), restartValue: BigInt(max) },
    ]);
  });

  it("distinguishes wrapping, stopping and reaching the boundary exactly", () => {
    const result = inspectPgSequences(snapshot(
      "s,stop,1,10,5,f,10",
      "s,wrap,1,10,5,t,10",
      "s,reach,-10,10,-3,f,-4",
    ));
    expect(result.kind === "report" && result.rows.map(row => row.boundary)).toEqual([
      { kind: "stop", remaining: 0n, finalValue: null },
      { kind: "wrap", remaining: 0n, finalValue: null, restartValue: 1n },
      { kind: "stop", remaining: 2n, finalValue: -10n },
    ]);
  });

  it("preserves quoted identifiers, newlines, BOM and namespace distinctions", () => {
    const result = inspectPgSequences(`\uFEFF${header}\r\n"s,x","n""a\nb",1,10,1,f,9\r\nt,"n""a\nb",1,10,1,f,9\r\n`);
    expect(result.kind === "report" && result.rows.map(({ schema, name }) => [schema, name])).toEqual([
      ["s,x", 'n"a\nb'], ["t", 'n"a\nb'],
    ]);
    expect(inspectPgSequences(header + "\n")).toEqual({ kind: "report", rows: [] });
  });

  it.each([
    ",n,1,10,1,f,2",
    "s,n,1,10,0,f,2",
    "s,n,1,10,1,true,2",
    "s,n,10,10,1,f,10",
    "s,n,11,10,1,f,10",
    "s,n,1,10,1,f,11",
    "s,n,1,10,1,f,0",
    "s,n,1,10,1,f,NULL",
    "s,n,1,10,1,f,1e0",
    's,n,1,10,"1\n",f,1',
    "s,n,-9223372036854775809,10,1,f,1",
    "s,n,1,9223372036854775808,1,f,1",
    "s,n,1,10,1,f",
  ])("rejects invalid records (%s)", record => {
    expect(inspectPgSequences(snapshot("s,valid,1,10,1,f,2", record))).toEqual({ kind: "record", record: 3 });
  });

  it("rejects malformed CSV, duplicate identities and invalid encoding", () => {
    expect(inspectPgSequences("wrong,header")).toEqual({ kind: "header" });
    expect(inspectPgSequences(snapshot("s,n,1,10,1,f,2,extra"))).toEqual({ kind: "csv", record: 2 });
    expect(inspectPgSequences(snapshot('s,"n\nn",1,10,1,f,2', 's,"x'))).toEqual({ kind: "csv", record: 3 });
    expect(inspectPgSequences(snapshot("s,n,1,10,1,f,2", '"s",n,1,10,2,f,2'))).toEqual({ kind: "duplicate", record: 3 });
    expect(inspectPgSequences(snapshot("s,n\u0000,1,10,1,f,2"))).toEqual({ kind: "encoding" });
    expect(inspectPgSequences(snapshot("s,n\ud800,1,10,1,f,2"))).toEqual({ kind: "encoding" });
  });

  it("enforces the exact UTF-8 byte and record limits", () => {
    const bytePadding = PG_SEQUENCE_LIMITS.bytes - snapshot("s,n,1,2,1,f,1").length;
    const maximalName = "界".repeat(Math.floor(bytePadding / 3)) + "n".repeat(bytePadding % 3);
    const maximal = snapshot(`s,n${maximalName},1,2,1,f,1`);
    expect(inspectPgSequences(maximal).kind).toBe("report");
    expect(inspectPgSequences(maximal + "\n")).toEqual({ kind: "size" });
    const rows = Array.from({ length: PG_SEQUENCE_LIMITS.rows }, (_, i) => `s,n${i},1,2,1,f,1`);
    expect(inspectPgSequences(snapshot(...rows)).kind).toBe("report");
    expect(inspectPgSequences(snapshot(...rows, "s,extra,1,2,1,f,1"))).toEqual({ kind: "rowLimit" });
  });
});
