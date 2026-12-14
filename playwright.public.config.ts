import { defineConfig } from "@playwright/test";
import productionTests from "./playwright.config";

const blobReportName = process.env.PLAYWRIGHT_BLOB_OUTPUT_NAME;

/** Read-only checks at the existing destination, after its successful deployment. */
export default defineConfig({
  ...productionTests,
  testDir: "./tests/public",
  workers: process.env.CI ? 2 : undefined,
  webServer: undefined,
  reporter: blobReportName
    ? [["list"], ["blob", { outputDir: "public-blob-report", fileName: blobReportName }]]
    : [["list"], ["html", { outputFolder: "public-playwright-report", open: "never" }], ["github"]],
  outputDir: "public-test-results",
  use: {
    ...productionTests.use,
    baseURL: "https://h4m4chi-ttr.github.io/army-knife/",
  },
});
