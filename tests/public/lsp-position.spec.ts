import { expect, test } from "@playwright/test";
import { parsePublicAssets } from "../../scripts/public-assets";
import { lspPositionMessages } from "../../src/i18n/lsp-position";

test("published LSP position converter recomputes an edited position", async ({ page, request, baseURL }) => {
  const manifest = await request.get(new URL("public-assets.json", baseURL!).href, { maxRedirects: 0 });
  expect(manifest.status()).toBe(200);
  const allowed = parsePublicAssets(await manifest.text(), process.env.ARMY_KNIFE_DEPLOYED_SHA ?? process.env.GITHUB_SHA);
  const requests: URL[] = [];
  page.on("request", request => requests.push(new URL(request.url())));
  expect((await page.goto("./ja/"))?.status()).toBe(200);
  await page.getByTestId("tool-card-lsp-position").click();
  await expect(page.locator("h1")).toHaveText(lspPositionMessages.ja["tool.lsp-position.name"]);
  await expect(page).toHaveURL(/\/ja\/tools\/lsp-position\/$/);
  await page.getByTestId("lsp-sample").press("Enter");
  await expect(page.getByTestId("lsp-column")).toHaveText(["5", "3", "2"]);
  await page.locator("#lsp-character").fill("4");
  await expect(page.getByTestId("lsp-column")).toHaveText(["8", "4", "3"]);
  for (const url of requests) {
    expect(url.origin).toBe(new URL(baseURL!).origin);
    expect(url.search).toBe("");
    expect(allowed.has(url.pathname)).toBe(true);
  }
});
