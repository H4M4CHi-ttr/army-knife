import { readFile } from "node:fs/promises";
import { expect, test } from "@playwright/test";
import { parsePublicAssets } from "../../scripts/public-assets";
import { gitMailmapMessages } from "../../src/i18n/git-mailmap";
import { MAILMAP_LIMITS, MAILMAP_SAMPLE } from "../../src/lib/tools/git-mailmap";

const expected = ["Ren Ito <ren@example.test>", "Mira Chen <mira@example.test>", "Alex <alex@example.test>"];

test("Git mailmap sample, rule precedence and editing in five locales", async ({ page }, info) => {
  const dark = info.project.name.endsWith("-small");
  await page.emulateMedia({ colorScheme: dark ? "dark" : "light" });
  for (const locale of ["en", "ja", "zh-CN", "zh-TW", "ko"] as const) {
    const m = gitMailmapMessages[locale];
    expect((await page.goto("./" + locale + "/tools/git-mailmap/"))?.status()).toBe(200);
    await expect(page.locator("h1")).toHaveText(m["tool.git-mailmap.name"]);
    await expect(page.locator("#page-guide")).toContainText(m["mailmap.example"]);
    const command = "git log --format='%an <%ae>'";
    await expect(page.locator("#page-guide")).toContainText(command);
    await expect(page.locator("#git-mailmap-contacts-hint")).toContainText(command);
    await page.getByTestId("mailmap-sample").press("Enter");
    const rows = page.getByTestId("mailmap-after");
    await expect(rows).toHaveText(expected);
    await expect(page.getByTestId("mailmap-match")).toHaveText([
      m["mailmap.matched"].replace("{lines}", "2"), m["mailmap.matched"].replace("{lines}", "1"), m["mailmap.miss"],
    ]);
    await expect(page.locator("html")).toHaveClass(dark ? /\bdark\b/ : /^(?!.*\bdark\b)/);
    await page.evaluate(() => document.fonts.ready);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1)).toBe(true);
    if ((locale === "en" && info.project.name === "chromium-desktop") ||
        (locale === "ja" && info.project.name === "chromium-small")) {
      await info.attach("mailmap-" + locale, { body: await page.screenshot({ fullPage: true }), contentType: "image/png" });
    }
    const rules = page.getByRole("textbox", { name: m["mailmap.rules"] });
    await rules.fill(MAILMAP_SAMPLE.rules + "\ninvalid");
    await expect(page.getByTestId("mailmap-report")).toHaveCount(0);
    await expect(page.getByRole("alert")).toHaveText(m["mailmap.rule"].replace("{line}", "3"));
    await rules.fill(MAILMAP_SAMPLE.rules.split("\n")[0]);
    await expect(rows).toHaveText([expected[1], expected[1], expected[2]]);
  }
});

test("Git mailmap home search, local import, rejected input, explicit copy and privacy", async ({ page, baseURL }) => {
  const assets = parsePublicAssets(await readFile("dist/public-assets.json", "utf8"));
  const requests: { url: URL; method: string; body: string | null }[] = [];
  const errors: string[] = [];
  page.on("request", request => requests.push({ url: new URL(request.url()), method: request.method(), body: request.postData() }));
  page.on("websocket", socket => errors.push(socket.url()));
  page.on("pageerror", error => errors.push(error.message));
  await page.goto("./en/");
  await page.locator(".global-search").fill("mailmap");
  await page.getByTestId("tool-card-git-mailmap").click();
  await expect(page).toHaveURL(/\/en\/tools\/git-mailmap\/$/);
  await page.evaluate(() => {
    Object.defineProperty(navigator, "clipboard", { value: {
      writeText: async (value: string) => { document.documentElement.dataset.copied = value; },
    } });
  });
  const contacts = page.locator("#git-mailmap-contacts");
  const rows = page.getByTestId("mailmap-after");
  const marker = "mailmap-private-771";
  const source = MAILMAP_SAMPLE.contacts + "\nExample <" + marker + "@example.test>";
  await contacts.fill(source);
  await page.locator("#git-mailmap-input-file").setInputFiles({
    name: ".mailmap", mimeType: "text/plain", buffer: Buffer.from(MAILMAP_SAMPLE.rules.replaceAll("\n", "\r\n")),
  });
  await expect(rows).toHaveText([...expected, "Example <" + marker + "@example.test>"]);
  await expect(page.locator("html")).not.toHaveAttribute("data-copied");
  await page.getByTestId("mailmap-report").getByRole("button", { name: "Copy" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-copied", [...expected, "Example <" + marker + "@example.test>"].join("\n"));
  const rules = page.locator("#git-mailmap-input");
  await expect(rules).toBeEditable();
  await rules.fill("  # Ignored <team@example.test>");
  await expect(rows).toHaveCount(0);
  await expect(page.getByRole("alert")).toContainText(".mailmap line 1");
  await rules.clear();
  await rules.evaluate(field => {
    const paste = new Event("paste", { bubbles: true, cancelable: true });
    Object.defineProperty(paste, "clipboardData", { value: { getData: () => "A <a@b>\rB <b@c>" } });
    field.dispatchEvent(paste);
  });
  await expect(page.getByRole("alert")).toContainText(".mailmap line 1");
  await expect(rules).not.toBeEditable();
  await page.getByTestId("replace-raw-cr-input").click();
  await contacts.fill("Example <img>");
  await expect(rows).toHaveText(["Example <img>"]);
  await expect(page.getByTestId("mailmap-report").locator("img")).toHaveCount(0);
  await contacts.evaluate((field: HTMLTextAreaElement, limit) => {
    const paste = new Event("paste", { bubbles: true, cancelable: true });
    Object.defineProperty(paste, "clipboardData", { value: { getData: () => "x".repeat(limit + 1) } });
    field.dispatchEvent(paste);
  }, MAILMAP_LIMITS.bytes);
  await expect(page.getByTestId("mailmap-report")).toHaveCount(0);
  await expect(page.getByRole("alert")).toBeVisible();
  await page.getByTestId("mailmap-sample").click();
  await expect(rows).toHaveText(expected);
  await contacts.fill(source);
  expect(await page.evaluate(() => JSON.stringify([location.href, localStorage, sessionStorage]))).not.toContain(marker);
  await page.reload();
  await expect(contacts).toHaveValue("");
  await expect(page.locator("#git-mailmap-input")).toHaveValue("");
  await expect(rows).toHaveCount(0);
  expect(errors).toEqual([]);
  for (const { url, method, body } of requests) {
    expect(url.origin).toBe(new URL(baseURL!).origin);
    expect(url.search).toBe("");
    expect(assets.has(url.pathname)).toBe(true);
    expect(method).toBe("GET");
    expect(body).toBeNull();
  }
});
