import { describe, expect, it } from "vite-plus/test";
import { searchTools } from "./index";

describe("PostgreSQL NUMERIC catalog search", () => {
  it.each(["pg-numeric", "numeric scale", "decimal precision", "桁あふれ", "舍入", "溢位", "반올림"])(
    "finds the preview for %s", query => {
      expect(searchTools(query)[0]?.id).toBe("pg-numeric");
    },
  );
});
