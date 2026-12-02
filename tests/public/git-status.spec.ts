import { expect, test } from "@playwright/test";
import { parsePublicAssets } from "../../scripts/public-assets";
import { gitStatusMessages } from "../../src/i18n/git-status";

test("the published Git status inspector runs against the verified Pages revision", async ({ page, request, baseURL }) => {
  const origin = new URL(baseURL!).origin;
  const manifest = await request.get(new URL("public-assets.json", baseURL!).href, { maxRedirects: 0 });
  expect(manifest.status()).toBe(200);
  const allowed = parsePublicAssets(await manifest.text(), process.env.ARMY_KNIFE_DEPLOYED_SHA ?? process.env.GITHUB_SHA);
  const requests: string[] = [];
  const errors: string[] = [];
  page.on("request", request => requests.push(request.url()));
  page.on("pageerror", error => errors.push(error.message));

  const response = await page.goto("./ja/tools/git-status/");
  expect(response?.status()).toBe(200);
  const m = gitStatusMessages.ja;
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(m["tool.git-status.name"]);
  await expect(page.locator("#page-guide")).toContainText(m["gitStatus.limits"]);
  await page.getByTestId("git-status-sample").focus();
  await page.keyboard.press("Enter");
  await expect(page.getByTestId("git-status-count-staged")).toHaveText("3");
  await expect(page.getByTestId("git-status-count-conflicted")).toHaveText("1");
  await expect(page.getByTestId("git-status-original")).toHaveText('"old -> notes.md"');
  await page.getByRole("textbox", { name: m["gitStatus.input"] }).fill(" A demo.txt\n!! build/");
  await expect(page.getByTestId("git-status-count-staged")).toHaveText("0");
  await expect(page.getByTestId("git-status-count-unstaged")).toHaveText("1");
  await expect(page.getByTestId("git-status-count-ignored")).toHaveText("1");

  for (const value of requests) {
    const url = new URL(value);
    expect(url.origin).toBe(origin);
    expect(url.search).toBe("");
    expect(allowed.has(url.pathname)).toBe(true);
  }
  expect(errors).toEqual([]);
});
