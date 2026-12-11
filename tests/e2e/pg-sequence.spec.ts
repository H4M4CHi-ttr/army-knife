import { readFile } from "node:fs/promises";
import { expect, test } from "@playwright/test";
import { parsePublicAssets } from "../../scripts/public-assets";
import { pgSequenceMessages } from "../../src/i18n/pg-sequence";
import { PG_SEQUENCE_LIMITS, PG_SEQUENCE_SAMPLE } from "../../src/lib/tools/pg-sequence";

for (const locale of ["en", "ja", "zh-CN", "zh-TW", "ko"] as const) {
  test(`computes PostgreSQL sequence headroom in ${locale}`, async ({ page }, testInfo) => {
    const messages = pgSequenceMessages[locale];
    expect((await page.goto(`./${locale}/tools/pg-sequence/`))?.status()).toBe(200);
    await expect(page.locator("h1")).toHaveText(messages["tool.pg-sequence.name"]);
    await expect(page.locator("#page-guide")).toContainText(messages["pgSequence.example"]);
    await page.getByText(messages["pgSequence.query"], { exact: true }).focus();
    await page.keyboard.press("Enter");
    await expect(page.locator("details pre").filter({ hasText: "FROM pg_catalog.pg_sequences" })).toBeVisible();
    await page.getByTestId("pg-sequence-sample").focus();
    await page.keyboard.press("Enter");
    await expect(page.getByTestId("pg-sequence-remaining")).toHaveText(["0", "2"]);
    await expect(page.getByTestId("pg-sequence-row").first()).toContainText(messages["pgSequence.wrap"].replace("{value}", "10"));
    await expect(page.getByTestId("pg-sequence-row").last()).toContainText(messages["pgSequence.unknown"]);

    for (const theme of ["dark", "light"]) {
      await page.getByTestId("settings-button").click();
      await page.getByTestId(`theme-${theme}`).click();
      await page.getByTestId("settings-close").click();
      await expect(page.locator("html")).toHaveClass(theme === "dark" ? /\bdark\b/ : /^(?!.*\bdark\b)/);
      await page.evaluate(() => document.fonts.ready);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1)).toBe(true);
      if ((locale === "en" && theme === "light" && testInfo.project.name === "chromium-desktop") ||
          (locale === "ja" && theme === "dark" && testInfo.project.name === "firefox-small")) {
        await testInfo.attach(`pg-sequence-${locale}-${theme}`, { body: await page.screenshot({ fullPage: true }), contentType: "image/png" });
      }
    }
  });
}

test("opens from the home, validates edits and imports locally, and keeps the snapshot private", async ({ page, baseURL }) => {
  const assets = parsePublicAssets(await readFile("dist/public-assets.json", "utf8"));
  const requests: { url: URL; method: string; body: string | null }[] = [];
  const sockets: string[] = [];
  const errors: string[] = [];
  page.on("request", request => requests.push({ url: new URL(request.url()), method: request.method(), body: request.postData() }));
  page.on("websocket", socket => sockets.push(socket.url()));
  page.on("pageerror", error => errors.push(error.message));

  const messages = pgSequenceMessages.en;
  await page.goto("./en/");
  await page.getByRole("link", { name: messages["tool.pg-sequence.name"] }).click();
  await expect(page).toHaveURL(/\/en\/tools\/pg-sequence\/$/);
  const input = page.getByRole("textbox", { name: messages["pgSequence.input"] });
  const report = page.getByTestId("pg-sequence-report");
  const counts = page.getByTestId("pg-sequence-remaining");
  const synthetic = PG_SEQUENCE_SAMPLE.replace("orders_id_seq", "<img src='/SYNTHETIC_SEQUENCE_PRIVATE_713'>");
  await input.fill(synthetic);
  await expect(counts).toHaveText(["0", "2"]);
  await expect(report).toContainText("SYNTHETIC_SEQUENCE_PRIVATE_713");
  await expect(report.locator("img")).toHaveCount(0);
  await input.fill(synthetic.replace(",2,f,", ",0,f,"));
  await expect(report).toHaveCount(0);
  await expect(page.getByRole("alert")).toContainText("CSV record 2");
  await input.fill(synthetic.replace("9223372036854775802", "9223372036854775804"));
  await expect(counts).toHaveText(["0", "1"]);
  await input.evaluate((field: HTMLTextAreaElement, size) => {
    field.select();
    const event = new Event("paste", { bubbles: true, cancelable: true });
    Object.defineProperty(event, "clipboardData", { value: { getData: () => "x".repeat(size + 1) } });
    field.dispatchEvent(event);
  }, PG_SEQUENCE_LIMITS.bytes);
  await expect(report).toHaveCount(0);
  await expect(page.getByRole("alert")).toBeVisible();
  await page.locator("#pg-sequence-input-file").setInputFiles({
    name: "synthetic.csv",
    mimeType: "text/csv",
    buffer: Buffer.from(synthetic.replaceAll("\n", "\r\n")),
  });
  await expect(counts).toHaveText(["0", "2"]);
  await expect(input).toHaveAttribute("readonly", "");
  await page.getByTestId("replace-raw-cr-input").click();
  await expect(input).toBeEditable();
  await expect(report).toHaveCount(0);
  await input.fill(synthetic);
  await expect(counts).toHaveText(["0", "2"]);
  expect(await page.evaluate(() => JSON.stringify([localStorage, sessionStorage]))).not.toContain("SYNTHETIC_SEQUENCE_PRIVATE_713");
  await page.reload();
  await expect(input).toHaveValue("");
  await expect(report).toHaveCount(0);

  expect(sockets).toEqual([]);
  expect(errors).toEqual([]);
  for (const { url, method, body } of requests) {
    expect(url.origin).toBe(new URL(baseURL!).origin);
    expect(url.search).toBe("");
    expect(assets.has(url.pathname)).toBe(true);
    expect(method).toBe("GET");
    expect(body).toBeNull();
  }
});
