import { expect, test } from "@playwright/test";
import { parsePublicAssets } from "../../scripts/public-assets";
import { messages } from "../../src/i18n/messages";

test("published CPU affinity crosses bit 31 and rejects overflow", async ({ page, request, baseURL }) => {
  const manifest = await request.get(new URL("public-assets.json", baseURL!).href, { maxRedirects: 0 });
  expect(manifest.status()).toBe(200);
  const allowed = parsePublicAssets(await manifest.text(), process.env.ARMY_KNIFE_DEPLOYED_SHA ?? process.env.GITHUB_SHA);
  const requests: URL[] = [];
  page.on("request", request => requests.push(new URL(request.url())));
  expect((await page.goto("./ja/"))?.status()).toBe(200);
  await page.getByTestId("tool-card-cpu-affinity").click();
  await expect(page.locator("h1")).toHaveText(messages.ja["tool.cpu-affinity.name"]);
  await expect(page).toHaveURL(/\/ja\/tools\/cpu-affinity\/$/);
  const input = page.locator("#cpu-affinity-input");
  const result = page.getByTestId("affinity-result");
  await expect(page.getByTestId("affinity-hex").locator("code")).toHaveText("0xd0f");
  await input.fill("0x180000000");
  await expect(page.getByTestId("affinity-list").locator("code")).toHaveText("31-32");
  await input.press("Tab");
  const swap = page.getByTestId("affinity-swap");
  await expect(swap).toBeFocused();
  await swap.press("Enter");
  await expect(input).toHaveValue("31-32");
  await input.fill("256");
  await expect(page.getByRole("alert")).toBeVisible();
  await expect(result).toHaveCount(0);
  for (const url of requests) {
    expect(url.origin).toBe(new URL(baseURL!).origin);
    expect(url.search).toBe("");
    expect(allowed.has(url.pathname)).toBe(true);
  }
});
