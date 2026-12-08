import { readFile } from "node:fs/promises";
import { expect, test } from "@playwright/test";
import { parsePublicAssets } from "../../scripts/public-assets";
import { mcpToolsListMessages } from "../../src/i18n/mcp-tools-list";

for (const locale of ["en", "ja", "zh-CN", "zh-TW", "ko"] as const) {
  test(`MCP tools/list comparison in ${locale}`, async ({ page }, testInfo) => {
    const messages = mcpToolsListMessages[locale];
    expect((await page.goto(`./${locale}/tools/mcp-tools-list/`))?.status()).toBe(200);
    await expect(page.locator("h1")).toHaveText(messages["tool.mcp-tools-list.name"]);
    await expect(page.locator("#page-guide")).toContainText(messages["mcpToolsList.scope"]);
    const sample = page.getByTestId("mcp-tools-list-sample");
    await sample.focus();
    await page.keyboard.press("Enter");
    const comparison = page.getByTestId("mcp-tools-list-comparison");
    await expect(comparison).toContainText(messages["mcpToolsList.coverage"]);
    const rows = page.getByTestId("mcp-tools-list-comparison-row");
    await expect(rows).toHaveCount(3);
    await expect(rows.nth(0)).toContainText(messages["mcpToolsList.onlyB"] + ' "sector"');
    await expect(rows.nth(1)).toContainText(messages["mcpToolsList.notObservedB"]);
    await expect(rows.nth(2)).toContainText(messages["mcpToolsList.notObservedA"]);
    await expect(page.getByTestId("mcp-tools-list-pagination")).toHaveText(messages["mcpToolsList.pagination"]);
    await expect(page.getByTestId("mcp-tools-list-record-a")).not.toContainText("example-next-page");

    for (const theme of ["light", "dark"]) {
      await page.getByTestId("settings-button").click();
      await page.getByTestId(`theme-${theme}`).click();
      await page.getByTestId("settings-close").click();
      await expect(page.locator("html")).toHaveClass(theme === "dark" ? /\bdark\b/ : /^(?!.*\bdark\b)/);
      await page.evaluate(() => document.fonts.ready);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1)).toBe(true);
      if ((locale === "en" && theme === "light" && testInfo.project.name === "chromium-desktop") ||
          (locale === "ja" && theme === "dark" && testInfo.project.name === "chromium-small")) {
        await testInfo.attach(`mcp-tools-list-${locale}-${theme}`, {
          body: await page.screenshot({ fullPage: true }),
          contentType: "image/png",
        });
      }
    }
  });
}

test("keeps pasted records local and invalidates a prior comparison on rejected input", async ({ context, page, baseURL }) => {
  const assets = parsePublicAssets(await readFile("dist/public-assets.json", "utf8"));
  const marker = "SYNTHETIC_MCP_RECORD_541";
  const requests: { url: string; method: string; body: string | null; headers: Record<string, string> }[] = [];
  const unexpected: string[] = [];
  context.on("request", request => requests.push({
    url: request.url(), method: request.method(), body: request.postData(), headers: request.headers(),
  }));
  page.on("pageerror", error => unexpected.push(error.message));
  page.on("websocket", socket => unexpected.push(socket.url()));
  page.on("console", message => {
    if (message.type() === "error" || message.text().includes(marker)) unexpected.push(message.text());
  });
  expect((await page.goto("./en/"))?.status()).toBe(200);
  await page.getByTestId("tool-card-mcp-tools-list").click();
  await expect(page).toHaveURL(new URL("./en/tools/mcp-tools-list/", baseURL!).href);
  const fieldA = page.locator("#mcp-tools-list-a");
  const fieldB = page.locator("#mcp-tools-list-b");
  const recordA = page.getByTestId("mcp-tools-list-record-a");
  const comparison = page.getByTestId("mcp-tools-list-comparison");
  const longName = "long".repeat(600);
  const text = JSON.stringify({
    tools: [{
      name: "<img src=https://example.invalid/" + marker + "> " + longName,
      icons: [{ src: "https://example.invalid/icon" }],
      inputSchema: { type: "object", $ref: "https://example.invalid/schema", required: [longName] },
    }],
    nextCursor: marker + "_CURSOR",
  });
  await fieldA.fill(text);
  await expect(recordA).toContainText(marker);
  await expect(recordA).not.toContainText(marker + "_CURSOR");
  await expect(recordA.locator("img")).toHaveCount(0);
  await expect(comparison).toHaveCount(0);

  await fieldB.fill('{"tools":[]}');
  await expect(comparison).toContainText(mcpToolsListMessages.en["mcpToolsList.notObservedB"]);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1)).toBe(true);
  await fieldB.evaluate((field: HTMLTextAreaElement) => {
    field.select();
    const event = new Event("paste", { bubbles: true, cancelable: true });
    const text = "\r\n".repeat(8192) + " ";
    Object.defineProperty(event, "clipboardData", { value: { getData: () => text } });
    field.dispatchEvent(event);
  });
  await expect(fieldB).toHaveValue('{"tools":[]}');
  await expect(fieldB).toHaveAttribute("aria-invalid", "true");
  await expect(page.getByRole("alert")).toHaveText(mcpToolsListMessages.en["mcpToolsList.INPUT_TOO_LARGE"]);
  await expect(comparison).toHaveCount(0);
  await expect(recordA).toBeVisible();
  await fieldB.fill('{"tools": []}');
  await expect(comparison).toBeVisible();
  expect(await page.evaluate(() => JSON.stringify([localStorage, sessionStorage, location.href]))).not.toContain(marker);
  await page.reload();
  await expect(fieldA).toHaveValue("");
  await expect(fieldB).toHaveValue("");
  await expect(comparison).toHaveCount(0);

  for (const request of requests) {
    const url = new URL(request.url);
    expect(url.origin).toBe(new URL(baseURL!).origin);
    expect(url.search).toBe("");
    expect(assets.has(url.pathname)).toBe(true);
    expect(request.method).toBe("GET");
    expect(request.body).toBeNull();
  }
  expect(JSON.stringify(requests)).not.toContain(marker);
  expect(unexpected).toEqual([]);
});
