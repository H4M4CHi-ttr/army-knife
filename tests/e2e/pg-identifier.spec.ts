import { readFile } from "node:fs/promises";
import { expect, test, type Locator } from "@playwright/test";
import { parsePublicAssets } from "../../scripts/public-assets";
import { pgIdentifierMessages } from "../../src/i18n/pg-identifier";
import { PG_IDENTIFIER_SAMPLE } from "../../src/lib/tools/pg-identifier-sample";

const route = "pg-identifier";
const english = pgIdentifierMessages.en;
const marker = "SYNTHETIC_PG_IDENTIFIER_PRIVATE_5048";

for (const locale of ["en", "ja", "zh-CN", "zh-TW", "ko"] as const) {
  test(`identifier preview, keyboard and themes in ${locale}`, async ({ page }, testInfo) => {
    const messages = pgIdentifierMessages[locale];
    const response = await page.goto(`./${locale}/tools/${route}/`);
    expect(response?.status()).toBe(200);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(messages["tool.pg-identifier.name"]);
    await expect(page.locator("#page-guide")).toHaveAttribute("data-locale", locale);
    await expect(page.locator("#page-guide")).toContainText(messages["pgIdentifier.scope"]);
    const editor = page.getByRole("textbox", { name: messages["pgIdentifier.names"] });
    const mode = page.getByRole("combobox", { name: messages["pgIdentifier.mode"] });
    await expect(editor).toHaveValue("");
    await page.getByTestId("pg-identifier-sample").focus();
    await page.keyboard.press("Enter");
    await expect(editor).toHaveValue(PG_IDENTIFIER_SAMPLE);
    const rows = page.getByTestId("pg-identifier-row");
    const groups = page.getByTestId("pg-identifier-group");
    await expect(rows).toHaveCount(4);
    await expect(rows.first()).toContainText(messages["pgIdentifier.truncated"]);
    await expect(groups).toHaveCount(1);
    await expect(groups.first()).toContainText(messages["pgIdentifier.groupLines"].replace("{lines}", "1, 2"));

    for (const theme of ["light", "dark"] as const) {
      await page.getByTestId("settings-button").click();
      await page.getByTestId(`theme-${theme}`).click();
      await page.getByTestId("settings-close").click();
      await expect(page.locator("html")).toHaveClass(theme === "dark" ? /\bdark\b/ : /^(?!.*\bdark\b)/);
      await page.evaluate(() => document.fonts.ready);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1)).toBe(true);
      const desktop = locale === "en" && theme === "light" && testInfo.project.name === "chromium-desktop";
      const small = locale === "ja" && theme === "dark" && testInfo.project.name === "chromium-small";
      if (desktop || small) {
        await page.evaluate(() => {
          if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
          window.scrollTo(0, 0);
        });
        const name = `pg-identifier-${locale}-${theme}-${desktop ? "desktop" : "small"}`;
        const path = process.env.ARMY_KNIFE_CAPTURE_SCREENSHOTS === "1" ? `docs/screenshots/${name}.png` : undefined;
        await testInfo.attach(name, { body: await page.screenshot({ fullPage: true, animations: "disabled", path }), contentType: "image/png" });
      }
    }

    await mode.focus();
    await page.keyboard.press("End");
    await page.keyboard.press("Enter");
    await expect(mode).toHaveValue("fold-ascii");
    await expect(groups).toHaveCount(1);
    await expect(groups.first()).toContainText('"orders"');
    await expect(groups.first()).toContainText(messages["pgIdentifier.groupLines"].replace("{lines}", "3, 4"));
    await expect(page.getByTestId("pg-identifier-incomplete")).toHaveText(messages["pgIdentifier.incomplete"].replace("{count}", "2"));
    await page.getByTestId("pg-identifier-clear").focus();
    await page.keyboard.press("Enter");
    await expect(editor).toHaveValue("");
    await expect(mode).toHaveValue("preserve");
    await expect(rows).toHaveCount(0);
  });
}

async function paste(editor: Locator, text: string, start = 0, end?: number) {
  return editor.evaluate((field: HTMLTextAreaElement, { text, start, end }) => {
    field.setSelectionRange(start, end ?? field.value.length);
    const event = new Event("paste", { bubbles: true, cancelable: true });
    Object.defineProperty(event, "clipboardData", { value: { getData: () => text } });
    return field.dispatchEvent(event);
  }, { text, start, end });
}

