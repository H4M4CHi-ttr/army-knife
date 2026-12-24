import { expect, test } from "@playwright/test";
import { parsePublicAssets } from "../../scripts/public-assets";
import { messages } from "../../src/i18n/messages";

test("published A1 range crosses column Z and rejects overflow", async ({ page, request, baseURL }) => {
  const manifest = await request.get(new URL("public-assets.json", baseURL!).href, { maxRedirects: 0 });
  expect(manifest.status()).toBe(200);
  const allowed = parsePublicAssets(await manifest.text(), process.env.ARMY_KNIFE_DEPLOYED_SHA ?? process.env.GITHUB_SHA);
  const requests: URL[] = [];
  page.on("request", request => requests.push(new URL(request.url())));
  expect((await page.goto("./ja/"))?.status()).toBe(200);
  await page.getByTestId("tool-card-a1-range").click();
  await expect(page.locator("h1")).toHaveText(messages.ja["tool.a1-range.name"]);
  await expect(page).toHaveURL(/\/ja\/tools\/a1-range\/$/);
  const input = page.locator("#a1-range-input");
  const result = page.getByTestId("grid-result");
  await expect(page.getByTestId("grid-cells")).toHaveText("12");
  await input.fill("Z9:AB10");
  await expect(result).toContainText("[25, 28)");
  await expect(page.getByTestId("grid-cells")).toHaveText("6");
  await input.press("Tab");
  await expect(result.getByRole("button")).toBeFocused();
  await input.fill("XFE1");
  await expect(page.getByRole("alert")).toBeVisible();
  await expect(result).toHaveCount(0);
  for (const url of requests) {
    expect(url.origin).toBe(new URL(baseURL!).origin);
    expect(url.search).toBe("");
    expect(allowed.has(url.pathname)).toBe(true);
  }
});
