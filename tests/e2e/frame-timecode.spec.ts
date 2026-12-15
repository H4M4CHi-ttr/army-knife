import { readFile } from "node:fs/promises";
import { expect, test } from "@playwright/test";
import { parsePublicAssets } from "../../scripts/public-assets";
import { frameTimecodeMessages } from "../../src/i18n/frame-timecode";

test("frame stepping and timecode edits in five languages", async ({ page }, info) => {
  const small = info.project.name.endsWith("-small");
  await page.emulateMedia({ colorScheme: small ? "dark" : "light" });
  for (const locale of ["en", "ja", "zh-CN", "zh-TW", "ko"] as const) {
    const m = frameTimecodeMessages[locale];
    expect((await page.goto("./" + locale + "/tools/frame-timecode/"))?.status()).toBe(200);
    await expect(page.locator("h1")).toHaveText(m["tool.frame-timecode.name"]);
    await expect(page.locator("#page-guide")).toContainText(m["frame.example"]);
    await page.getByTestId("frame-sample").press("Enter");
    const position = page.getByRole("textbox", { name: m["frame.position"] });
    const output = page.getByTestId("frame-output");
    await expect(output).toHaveText("00:00:59;29");
    await page.getByRole("button", { name: m["frame.next"] }).press("Enter");
    await expect(position).toHaveValue("1800");
    await expect(output).toHaveText("00:01:00;02");
    await expect(page.getByTestId("frame-ordinal")).toHaveText("1801");
    await expect(page.getByTestId("frame-elapsed")).toHaveText("00:01:00.060");
    await expect(page.locator("html")).toHaveClass(small ? /\bdark\b/ : /^(?!.*\bdark\b)/);
    await page.evaluate(() => document.fonts.ready);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1)).toBe(true);
    if ((locale === "en" && !small) || (locale === "ja" && small)) {
      await info.attach("frame-" + locale, { body: await page.screenshot({ fullPage: true }), contentType: "image/png" });
    }
    await position.fill("00:01:00;01");
    await expect(page.getByRole("alert")).toHaveText(m["frame.skipped"].replace("{first}", "02"));
    await expect(page.getByTestId("frame-result")).toHaveCount(0);
    await position.fill("00:10:00;00");
    await expect(output).toHaveText("17982");
    await page.getByRole("button", { name: m["frame.previous"] }).press("Space");
    await expect(position).toHaveValue("00:09:59;29");
    await page.getByTestId("frame-clear").click();
    await expect(position).toHaveValue("");
    await expect(output).toHaveCount(0);
  }
});

test("frame converter respects limits, only copies on request and never stores positions", async ({ page, baseURL }) => {
  const assets = parsePublicAssets(await readFile("dist/public-assets.json", "utf8"));
  const requests: { url: URL; method: string; body: string | null }[] = [];
  const errors: string[] = [];
  page.on("request", request => requests.push({ url: new URL(request.url()), method: request.method(), body: request.postData() }));
  page.on("websocket", socket => errors.push(socket.url()));
  page.on("pageerror", error => errors.push(error.message));
  await page.goto("./en/");
  await page.locator(".global-search").fill("timecode");
  await page.getByTestId("tool-card-frame-timecode").click();
  await expect(page).toHaveURL(/\/en\/tools\/frame-timecode\/$/);
  await page.evaluate(() => {
    Object.defineProperty(navigator, "clipboard", { value: {
      writeText: async (value: string) => { document.documentElement.dataset.copied = value; },
    } });
  });
  const input = page.locator("#frame-timecode-input");
  const previous = page.getByTestId("frame-previous");
  const next = page.getByTestId("frame-next");
  await input.fill("0");
  await expect(previous).toBeDisabled();
  await input.fill("23:59:59:23");
  await expect(next).toBeDisabled();
  await expect(page.getByTestId("frame-output")).toHaveText("2073599");
  await page.locator("#frame-rate").selectOption("59.94 DF");
  await expect(page.getByRole("alert")).toContainText("HH:MM:SS;FF");
  await input.fill("00:01:00;04");
  await expect(page.getByTestId("frame-output")).toHaveText("3600");
  for (const invalid of ["12\n34", "1".repeat(10000)]) {
    await input.evaluate((field, text) => {
      const paste = new Event("paste", { bubbles: true, cancelable: true });
      Object.defineProperty(paste, "clipboardData", { value: { getData: () => text } });
      field.dispatchEvent(paste);
    }, invalid);
    await expect(page.getByRole("alert")).toBeVisible();
    await expect(page.getByTestId("frame-result")).toHaveCount(0);
    await input.fill("3600");
    await expect(page.getByTestId("frame-output")).toHaveText("00:01:00;04");
  }
  await expect(page.locator("html")).not.toHaveAttribute("data-copied");
  await page.getByTestId("frame-result").getByRole("button", { name: "Copy" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-copied", "00:01:00;04");
  const privateLabel = "19:23:47;37";
  await input.fill(privateLabel);
  await expect(page.getByTestId("frame-result")).toBeVisible();
  expect(await page.evaluate(() => JSON.stringify([location.href, localStorage, sessionStorage]))).not.toContain(privateLabel);
  await page.reload();
  await expect(input).toHaveValue("");
  await expect(page.locator("#frame-rate")).toHaveValue("24");
  expect(errors).toEqual([]);
  for (const { url, method, body } of requests) {
    expect(url.origin).toBe(new URL(baseURL!).origin);
    expect(url.search).toBe("");
    expect(assets.has(url.pathname)).toBe(true);
    expect(method).toBe("GET");
    expect(body).toBeNull();
  }
});
