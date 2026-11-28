import { expect, test } from "@playwright/test";
import { parsePublicAssets } from "../../scripts/public-assets";

test("published binary viewer reads and searches local bytes on the verified Pages revision", async ({ page, context, request, baseURL }) => {
  const manifest = await request.get(new URL("public-assets.json", baseURL!).href, { maxRedirects: 0 });
  expect(manifest.status()).toBe(200);
  const allowed = parsePublicAssets(await manifest.text(), process.env.ARMY_KNIFE_DEPLOYED_SHA ?? process.env.GITHUB_SHA);
  const requests: string[] = [];
  const errors: string[] = [];
  context.on("request", request => requests.push(request.url()));
  page.on("pageerror", error => errors.push(error.message));
  const response = await page.goto("./ja/tools/binary-hex/");
  expect(response?.status()).toBe(200);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Hexダンプ / バイナリビューアー");
  const bytes = Buffer.alloc(4098);
  bytes.set([0xff, 0xfe, 0xaa], 4095);
  await page.locator("#binary-hex-file").setInputFiles({
    name: "synthetic.bin", mimeType: "application/octet-stream", buffer: bytes,
  });
  await expect(page.getByTestId("binary-hex-dump")).toContainText("0x00000000");
  await page.locator("#binary-hex-search-length").fill("4098");
  await page.locator("#binary-hex-pattern").fill("FF FE AA");
  const match = page.getByTestId("binary-hex-match");
  await expect(match).toHaveText("0x00000fff");
  await match.click();
  await expect(page.getByTestId("binary-hex-dump")).toContainText("0x00000fff  FF FE AA");
  await page.reload();
  await expect(page.getByTestId("binary-hex-dump")).toHaveCount(0);
  await expect(page.getByTestId("binary-hex-matches")).toHaveCount(0);

  for (const address of requests) {
    const url = new URL(address);
    expect(url.origin).toBe(new URL(baseURL!).origin);
    expect(url.search).toBe("");
    expect(allowed.has(url.pathname)).toBe(true);
  }
  expect(errors).toEqual([]);
});
