import { expect, test } from "@playwright/test";
import { parsePublicAssets } from "../../scripts/public-assets";
import { messages } from "../../src/i18n/messages";

test("published SQLite rowid converts both ways", async ({ page, request, baseURL }) => {
  const manifest = await request.get(new URL("public-assets.json", baseURL!).href, { maxRedirects: 0 });
  expect(manifest.status()).toBe(200);
  const allowed = parsePublicAssets(await manifest.text(), process.env.ARMY_KNIFE_DEPLOYED_SHA ?? process.env.GITHUB_SHA);
  const requests: URL[] = [];
  page.on("request", request => requests.push(new URL(request.url())));
  expect((await page.goto("./ja/"))?.status()).toBe(200);
  await page.getByTestId("tool-card-sqlite-varint").click();
  await expect(page.locator("h1")).toHaveText(messages.ja["tool.sqlite-varint.name"]);
  await expect(page).toHaveURL(/\/ja\/tools\/sqlite-varint\/$/);
  const input = page.locator("#sqlite-varint-input");
  const hex = page.locator("#sqlite-varint-hex");
  await expect(hex).toHaveValue("82 2C");
  await input.fill("72057594037927936");
  await expect(hex).toHaveValue("80 C0 80 80 80 80 80 80 00");
  await hex.fill("ff".repeat(9));
  await expect(input).toHaveValue("-1");
  await hex.fill("80");
  await expect(page.getByRole("alert")).toBeVisible();
  await expect(input).toHaveValue("");
  for (const url of requests) {
    expect(url.origin).toBe(new URL(baseURL!).origin);
    expect(url.search).toBe("");
    expect(allowed.has(url.pathname)).toBe(true);
  }
});
