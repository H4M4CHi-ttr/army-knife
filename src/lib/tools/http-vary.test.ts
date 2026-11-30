import { describe, expect, it } from "vite-plus/test";
import { compareHttpVary, HTTP_VARY_LIMITS } from "./http-vary";

describe("recorded HTTP Vary comparison", () => {
  it("follows only nominated field names, in first-seen order, and deduplicates case-insensitively", () => {
    expect(compareHttpVary(
      "Vary: X-Flavor, ACCEPT-LANGUAGE,, x-flavor\r\nvArY: X-Absent\r\n",
      "Other: ignored\r\naccept-language: en\r\nX-FLAVOR: \tBlue\t\r\n",
      "x-flavor: Blue\nAccept-Language: EN\nOther: different\n\n",
    )).toEqual({
      outcome: "match",
      fields: [
        { name: "x-flavor", result: "match", reason: "literal", originalLines: 1, laterLines: 1 },
        { name: "accept-language", result: "match", reason: "list-match", originalLines: 1, laterLines: 1 },
        { name: "x-absent", result: "match", reason: "both-absent", originalLines: 0, laterLines: 0 },
      ],
    });
  });

  it("distinguishes no nominated fields, wildcard, and a literal asterisk in a field name", () => {
    for (const vary of ["", "Vary:", ", ,"]) {
      expect(compareHttpVary(vary, "", "")).toEqual({ outcome: "no-fields", fields: [] });
    }
    expect(compareHttpVary("Accept, *", "Accept: text/plain", "Accept: text/plain"))
      .toEqual({ outcome: "wildcard", fields: [] });
    expect(compareHttpVary("foo*", "", "").outcome).toBe("match");
  });

  it("distinguishes an absent field from a present empty field, in either direction", () => {
    const empty = "Accept-Encoding: \t";
    expect(compareHttpVary("Accept-Encoding", empty, "").fields[0]).toMatchObject({
      result: "different", reason: "later-absent", originalLines: 1, laterLines: 0,
    });
    expect(compareHttpVary("Accept-Encoding", "", empty).fields[0]).toMatchObject({
      result: "different", reason: "original-absent", originalLines: 0, laterLines: 1,
    });
    expect(compareHttpVary("Accept-Encoding", empty, empty).outcome).toBe("match");
  });

  it("combines supported list lines in order, ignoring permitted whitespace, case and qvalue spelling", () => {
    const original = "Accept-Encoding: GZIP\nAccept-Encoding: , br ; Q=0.50\nAccept-Language: EN-us, fr;q=1.000";
    const later = "accept-language: en-US\naccept-language:\tFR\naccept-encoding: gzip;q=1.,br;q=0.5";
    expect(compareHttpVary("Accept-Encoding,Accept-Language", original, later)).toMatchObject({
      outcome: "match",
      fields: [
        { name: "accept-encoding", reason: "list-match", originalLines: 2, laterLines: 1 },
        { name: "accept-language", reason: "list-match", originalLines: 1, laterLines: 2 },
      ],
    });
  });

  it("reports an exact list difference regardless of another incomparable field", () => {
    expect(compareHttpVary("Accept-Encoding, X-Mode", "Accept-Encoding: gzip\nX-Mode: A", "Accept-Encoding: br\nX-Mode: a"))
      .toMatchObject({ outcome: "different", fields: [
        { result: "different", reason: "list-difference" },
        { result: "uncertain", reason: "value-semantics" },
      ] });
  });

  it.each([
    ["Accept-Language", "en, fr", "fr, en", "list-order"],
    ["Accept-Encoding", "gzip, br", "br, gzip", "list-order"],
    ["Accept-Encoding", "gzip, GZIP", "gzip, GZIP", "list-syntax"],
    ["Accept-Encoding", "gzip;q=.5", "gzip;q=.5", "list-syntax"],
    ["Accept-Language", "en_us", "en_us", "list-syntax"],
    ["Accept-Encoding", "gzip, *", "*", "value-semantics"],
    ["Accept-Encoding", "x-gzip", "gzip", "value-semantics"],
    ["Accept-Language", "en, en-US", "en", "value-semantics"],
    ["Accept-Encoding", "gzip;q=0", "", "value-semantics"],
    ["Accept", 'text/plain; x="a, b"', 'text/plain; x="a,b"', "value-semantics"],
    ["X-Mode", "Blue", "blue", "value-semantics"],
  ])("conservatively handles %s (%s vs %s)", (name, a, b, reason) => {
    expect(compareHttpVary(name, `${name}: ${a}`, `${name}: ${b}`)).toMatchObject({
      outcome: "uncertain", fields: [{ reason }],
    });
  });

  it("preserves duplicate unmodeled fields without treating them as a comma list", () => {
    expect(compareHttpVary("Cookie", "Cookie: a=1\nCookie: b=2", "Cookie: a=1, b=2")).toMatchObject({
      outcome: "uncertain", fields: [{ reason: "repeated-field", originalLines: 2, laterLines: 1 }],
    });
  });

  it("validates header-block grammar and never includes raw values in results or errors", () => {
    const marker = "SYNTHETIC_VALUE";
    for (const block of [
      `X: ${marker}\r`, `X: ${marker}\u0000`, `X: ${marker}\u007f`, `X: ${marker}\u2028`,
      `GET / HTTP/1.1\nX: ${marker}`, ` X: ${marker}`, `X : ${marker}`,
      `X: a\n\nX: ${marker}`, `X: a\n\n\n`, `X: ${marker}\n\tfolded`,
    ]) {
      expect(() => compareHttpVary("X", block, "")).toThrow(/^HTTP_VARY_ORIGINAL$/);
      expect(() => compareHttpVary("*", "", block)).toThrow(/^HTTP_VARY_LATER$/);
    }
    for (const vary of ["Bad Field", "Vary: *, ?bad", "Vary: X\nOther: Y", "X\nY", "Vary: X\r"]) {
      expect(() => compareHttpVary(vary, "", "")).toThrow(/^HTTP_VARY_SYNTAX$/);
    }
    const input = `X: ${marker}<a href="https://example.invalid">é</a>`;
    expect(JSON.stringify(compareHttpVary("X", input, input))).not.toContain(marker);
  });

  it("bounds raw UTF-8 bytes, header lines and comma positions", () => {
    const { varyBytes, requestBytes, requestLines, varySlots } = HTTP_VARY_LIMITS;
    const vary = "X".repeat(varyBytes);
    const block = "X:" + "é".repeat((requestBytes - 2) / 2);
    expect(compareHttpVary(vary, block, block).outcome).toBe("match");
    for (const [a, b, c] of [[vary + "X", "", ""], ["X", block + "X", ""], ["X", "", block + "X"]] as const) {
      expect(() => compareHttpVary(a, b, c)).toThrow(expect.objectContaining({ code: "INPUT_TOO_LARGE" }));
    }
    const lines = "X: a\r\n".repeat(requestLines);
    expect(compareHttpVary("Y", lines + "\r\n", "").outcome).toBe("match");
    expect(() => compareHttpVary("Y", lines + "X: a", "")).toThrow(/^HTTP_VARY_ORIGINAL_LINES$/);
    expect(() => compareHttpVary("Y", "", lines + "X: a")).toThrow(/^HTTP_VARY_LATER_LINES$/);
    const repeated = "X,".repeat(varySlots - 1) + "X";
    expect(compareHttpVary(repeated, "", "").fields).toHaveLength(1);
    expect(() => compareHttpVary(repeated + ",", "", "")).toThrow(/^HTTP_VARY_SLOTS$/);
  });
});
