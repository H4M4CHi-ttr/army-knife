import { expect, test } from "@playwright/test";
import { parsePublicAssets } from "../../scripts/public-assets";
import { webVttMessages } from "../../src/i18n/webvtt";

test("the published WebVTT checker recomputes overlap after an edit", async ({ page, request, baseURL }) => {
  const manifest = await request.get(new URL("public-assets.json", baseURL!).href, { maxRedirects: 0 });
  expect(manifest.status()).toBe(200);
  const allowed = parsePublicAssets(await manifest.text(), process.env.ARMY_KNIFE_DEPLOYED_SHA ?? process.env.GITHUB_SHA);
  const requests: URL[] = [];
  page.on("request", request => requests.push(new URL(request.url())));
  const messages = webVttMessages.ja;
  expect((await page.goto("./ja/"))?.status()).toBe(200);
  await page.getByTestId("tool-card-webvtt").click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(messages["tool.webvtt.name"]);
  await expect(page).toHaveURL(/\/ja\/tools\/webvtt\/$/);
  await page.getByTestId("webvtt-sample").focus();
  await page.keyboard.press("Enter");
  const range = page.getByTestId("webvtt-range");
  await expect(range).toContainText("00:02.500 – 00:03.000");
  const input = page.getByRole("textbox", { name: messages["webvtt.input"] });
  await input.fill((await input.inputValue()).replace("00:02.500", "00:03.000"));
  await expect(range).toHaveCount(0);
  await expect(page.getByTestId("webvtt-report")).toContainText(messages["webvtt.none"]);
  for (const url of requests) {
    expect(url.origin).toBe(new URL(baseURL!).origin);
    expect(url.search).toBe("");
    expect(allowed.has(url.pathname)).toBe(true);
  }
});
