import { readFile } from "node:fs/promises";
import { expect, test, type Locator } from "@playwright/test";
import { parsePublicAssets } from "../../scripts/public-assets";
import { gitStatusMessages } from "../../src/i18n/git-status";
import { GIT_STATUS_LIMITS, GIT_STATUS_SAMPLE } from "../../src/lib/tools/git-status";

for (const locale of ["en", "ja", "zh-CN", "zh-TW", "ko"] as const) {
  test(`inspects Git status by keyboard in both themes in ${locale}`, async ({ page }, testInfo) => {
    const response = await page.goto(`./${locale}/tools/git-status/`);
    expect(response?.status()).toBe(200);
    const m = gitStatusMessages[locale];
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(m["tool.git-status.name"]);
    await expect(page.locator("#page-guide")).toHaveAttribute("data-locale", locale);
    await expect(page.locator("#page-guide")).toContainText(m["gitStatus.format"]);
    await expect(page.locator("#page-guide")).toContainText(m["gitStatus.limits"]);
    const editor = page.getByRole("textbox", { name: m["gitStatus.input"] });
    await page.getByTestId("git-status-sample").focus();
    await page.keyboard.press("Enter");
    await expect(editor).toHaveValue(GIT_STATUS_SAMPLE);
    const rows = page.getByTestId("git-status-row");
    await expect(rows).toHaveCount(6);
    await expect(rows.first()).toContainText(m["gitStatus.change.M"]);
    await expect(rows.nth(3)).toContainText(m["gitStatus.conflict.UU"]);
    await expect(page.getByTestId("git-status-original")).toHaveText('"old -> notes.md"');
    await expect(page.getByTestId("git-status-path").nth(2)).toHaveText('"release notes.md"');
    for (const [key, count] of Object.entries({ staged: 3, unstaged: 1, untracked: 1, ignored: 1, conflicted: 1 })) {
      await expect(page.getByTestId("git-status-count-" + key)).toHaveText(String(count));
    }

    for (const theme of ["light", "dark"] as const) {
      await page.getByTestId("settings-button").click();
      await page.getByTestId(`theme-${theme}`).click();
      await page.getByTestId("settings-close").click();
      await expect(page.locator("html")).toHaveClass(theme === "dark" ? /\bdark\b/ : /^(?!.*\bdark\b)/);
      await page.evaluate(() => document.fonts.ready);
      expect(await page.evaluate(() =>
        document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1,
      )).toBe(true);
      const desktop = testInfo.project.name === "chromium-desktop" && locale === "en" && theme === "light";
      const mobile = testInfo.project.name === "chromium-small" && locale === "ja" && theme === "dark";
      if (desktop || mobile) {
        await testInfo.attach(`git-status-${locale}-${theme}`, {
          body: await page.screenshot({ fullPage: true }), contentType: "image/png",
        });
      }
    }
    await page.getByTestId("git-status-clear").focus();
    await page.keyboard.press("Enter");
    await expect(editor).toHaveValue("");
    await expect(page.getByTestId("git-status-result")).toHaveCount(0);
  });
}

function pasteRaw(editor: Locator, value: string) {
  return editor.evaluate((field: HTMLTextAreaElement, text) => {
    field.select();
    const event = new Event("paste", { bubbles: true, cancelable: true });
    Object.defineProperty(event, "clipboardData", { value: { getData: () => text } });
    return !field.dispatchEvent(event);
  }, value);
}

