import { expect, test } from "@playwright/test";
import { parsePublicAssets } from "../../scripts/public-assets";
import { mcpToolsListMessages } from "../../src/i18n/mcp-tools-list";

test("the deployed MCP inspector compares captures and recomputes an edited record", async ({ page, request, baseURL }) => {
  const manifest = await request.get(new URL("public-assets.json", baseURL!).href, { maxRedirects: 0 });
  expect(manifest.status()).toBe(200);
  const allowed = parsePublicAssets(await manifest.text(), process.env.ARMY_KNIFE_DEPLOYED_SHA ?? process.env.GITHUB_SHA);
  const observed: URL[] = [];
  page.on("request", request => observed.push(new URL(request.url())));
  expect((await page.goto("./ja/tools/mcp-tools-list/"))?.status()).toBe(200);
  const messages = mcpToolsListMessages.ja;
  await expect(page.locator("h1")).toHaveText(messages["tool.mcp-tools-list.name"]);
  await page.getByTestId("mcp-tools-list-sample").focus();
  await page.keyboard.press("Enter");
  const comparison = page.getByTestId("mcp-tools-list-comparison");
  await expect(comparison).toContainText(messages["mcpToolsList.onlyB"] + ' "sector"');
  await expect(comparison).toContainText(messages["mcpToolsList.notObservedB"]);
  await expect(page.getByTestId("mcp-tools-list-pagination")).toHaveText(messages["mcpToolsList.pagination"]);
  await page.locator("#mcp-tools-list-b").fill('{"tools":[]}');
  await expect(comparison).not.toContainText('"sector"');
  await expect(page.getByTestId("mcp-tools-list-comparison-row")).toHaveCount(2);
  for (const url of observed) {
    expect(url.origin).toBe(new URL(baseURL!).origin);
    expect(url.search).toBe("");
    expect(allowed.has(url.pathname)).toBe(true);
  }
});
