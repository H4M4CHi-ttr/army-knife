import { describe, expect, it } from "vite-plus/test";
import { searchTools } from "./index";

describe("frame timecode catalog search", () => {
  it.each(["timecode", "59.94 DF", "フレーム番号", "ドロップフレーム", "帧号", "影格編號", "타임코드"])(
    "finds the converter for %s", query => {
      expect(searchTools(query)[0]?.id).toBe("frame-timecode");
    },
  );
});
