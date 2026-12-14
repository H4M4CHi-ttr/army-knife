import { expect, test } from "@playwright/test";
import { parsePublicAssets } from "../../scripts/public-assets";
import { gitMailmapMessages } from "../../src/i18n/git-mailmap";

test("published Git mailmap preview falls back after removing a specific rule", async ({ page, request, baseURL }) => {
  const manifest = await request.get(new URL("public-assets.json", baseURL!).href, { maxRedirects: 0 });
  expect(manifest.status()).toBe(200);
  const allowed = parsePublicAssets(await manifest.text(), process.env.ARMY_KNIFE_DEPLOYED_SHA ?? process.env.GITHUB_SHA);
  const requests: URL[] = [];
  page.on("request", request => requests.push(new URL(request.url())));
  expect((await page.goto("./ja/"))?.status()).toBe(200);
  await page.getByTestId("tool-card-git-mailmap").click();
  await expect(page.locator("h1")).toHaveText(gitMailmapMessages.ja["tool.git-mailmap.name"]);
  await expect(page).toHaveURL(/\/ja\/tools\/git-mailmap\/$/);
  await page.getByTestId("mailmap-sample").press("Enter");
  const first = page.getByTestId("mailmap-after").first();
  await expect(first).toHaveText("Ren Ito <ren@example.test>");
  const rules = page.locator("#git-mailmap-input");
  await rules.fill((await rules.inputValue()).split("\n")[0]);
  await expect(first).toHaveText("Mira Chen <mira@example.test>");
  for (const url of requests) {
    expect(url.origin).toBe(new URL(baseURL!).origin);
    expect(url.search).toBe("");
    expect(allowed.has(url.pathname)).toBe(true);
  }
});