test("checks raw CRLF byte bounds and drops stale results for unsupported formats or excess rows", async ({ page }) => {
  await page.goto("./en/tools/git-status/");
  const editor = page.locator("#git-status-input");
  const result = page.getByTestId("git-status-result");
  const alerts = page.getByRole("alert");
  const exact = "?? " + "é".repeat((GIT_STATUS_LIMITS.bytes - 6) / 2) + "a\r\n";
  await editor.fill(" M before");
  expect(await pasteRaw(editor, exact + "x")).toBe(true);
  await expect(alerts).toContainText("exceeds");
  await expect(result).toHaveCount(0);
  expect(await pasteRaw(editor, exact)).toBe(true);
  await expect(page.getByTestId("git-status-count-untracked")).toHaveText("1");
  await expect(editor).toHaveValue(exact.replace("\r\n", "\n"));
  await expect(editor).toBeEditable();
  expect(await pasteRaw(editor, " M valid\r\n## main")).toBe(true);
  await expect(alerts).toContainText("Line 2");
  await expect(editor).toHaveAttribute("aria-invalid", "true");
  await expect(editor).toHaveAttribute("aria-describedby", /git-status-error/u);
  await expect(result).toHaveCount(0);
  await editor.press("Shift+Home");
  await editor.press("Backspace");
  await expect(editor).toHaveValue(" M valid\n");
  await expect(editor).toHaveAttribute("aria-invalid", "false");
  await expect(page.getByTestId("git-status-count-unstaged")).toHaveText("1");

  expect(await pasteRaw(editor, "?? bad\rbreak")).toBe(true);
  await expect(alerts).toContainText("standalone carriage return");
  await expect(editor).toHaveValue(" M valid\n");
  await expect(result).toHaveCount(0);
  await editor.fill(" M valid\n## main");
  await expect(alerts).toContainText("Line 2");
  await expect(result).toHaveCount(0);
  const rows = "?? file\n".repeat(GIT_STATUS_LIMITS.rows);
  await editor.fill(rows);
  await expect(page.getByTestId("git-status-row")).toHaveCount(GIT_STATUS_LIMITS.rows);
  await editor.fill(rows + "?? excess");
  await expect(alerts).toContainText("200 entries");
  await expect(result).toHaveCount(0);
  expect(await pasteRaw(editor, "?? example.txt\0\r\n")).toBe(true);
  await expect(alerts).toContainText("NUL-delimited");
  await expect(result).toHaveCount(0);
  await editor.fill("?? fixed");
  await expect(page.getByTestId("git-status-count-untracked")).toHaveText("1");
});

test("renders literal path text and keeps it out of requests, URLs and browser storage", async ({ page, context, baseURL }) => {
  const allowed = parsePublicAssets(await readFile("dist/public-assets.json", "utf8"));
  const marker = "SYNTHETIC_GIT_STATUS_PATH_4927";
  const requests: { url: string; method: string; headers: Record<string, string>; body: string | null }[] = [];
  const diagnostics: string[] = [];
  context.on("request", request => requests.push({
    url: request.url(), method: request.method(), headers: request.headers(), body: request.postData(),
  }));
  page.on("pageerror", error => diagnostics.push(error.message));
  page.on("console", message => {
    if (message.type() === "error" || message.text().includes(marker)) diagnostics.push(message.text());
  });
  page.on("websocket", socket => diagnostics.push(socket.url()));
  page.on("download", download => diagnostics.push(download.suggestedFilename()));

  await page.goto("./en/tools/git-status/");
  const editor = page.locator("#git-status-input");
  const result = page.getByTestId("git-status-result");
  const synthetic = String.raw`"<img src=\"https://example.invalid/${marker}\">"`;
  await editor.fill("?? " + synthetic);
  await expect(page.getByTestId("git-status-path")).toHaveText(synthetic);
  await expect(result.locator("img")).toHaveCount(0);
  const state = await page.evaluate(async () => ({
    local: { ...localStorage }, session: { ...sessionStorage }, url: location.href, cookie: document.cookie,
    databases: await indexedDB.databases(), caches: await caches.keys(),
  }));
  expect(Object.keys(state.local).filter(key => key !== "army-knife:preferences:v1")).toEqual([]);
  expect(state.session).toEqual({});
  expect(state.databases).toEqual([]);
  expect(state.caches).toEqual([]);
  expect(JSON.stringify(state)).not.toContain(marker);

  await page.reload();
  await expect(editor).toHaveValue("");
  await editor.fill("?? " + synthetic);
  await expect(result).toBeVisible();
  await page.locator(".back-link").click();
  await page.getByTestId("tool-card-git-status").click();
  await expect(editor).toHaveValue("");
  await expect(result).toHaveCount(0);
  for (const request of requests) {
    const url = new URL(request.url);
    expect(url.origin).toBe(new URL(baseURL!).origin);
    expect(url.search).toBe("");
    expect(allowed.has(url.pathname)).toBe(true);
    expect(request.method).toBe("GET");
    expect(request.body).toBeNull();
  }
  expect(JSON.stringify(requests)).not.toContain(marker);
  expect(diagnostics).toEqual([]);
});
