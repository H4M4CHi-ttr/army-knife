import { expect, test } from "@playwright/test";
import { parsePublicAssets } from "../../scripts/public-assets";
import { httpVaryMessages } from "../../src/i18n/http-vary";

test("the published Vary comparison runs against the verified Pages revision", async ({ page, request, baseURL }) => {
  const origin = new URL(baseURL!).origin;
  const manifest = await request.get(new URL("public-assets.json", baseURL!).href, { maxRedirects: 0 });
  expect(manifest.status()).toBe(200);
  const allowed = parsePublicAssets(await manifest.text(), process.env.ARMY_KNIFE_DEPLOYED_SHA ?? process.env.GITHUB_SHA);
  const requests: string[] = [];
  const errors: string[] = [];
  page.on("request", request => requests.push(request.url()));
  page.on("pageerror", error => errors.push(error.message));

  const response = await page.goto("./ja/tools/http-vary/");
  expect(response?.status()).toBe(200);
  const m = httpVaryMessages.ja;
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(m["tool.http-vary.name"]);
  await expect(page.locator("#page-guide")).toContainText(m["httpVary.scope"]);
  await page.getByTestId("http-vary-sample").focus();
  await page.keyboard.press("Enter");
  const result = page.getByTestId("http-vary-outcome");
  await expect(result).toHaveText(m["httpVary.outcome.different"]);
  const fields = page.getByTestId("http-vary-field");
  await expect(fields.locator("code")).toHaveText(["accept-language", "accept-encoding", "x-region", "x-view"]);
  await expect(fields.nth(0)).toHaveAttribute("data-result", "match");
  await expect(fields.nth(3)).toHaveAttribute("data-result", "uncertain");
  const vary = page.getByRole("textbox", { name: m["httpVary.input.vary"] });
  await vary.fill("Accept-Language");
  await expect(result).toHaveText(m["httpVary.outcome.match"]);
  await vary.fill("Vary: *");
  await expect(result).toHaveText(m["httpVary.outcome.wildcard"]);

  for (const value of requests) {
    const url = new URL(value);
    expect(url.origin).toBe(origin);
    expect(url.search).toBe("");
    expect(allowed.has(url.pathname)).toBe(true);
  }
  expect(errors).toEqual([]);
});