test("keeps line numbers, accepts exact limits, and recovers after rejected edits", async ({ page }) => {
  await page.goto(`./en/tools/${route}/`);
  const editor = page.locator("#pg-identifier-input");
  const rows = page.getByTestId("pg-identifier-row");
  const rowErrors = page.getByTestId("pg-identifier-row-error");
  const alert = page.getByRole("alert");
  await editor.fill("first tail");
  expect(await paste(editor, 'A\r\n\r\n " B" ', 6, 10)).toBe(false);
  await expect(editor).toHaveValue('first A\n\n " B" ');
  await expect(rows).toHaveCount(2);
  await expect(rows.last()).toHaveAttribute("data-line", "3");
  await expect(rows.last().getByTestId("pg-identifier-preview")).toHaveText('" \\" B\\" "');

  expect(await paste(editor, "a\rb")).toBe(false);
  await expect(alert).toHaveText(english["pgIdentifier.bareCr"]);
  await expect(rows).toHaveCount(0);
  await expect(editor).toHaveValue('first A\n\n " B" ');
  await page.locator("#pg-identifier-mode").selectOption("fold-ascii");
  await expect(alert).toHaveText(english["pgIdentifier.bareCr"]);
  await expect(rows).toHaveCount(0);
  await page.locator("#pg-identifier-mode").selectOption("preserve");
  await editor.fill("a");
  await expect(rows).toHaveCount(1);
  await expect(alert).toHaveCount(0);

  const exact = ("界".repeat(170) + "\r\n").repeat(16);
  expect(await paste(editor, exact)).toBe(false);
  await expect(rows).toHaveCount(16);
  expect(await paste(editor, exact + "a")).toBe(false);
  await expect(alert).toHaveText(english["pgIdentifier.inputBytes"]);
  await expect(rows).toHaveCount(0);
  await editor.fill("a\n".repeat(64));
  await expect(rows).toHaveCount(64);
  await editor.fill("a\n".repeat(64) + "a");
  await expect(alert).toHaveText(english["pgIdentifier.lines"]);
  await expect(rows).toHaveCount(0);
  await editor.fill("é".repeat(256) + "\n" + "é".repeat(256) + "a\n" + " \n");
  await expect(rows).toHaveCount(3);
  await expect(rowErrors).toHaveText([english["pgIdentifier.lineBytes"]]);
  await expect(rows.first()).toContainText("512");
  await expect(rows.last().getByTestId("pg-identifier-preview")).toHaveText('" "');
  await expect(page.getByTestId("pg-identifier-incomplete")).toContainText("1");
});

test("keeps name data in memory and restricts requests to exact production assets", async ({ page, context, baseURL }) => {
  const allowed = parsePublicAssets(await readFile("dist/public-assets.json", "utf8"));
  const requests: { url: string; method: string; headers: Record<string, string>; body: string | null }[] = [];
  const diagnostics: string[] = [];
  await page.addInitScript(() => {
    document.addEventListener("securitypolicyviolation", event => console.error(event.violatedDirective));
  });
  context.on("request", request => requests.push({
    url: request.url(), method: request.method(), headers: request.headers(), body: request.postData(),
  }));
  page.on("pageerror", error => diagnostics.push(error.message));
  page.on("console", message => {
    if (message.type() === "error" || message.text().includes(marker)) diagnostics.push(message.text());
  });
  page.on("websocket", socket => diagnostics.push(socket.url()));
  page.on("download", download => diagnostics.push(download.suggestedFilename()));
  await page.goto(`./en/tools/${route}/`);

  const editor = page.locator("#pg-identifier-input");
  const result = page.getByTestId("pg-identifier-result");
  const text = `<img src="https://example.invalid/${marker}">\u202E`;
  await editor.fill(text);
  await expect(result).toContainText("\\u{202E}");
  await expect(result).toContainText(marker);
  await expect(result.locator("img, script")).toHaveCount(0);
  await expect(page.locator("#main-content input[type=file], #main-content .output-actions")).toHaveCount(0);
  const dropWasCancelled = await editor.evaluate((field: HTMLTextAreaElement, marker) => {
    const transfer = new DataTransfer();
    transfer.items.add(new File([marker], "names.txt"));
    transfer.setData("text/plain", marker);
    return !field.dispatchEvent(new DragEvent("drop", { bubbles: true, cancelable: true, dataTransfer: transfer }));
  }, marker);
  expect(dropWasCancelled).toBe(true);
  await expect(editor).toHaveValue(text);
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
  await expect(result).toHaveCount(0);
  await editor.fill(marker);
  await page.locator(".back-link").click();
  await page.getByTestId("tool-card-pg-identifier").click();
  await expect(editor).toHaveValue("");
  await expect(result).toHaveCount(0);
  await editor.fill(marker);
  await page.getByTestId("settings-button").click();
  await page.getByTestId("locale-select").selectOption("ja");
  await expect(page.locator("h1")).toHaveText(pgIdentifierMessages.ja["tool.pg-identifier.name"]);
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
