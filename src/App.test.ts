import { DOMWrapper, flushPromises, mount, type VueWrapper } from "@vue/test-utils";
import { nextTick, vaporInteropPlugin } from "vue";
import { afterEach, beforeEach, describe, expect, it, vi } from "vite-plus/test";
import App from "./App.vue";
import { i18n } from "./i18n";
import { setFontLocale } from "./lib/fonts";
import { defaultPreferences, settings, STORAGE_KEY } from "./lib/preferences";
import { tools } from "./lib/catalog";
import { HREFLANG_LIMITS } from "./lib/tools/hreflang";
import { HREFLANG_SAMPLE } from "./lib/tools/hreflang-sample";
import { legacyToolRedirect, localeHomePath, resolvePageRoute, toolPath } from "./lib/routes";
import * as engine from "./lib/wasm/client";

// The real font loader owns network resources. Its behavior has separate unit
// tests and the real font files are covered by the production browser suite.
vi.mock("./lib/fonts", () => ({
  setFontLocale: vi.fn(async (locale: string) => {
    document.documentElement.lang = locale;
  }),
}));

let app: VueWrapper | undefined;

function staticPageResponse(pathname: string): Response {
  const route = resolvePageRoute(pathname);
  if (route.kind === "unknown") return new Response("", { status: 404 });
  const locale = route.locale;
  const guide = route.kind === "tool" ? 'data-tool="' + route.toolId + '"' : 'data-page="home"';
  const html =
    '<!doctype html><html lang="' +
    locale +
    '"><head><title>Static test guide</title><meta name="description" content="Static description" />' +
    '<link rel="canonical" href="https://h4m4chi-ttr.github.io' +
    pathname +
    '" /></head><body><article id="page-guide" data-locale="' +
    locale +
    '" ' +
    guide +
    '><h1>Static test guide</h1></article></body></html>';
  return new Response(html, { headers: { "content-type": "text/html" } });
}

beforeEach(() => {
  vi.stubEnv("BASE_URL", "/army-knife/");
  window.history.replaceState(null, "", localeHomePath("en"));
  document.documentElement.classList.remove("dark");
  document.documentElement.lang = "en";
  document.body.replaceChildren();
  settings.reset();
  Object.assign(settings.preferences, defaultPreferences("en"));
  i18n.global.locale.value = "en";
  localStorage.clear();
  sessionStorage.clear();
  vi.stubGlobal(
    "fetch",
    vi.fn(async (input: string | URL) => {
      const pathname = new URL(input.toString(), window.location.origin).pathname;
      return staticPageResponse(pathname);
    }),
  );
});

afterEach(async () => {
  app?.unmount();
  app = undefined;
  if (vi.isFakeTimers()) {
    vi.clearAllTimers();
    vi.useRealTimers();
  }
  await flushPromises();
  document.body.replaceChildren();
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
});

async function mountApp(hash = "#/"): Promise<VueWrapper> {
  return mountPage(legacyToolRedirect(hash, "en") ?? localeHomePath("en"));
}

async function mountPage(pathname: string): Promise<VueWrapper> {
  window.history.replaceState(null, "", pathname);
  const host = document.createElement("div");
  document.body.append(host);
  app = mount(App, { attachTo: host, global: { plugins: [vaporInteropPlugin, i18n] } });
  await flushPromises();
  return app;
}

async function route(hash: string): Promise<void> {
  // Browser document links are verified in E2E. Popstate exercises the same
  // page route resolution without replacing the unit-test document.
  window.history.replaceState(
    null,
    "",
    legacyToolRedirect(hash, settings.preferences.locale) ??
      localeHomePath(settings.preferences.locale),
  );
  window.dispatchEvent(new PopStateEvent("popstate"));
  await flushPromises();
}

async function expectElement(wrapper: VueWrapper, selector: string): Promise<void> {
  await vi.waitFor(() => expect(wrapper.find(selector).exists()).toBe(true), {
    timeout: 3_000,
    interval: 10,
  });
}

function controlExecutionClock(): void {
  // Leave setImmediate native: Vue Test Utils uses it to flush promises while
  // only the application debounce/countdown clock needs deterministic time.
  vi.useFakeTimers({
    toFake: ["Date", "setTimeout", "clearTimeout", "setInterval", "clearInterval"],
  });
}

async function advanceExecutionClock(milliseconds: number): Promise<void> {
  await vi.advanceTimersByTimeAsync(milliseconds);
  await nextTick();
}

async function openSettings(wrapper: VueWrapper): Promise<DOMWrapper<Element>> {
  await wrapper.get('[data-testid="settings-button"]').trigger("click");
  const body = new DOMWrapper(document.body);
  await vi.waitFor(() => expect(body.find('[role="dialog"]').exists()).toBe(true));
  return new DOMWrapper(body.get('[role="dialog"]').element);
}

describe("App integration with real local tools", () => {
  it("tests rule order, Windows CRLF pastes and pending cancellation in the real gitignore route", async () => {
    const wrapper = await mountPage(toolPath("en", "gitignore"));
    const rules = "#gitignore-rules";
    const paths = "#gitignore-paths";
    const summary = '[data-testid="gitignore-result"]';
    const status = '[data-testid="apply-control"]';
    await expectElement(wrapper, rules);
    await wrapper.get(paths).setValue("build\\keep.txt\nnotes.txt");
    expect(wrapper.get(summary).text()).toContain("0 ignored · 2 included");
    await wrapper.get<HTMLInputElement>('[data-testid="gitignore-windows"]').setValue(true);

    const paste = new Event("paste", { bubbles: true, cancelable: true });
    Object.defineProperty(paste, "clipboardData", { value: { getData: () => "build/\r\n!build/keep.txt\r\n" } });
    wrapper.get(rules).element.dispatchEvent(paste);
    await nextTick();
    const input = wrapper.get<HTMLTextAreaElement>(rules).element;
    expect(input.value).toBe("build/\n!build/keep.txt\n");
    expect(input.readOnly).toBe(false);
    expect(wrapper.get(summary).text()).toContain("1 ignored · 1 included");
    expect(wrapper.get(summary).text()).toContain("Inherited from ignored directory");
    expect(wrapper.get(summary).text()).toContain("Rule on line 1");
    await wrapper.get(rules).setValue("build/\n!build/\n!build/keep.txt");
    expect(wrapper.get(summary).text()).toContain("0 ignored · 2 included");

    const oversized = new Event("paste", { bubbles: true, cancelable: true });
    Object.defineProperty(oversized, "clipboardData", { value: { getData: () => "é".repeat(32768) + "\r\n" } });
    input.dispatchEvent(oversized);
    await nextTick();
    expect(wrapper.find(summary).exists()).toBe(false);
    expect(wrapper.find('[role="alert"]').exists()).toBe(true);

    const malformed = new Event("paste", { bubbles: true, cancelable: true });
    Object.defineProperty(malformed, "clipboardData", { value: { getData: () => "build/\r\r\n!build/keep.txt" } });
    input.dispatchEvent(malformed);
    await nextTick();
    expect(wrapper.find(summary).exists()).toBe(false);
    expect(wrapper.get('[role="alert"]').text()).toContain("Use valid Unicode text with LF or CRLF");

    controlExecutionClock();
    await wrapper.get('[data-testid="gitignore-sample"]').trigger("click");
    expect(wrapper.get(summary).text()).toContain("3 ignored · 2 included");
    await wrapper.get(rules).setValue("#" + "x".repeat(510) + "\n" + "#x\n".repeat(550));
    expect(wrapper.find(summary).exists()).toBe(false);
    expect(wrapper.get(status).attributes("data-status")).toBe("pending");
    await wrapper.get('[data-testid="gitignore-cancel"]').trigger("click");
    await advanceExecutionClock(800);
    expect(wrapper.get(status).attributes("data-status")).toBe("cancelled");
    await wrapper.get('[data-testid="gitignore-clear"]').trigger("click");
    expect(wrapper.get<HTMLTextAreaElement>(rules).element.value).toBe("");
    expect(wrapper.get<HTMLTextAreaElement>(paths).element.value).toBe("");
    expect(wrapper.get<HTMLInputElement>('[data-testid="gitignore-windows"]').element.checked).toBe(false);
  });

  it("compares selected CSV keys in the real Vapor route and removes stale results", async () => {
    const wrapper = await mountPage(toolPath("en", "csv-key-diff"));
    const before = "#csv-key-diff-before";
    const after = "#csv-key-diff-after";
    const result = '[data-testid="csv-key-diff-result"]';
    const download = '[data-testid="csv-key-diff-download"]';
    const status = '[data-testid="apply-control"]';
    await expectElement(wrapper, before);
    await wrapper.get(before).setValue("id,site,value\n001,us,old\n001,eu,same");
    await wrapper.get(after).setValue("site,id,value\neu,001,same\nus,001,new");
    expect(wrapper.find(result).exists()).toBe(false);
    const [id, site] = wrapper.findAll<HTMLInputElement>('[data-testid="csv-key-diff-key"]');
    await id.setValue(true);
    expect(wrapper.get('[role="alert"]').text()).toContain("duplicate key values");
    await site.setValue(true);
    expect(wrapper.get(result).text()).toContain("1 updated");
    expect(wrapper.find(download).exists()).toBe(true);

    await wrapper.get(after).setValue("area,id,value\nus,001,new");
    expect(wrapper.find(download).exists()).toBe(false);
    expect(wrapper.get('[role="alert"]').text()).toContain("must exist in both tables");
    await wrapper.get('[data-testid="csv-key-diff-sample"]').trigger("click");
    expect(wrapper.get(result).text()).toContain("1 added · 1 removed · 1 updated");
    controlExecutionClock();
    await wrapper.get(after).setValue("id,value\n001," + "x".repeat(4096));
    expect(wrapper.find(download).exists()).toBe(false);
    expect(wrapper.get(status).attributes("data-status")).toBe("pending");
    await wrapper.get('[data-testid="csv-key-diff-cancel"]').trigger("click");
    await advanceExecutionClock(800);
    expect(wrapper.get(status).attributes("data-status")).toBe("cancelled");
    expect(wrapper.find(result).exists()).toBe(false);
    await wrapper.get('[data-testid="csv-key-diff-clear"]').trigger("click");
    expect(wrapper.get<HTMLTextAreaElement>(before).element.value).toBe("");
    expect(wrapper.get<HTMLTextAreaElement>(after).element.value).toBe("");
  });

  it("counts changes and removes stale results through the real Git status Vapor route", async () => {
    const wrapper = await mountPage(toolPath("en", "git-status"));
    await expectElement(wrapper, "#git-status-input");
    const input = wrapper.get<HTMLTextAreaElement>("#git-status-input");
    const report = '[data-testid="git-status-result"]';
    await wrapper.get('[data-testid="git-status-sample"]').trigger("click");
    expect(wrapper.get('[data-testid="git-status-count-staged"]').text()).toBe("3");
    expect(wrapper.get('[data-testid="git-status-count-unstaged"]').text()).toBe("1");
    expect(wrapper.get('[data-testid="git-status-count-conflicted"]').text()).toBe("1");
    expect(wrapper.get('[data-testid="git-status-original"]').text()).toBe('"old -> notes.md"');
    await input.setValue("MM demo.txt\n## main");
    expect(wrapper.get('[role="alert"]').text()).toContain("Line 2");
    expect(input.attributes("aria-invalid")).toBe("true");
    expect(input.attributes("aria-describedby")).toContain("git-status-error");
    expect(wrapper.find(report).exists()).toBe(false);
    await input.setValue(" A pending.txt\n!! ignored/");
    expect(wrapper.get(report).text()).toContain("Index (X) · Unchanged");
    expect(wrapper.get(report).text()).toContain("Working tree (Y) · Added");
    expect(wrapper.get('[data-testid="git-status-count-ignored"]').text()).toBe("1");
    await wrapper.get('[data-testid="git-status-clear"]').trigger("click");
    expect(wrapper.get<HTMLTextAreaElement>("#git-status-input").element.value).toBe("");
    expect(wrapper.find(report).exists()).toBe(false);
  });

  it("updates CSS Grid placement and clears invalid previews through the real Vapor route", async () => {
    const wrapper = await mountPage(toolPath("en", "css-grid-placement"));
    const row = "#css-grid-placement-row";
    const result = '[data-testid="css-grid-placement-result"]';
    const summary = '[data-testid="css-grid-placement-rowsAxis"]';
    await expectElement(wrapper, row);
    const status = wrapper.get('[data-testid="css-grid-placement-status"]');
    expect(status.text()).toBe("");
    expect(wrapper.find(result).exists()).toBe(false);
    await wrapper.get('[data-testid="css-grid-placement-sample"]').trigger("click");
    expect(wrapper.get(summary).text()).toContain("Tracks spanned: 3. Implicit tracks before / after the explicit grid: 2 / 0.");
    expect(status.text()).toContain("Rows. Line -6");
    await wrapper.get(row).setValue("span 2 / 1");
    expect(wrapper.get(summary).text()).toContain("Tracks spanned: 2. Implicit tracks before / after the explicit grid: 2 / 0.");
    await wrapper.get(row).setValue("span 2");
    expect(status.text()).toBe("");
    expect(wrapper.get(row).attributes("aria-invalid")).toBe("true");
    expect(wrapper.find(result).exists()).toBe(false);
    await wrapper.get(row).setValue("1".repeat(49));
    expect(wrapper.get<HTMLInputElement>(row).element.value).toBe("");
    expect(wrapper.get(row).attributes("aria-invalid")).toBe("true");
    await wrapper.get('[data-testid="css-grid-placement-clear"]').trigger("click");
    expect(wrapper.get(row).attributes("aria-invalid")).toBe("false");
    expect(wrapper.find(result).exists()).toBe(false);
  });

  it("computes SVG viewBox transforms and clears invalid edits through the real Vapor route", async () => {
    const wrapper = await mountPage(toolPath("en", "svg-viewbox"));
    await expectElement(wrapper, "#svg-viewbox-minX");
    const width = wrapper.get<HTMLInputElement>("#svg-viewbox-boxWidth");
    const matrix = '[data-testid="svg-viewbox-matrix"]';
    await width.setValue("1".repeat(25));
    expect(width.element.value).toBe("");
    expect(width.attributes("aria-invalid")).toBe("true");
    await wrapper.get('[data-testid="svg-viewbox-clear"]').trigger("click");
    expect(width.attributes("aria-invalid")).toBe("false");
    await wrapper.get('[data-testid="svg-viewbox-sample"]').trigger("click");
    expect(width.element.value).toBe("100");
    expect(wrapper.get(matrix).text()).toBe("matrix(1.2 0 0 1.2 60 0)");
    await wrapper.get("#svg-viewbox-mode").setValue("slice");
    expect(wrapper.get(matrix).text()).toBe("matrix(2.4 0 0 2.4 0 -60)");
    await width.setValue("0");
    expect(width.attributes("aria-invalid")).toBe("true");
    expect(wrapper.find(matrix).exists()).toBe(false);
    await width.setValue("100");
    await wrapper.get("#svg-viewbox-align").setValue("none");
    expect(wrapper.get("#svg-viewbox-mode").attributes("disabled")).toBeDefined();
    expect(wrapper.get(matrix).text()).toBe("matrix(2.4 0 0 1.2 0 0)");
    await wrapper.get("#svg-viewbox-minX").setValue("999999.999999");
    await wrapper.get("#svg-viewbox-viewportWidth").setValue("100");
    await wrapper.get("#svg-viewbox-viewportHeight").setValue("100");
    await width.setValue("0.000001");
    expect(wrapper.get(matrix).text()).toBe("matrix(100000000 0 0 1 -99999999999900 0)");
    await width.setValue("");
    expect(wrapper.find(matrix).exists()).toBe(false);
  });

  it("matches a pasted fragment and updates the count through the real Vapor route", async () => {
    const wrapper = await mountPage(toolPath("en", "css-selector"));
    await expectElement(wrapper, "#css-selector-input");
    const html = wrapper.get<HTMLTextAreaElement>("#css-selector-input");
    const selector = wrapper.get<HTMLTextAreaElement>("#css-selector-expression");
    const count = '[data-testid="css-selector-count"]';
    const rows = '[data-testid="css-selector-match"]';
    await html.setValue('<div><span class="price">$12</span><span class="price">$24</span></div>');
    await selector.setValue(".price");
    expect(wrapper.get(count).text()).toBe("Multiple matches (2)");
    expect(wrapper.findAll(rows).map(row => row.get("td").text())).toEqual(["$12", "$24"]);
    await html.setValue("");
    expect(wrapper.get(count).text()).toBe("No matches (0)");
    expect(wrapper.findAll(rows)).toHaveLength(0);
    await wrapper.get('[data-testid="css-selector-clear"]').trigger("click");
    expect(wrapper.find(count).exists()).toBe(false);
    expect(wrapper.get<HTMLTextAreaElement>("#css-selector-expression").element.value).toBe("");
  });

  it("updates SVG command endpoints and removes stale results through the real Vapor route", async () => {
    const wrapper = await mountPage(toolPath("en", "svg-path"));
    await expectElement(wrapper, "#svg-path-input");
    const input = wrapper.get<HTMLTextAreaElement>("#svg-path-input");
    const rows = '[data-testid="svg-path-row"]';
    await wrapper.get('[data-testid="svg-path-sample"]').trigger("click");
    expect(wrapper.findAll(rows)).toHaveLength(7);
    await input.setValue("M10 20 h3 v-4z");
    expect(wrapper.findAll(rows).map(row => row.findAll("td")[2].text())).toEqual([
      "10, 20", "13, 20", "13, 16", "10, 20",
    ]);
    await input.setValue("M10 20 h");
    expect(wrapper.get('[role="alert"]').text()).toContain("position 9");
    expect(input.attributes("aria-invalid")).toBe("true");
    expect(wrapper.findAll(rows)).toHaveLength(0);
    await wrapper.get('[data-testid="svg-path-clear"]').trigger("click");
    expect(input.element.value).toBe("");
    expect(input.attributes("aria-invalid")).toBe("false");
  });

  it("updates the CSS font-weight result through the real Vapor route", async () => {
    const wrapper = await mountPage(toolPath("en", "css-font-weight"));
    await expectElement(wrapper, "#css-font-weight-request");
    const request = wrapper.get<HTMLTextAreaElement>("#css-font-weight-request");
    const faces = wrapper.get<HTMLTextAreaElement>("#css-font-weight-faces");
    const result = '[data-testid="css-font-weight-match"]';
    await wrapper.get('[data-testid="css-font-weight-sample"]').trigger("click");
    expect(wrapper.get(result).text()).toBe("Matched weight: 475.25");
    await request.setValue("449");
    expect(wrapper.get(result).text()).toBe("Matched weight: 449");
    await faces.setValue("449\n800 auto");
    expect(faces.attributes("aria-invalid")).toBe("true");
    expect(faces.attributes("aria-describedby")).toContain("css-font-weight-faces-error");
    expect(wrapper.get('[role="alert"]').text()).toContain("Line 2");
    expect(wrapper.find(result).exists()).toBe(false);
    await faces.setValue("400 500\n449");
    expect(wrapper.get('[data-testid="css-font-weight-lines"]').text()).toBe("Candidate face lines: 1, 2");
    await wrapper.get('[data-testid="css-font-weight-clear"]').trigger("click");
    expect(request.element.value).toBe("");
    expect(faces.element.value).toBe("");
    expect(wrapper.find(result).exists()).toBe(false);
  });

  it("compares recorded Vary fields on the real Vapor route and clears stale results", async () => {
    const wrapper = await mountPage(toolPath("en", "http-vary"));
    await expectElement(wrapper, "#http-vary-input");
    const result = '[data-testid="http-vary-outcome"]';
    await wrapper.get('[data-testid="http-vary-sample"]').trigger("click");
    expect(wrapper.get(result).text()).toBe("Vary does not match");
    expect(wrapper.findAll('[data-testid="http-vary-field"]')).toHaveLength(4);
    const input = wrapper.get<HTMLTextAreaElement>("#http-vary-input");
    await input.setValue("Accept-Language");
    expect(wrapper.get(result).text()).toBe("Vary matches");
    await input.setValue("Invalid field");
    expect(input.attributes("aria-invalid")).toBe("true");
    expect(input.attributes("aria-describedby")).toContain("http-vary-parse-error");
    expect(wrapper.get('[role="alert"]').text()).toContain("comma-separated");
    expect(wrapper.find(result).exists()).toBe(false);
    await input.setValue("*");
    expect(wrapper.get(result).text()).toBe("Vary: * always fails to match");
    await wrapper.get('[data-testid="http-vary-clear"]').trigger("click");
    expect(wrapper.find(result).exists()).toBe(false);
    expect(input.element.value).toBe("");
  });

  it("inspects one MCP record and updates the Vapor comparison after editing the second", async () => {
    const wrapper = await mountPage(toolPath("en", "mcp-tools-list"));
    const compare = '[data-testid="mcp-tools-list-comparison"]';
    await expectElement(wrapper, "#mcp-tools-list-a");
    await wrapper.get("#mcp-tools-list-a").setValue('{"tools":[]}');
    expect(wrapper.get('[data-testid="mcp-tools-list-record-a"]').text()).toContain("Tools observed (0)");
    expect(wrapper.find(compare).exists()).toBe(false);

    await wrapper.get('[data-testid="mcp-tools-list-sample"]').trigger("click");
    expect(wrapper.get(compare).text()).toContain('Required names declared only in B "sector"');
    expect(wrapper.get(compare).text()).toContain("Not observed in record B.");
    const b = wrapper.get("#mcp-tools-list-b");
    await b.setValue('{"tools":[],"nextCursor":7}');
    expect(wrapper.find(compare).exists()).toBe(false);
    expect(b.attributes("aria-invalid")).toBe("true");
    expect(wrapper.get('[role="alert"]').text()).toContain("nextCursor must be a string");
    expect(wrapper.find('[data-testid="mcp-tools-list-record-a"]').exists()).toBe(true);
    await b.setValue('{"tools":[]}');
    expect(b.attributes("aria-invalid")).toBe("false");
    expect(wrapper.get(compare).text()).toContain("Not observed in record B.");
  });

  it("updates the Vapor bind report and suppresses stale rows on invalid edits", async () => {
    const wrapper = await mountPage(toolPath("en", "pg-bind"));
    await expectElement(wrapper, "#pg-bind-input");
    await wrapper.get('[data-testid="pg-bind-sample"]').trigger("click");
    const order = '[data-testid="pg-bind-order"]';
    expect(wrapper.get(order).text()).toBe("$3, $1, $3, $5");

    const editor = wrapper.get("#pg-bind-input");
    await editor.setValue("SELECT $2, '");
    expect(wrapper.find(order).exists()).toBe(false);
    expect(wrapper.get('[role="alert"]').text()).toContain("unfinished quote");
    await editor.setValue("SELECT $2");
    expect(wrapper.get(order).text()).toBe("$2");

    await wrapper.get("#pg-bind-count").setValue("129");
    expect(wrapper.find(order).exists()).toBe(false);
    await wrapper.get("#pg-bind-count").setValue("1");
    expect(wrapper.get('[data-testid="pg-bind-row"]').text()).toContain("Missing");
  });

  it("converts LSP positions on the Vapor route and removes stale results", async () => {
    const wrapper = await mountPage(toolPath("en", "lsp-position"));
    await expectElement(wrapper, "#lsp-position-input");
    await wrapper.get('[data-testid="lsp-sample"]').trigger("click");
    const columns = () => wrapper.findAll('[data-testid="lsp-column"]').map(cell => cell.text());
    expect(columns()).toEqual(["5", "3", "2"]);
    await wrapper.get("#lsp-character").setValue("2");
    expect(columns()).toEqual([]);
    expect(wrapper.get('[role="alert"]').text()).toContain("inside a code point");
    await wrapper.get("#lsp-encoding").setValue("UTF-32");
    expect(columns()).toEqual(["5", "3", "2"]);
    await wrapper.get('[data-testid="lsp-clear"]').trigger("click");
    expect(columns()).toEqual([]);
  });

  it("updates Git mailmap results and invalidates unsupported edits on the Vapor route", async () => {
    const wrapper = await mountPage(toolPath("en", "git-mailmap"));
    await expectElement(wrapper, "#git-mailmap-input");
    await wrapper.get('[data-testid="mailmap-sample"]').trigger("click");
    const rows = () => wrapper.findAll('[data-testid="mailmap-after"]').map(cell => cell.text());
    expect(rows()).toEqual(["Ren Ito <ren@example.test>", "Mira Chen <mira@example.test>", "Alex <alex@example.test>"]);
    await wrapper.get("#git-mailmap-input").setValue("bad rule");
    expect(rows()).toEqual([]);
    expect(wrapper.get('[role="alert"]').text()).toContain(".mailmap line 1");
    await wrapper.get("#git-mailmap-input").setValue("Team <team@example.test>");
    expect(rows()[0]).toBe("Team <TEAM@example.test>");
    await wrapper.get("#git-mailmap-contacts").setValue("Example <team@example.test>");
    expect(rows()).toEqual(["Team <team@example.test>"]);
    await wrapper.get('[data-testid="mailmap-clear"]').trigger("click");
    expect(rows()).toEqual([]);
  });

  it("updates the image crop and removes stale CSS on invalid edits", async () => {
    const wrapper = await mountPage(toolPath("en", "object-fit"));
    await expectElement(wrapper, "#object-fit-input");
    await wrapper.get('[data-testid="object-fit-sample"]').trigger("click");
    const crop = () => wrapper.get('[data-testid="fit-crop"]').text();
    expect(crop()).toBe("350, 0 · 900 × 900 px");
    await wrapper.get("#object-fit-mode").setValue("contain");
    expect(crop()).toBe("0, 0 · 1600 × 900 px");
    await wrapper.get("#object-fit-height").setValue("0");
    expect(wrapper.find('[data-testid="fit-css"]').exists()).toBe(false);
    await wrapper.get("#object-fit-height").setValue("900");
    expect(crop()).toBe("0, 0 · 1600 × 900 px");
  });

  it("updates SQLite rowid fields and clears stale values", async () => {
    const wrapper = await mountPage(toolPath("en", "sqlite-varint"));
    await expectElement(wrapper, "#sqlite-varint-input");
    const hex = wrapper.get<HTMLTextAreaElement>("#sqlite-varint-hex");
    await wrapper.get("#sqlite-varint-input").setValue("128");
    expect(hex.element.value).toBe("81 00");
    await hex.setValue("FF");
    expect(wrapper.get<HTMLTextAreaElement>("#sqlite-varint-input").element.value).toBe("");
    expect(wrapper.find('[data-testid="varint-result"]').exists()).toBe(false);
  });

  it("converts ISO week dates and clears invalid weeks", async () => {
    const wrapper = await mountPage(toolPath("en", "iso-week"));
    await expectElement(wrapper, "#iso-week-input");
    const result = () => wrapper.find('[data-testid="week-result"]');
    expect(result().text()).toContain("2020-W53-5");
    await wrapper.get("#iso-week-input").setValue("2020-W01-1");
    expect(result().text()).toContain("2019-12-30");
    await wrapper.get("#iso-week-input").setValue("2021-W53-1");
    expect(result().exists()).toBe(false);
  });

  it("counts A1 cells and removes stale JSON for invalid ranges", async () => {
    const wrapper = await mountPage(toolPath("en", "a1-range"));
    await expectElement(wrapper, "#a1-range-input");
    const result = () => wrapper.find('[data-testid="grid-result"]');
    expect(result().text()).toContain("[1, 5)");
    await wrapper.get("#a1-range-input").setValue("Z9:AA10");
    expect(wrapper.get('[data-testid="grid-cells"]').text()).toBe("4");
    await wrapper.get("#a1-range-input").setValue("A0");
    expect(result().exists()).toBe(false);
  });

  it("checks atlas border coverage across mip levels without stale results", async () => {
    const wrapper = await mountPage(toolPath("en", "atlas-bleed"));
    await expectElement(wrapper, "#atlas-bleed-input");
    expect(wrapper.get('[data-testid="atlas-status"]').text()).toContain("L2");
    expect(wrapper.get('[data-testid="atlas-required"]').text()).toBe("3 / 4 / 5 / 4 px");
    await wrapper.get("#atlas-x").setValue("18");
    expect(wrapper.get('[data-testid="atlas-status"]').text()).toContain("All selected levels covered");
    await wrapper.get("#atlas-bleed-input").setValue("63");
    expect(wrapper.find('[data-testid="atlas-result"]').exists()).toBe(false);
    expect(wrapper.get('[role="alert"]').isVisible()).toBe(true);
    await wrapper.get("#atlas-bleed-input").setValue("64");
    await wrapper.get("#atlas-left").setValue("0");
    await wrapper.get("#atlas-x").setValue("0");
    expect(wrapper.get('[data-testid="atlas-status"]').text()).toContain("Footprint outside atlas");
  });

  it("locates a sprite and clears its rectangle for incomplete frames or invalid input", async () => {
    const wrapper = await mountPage(toolPath("en", "sprite-grid"));
    await expectElement(wrapper, "#sprite-grid-input");
    expect(wrapper.get('[data-testid="sprite-rect"]').text()).toBe("19, 19, 16, 16");
    await wrapper.get("#sprite-index").setValue("8");
    expect(wrapper.find('[data-testid="sprite-rect"]').exists()).toBe(false);
    expect(wrapper.get('[data-testid="sprite-grid"]').text()).toBe("4 × 2 = 8");
    await wrapper.get("#sprite-grid-input").setValue("0");
    expect(wrapper.find('[data-testid="sprite-grid"]').exists()).toBe(false);
    expect(wrapper.get('[role="alert"]').isVisible()).toBe(true);
    await wrapper.get("#sprite-grid-input").setValue("70");
    await wrapper.get("#sprite-index").setValue("5");
    expect(wrapper.get('[data-testid="sprite-rect"]').text()).toBe("36, 19, 16, 16");
  });

  it("calculates a dense glTF accessor range, reports overflow and invalidates stale results", async () => {
    const wrapper = await mountPage(toolPath("en", "gltf-accessor"));
    await expectElement(wrapper, "#gltf-accessor-input");
    expect(wrapper.get('[data-testid="gltf-range"]').text()).toBe("[76, 136)");
    expect(wrapper.get('[data-testid="gltf-required"]').text()).toBe("72 B");
    await wrapper.get("#gltf-viewLength").setValue("71");
    expect(wrapper.get('[data-testid="gltf-result"]').text()).toContain("Bytes missing");
    expect(wrapper.get('[data-testid="gltf-gap"]').text()).toBe("1 B");
    await wrapper.get("#gltf-stride").setValue("8");
    expect(wrapper.find('[data-testid="gltf-result"]').exists()).toBe(false);
    await wrapper.get("#gltf-stride").setValue("");
    expect(wrapper.get('[data-testid="gltf-required"]').text()).toBe("48 B");
  });

  it("updates every mip level after a format or size change and clears invalid output", async () => {
    const wrapper = await mountPage(toolPath("en", "mipmap"));
    await expectElement(wrapper, "#mipmap-input");
    const total = () => wrapper.get('[data-testid="mip-total"]').text();
    expect(total()).toBe("80 B");
    await wrapper.get("#mip-format").setValue("RGBA8");
    expect(total()).toBe("508 B");
    await wrapper.get("#mip-height").setValue("0");
    expect(wrapper.find('[data-testid="mip-result"]').exists()).toBe(false);
  });

  it("recalculates DIB padding and removes stale results", async () => {
    const wrapper = await mountPage(toolPath("en", "dib-stride"));
    await expectElement(wrapper, "#dib-stride-input");
    expect(wrapper.get('[data-testid="dib-pad"]').text()).toBe("1 B");
    await wrapper.get("#dib-stride-input").setValue("7");
    expect(wrapper.get('[data-testid="dib-pad"]').text()).toBe("0 B");
    expect(wrapper.get('[data-testid="dib-tail"]').text()).toBe("4 bit");
    await wrapper.get("#dib-height").setValue("0");
    expect(wrapper.find('[data-testid="dib-result"]').exists()).toBe(false);
  });

  it("locates a byte in a PCM stream and invalidates malformed positions", async () => {
    const wrapper = await mountPage(toolPath("en", "pcm-offset"));
    await expectElement(wrapper, "#pcm-offset-input");
    expect(wrapper.get('[data-testid="pcm-range"]').text()).toBe("[6, 12) B");
    await wrapper.get("#pcm-bits").setValue("32");
    expect(wrapper.get('[data-testid="pcm-channel"]').text()).toBe("1");
    await wrapper.get("#pcm-offset-input").setValue("-1");
    expect(wrapper.find('[data-testid="pcm-result"]').exists()).toBe(false);
  });

  it("updates sector boundaries and clears stale output after incompatible geometry", async () => {
    const wrapper = await mountPage(toolPath("en", "sector-boundary"));
    await expectElement(wrapper, "#sector-boundary-input");
    expect(wrapper.get('[data-testid="sector-partial"]').text()).toBe("2");
    await wrapper.get("#sector-boundary-input").setValue("5");
    expect(wrapper.get('[data-testid="sector-full"]').text()).toBe("1");
    await wrapper.get("#sector-format").setValue("4Kn");
    expect(wrapper.find('[data-testid="sector-result"]').exists()).toBe(false);
    await wrapper.get("#sector-bias").setValue("");
    expect(wrapper.get('[data-testid="sector-touched"]').text()).toBe("Unknown");
  });

  it("converts CPU affinity and removes stale masks after invalid edits", async () => {
    const wrapper = await mountPage(toolPath("en", "cpu-affinity"));
    await expectElement(wrapper, "#cpu-affinity-input");
    const result = () => wrapper.find('[data-testid="affinity-result"]');
    expect(result().text()).toContain("0xd0f");
    await wrapper.get("#cpu-affinity-input").setValue("0x180000000");
    expect(result().text()).toContain("31-32");
    await wrapper.get("#cpu-affinity-input").setValue("256");
    expect(result().exists()).toBe(false);
  });

  it("recomputes CSS widths and removes invalid results", async () => {
    const wrapper = await mountPage(toolPath("en", "css-width"));
    await expectElement(wrapper, "#css-width-input");
    const total = () => wrapper.find('[data-testid="border-box-total"]');
    expect(total().text()).toBe("320 px");
    await wrapper.get("#css-width-max-width").setValue("none");
    expect(total().text()).toBe("400 px");
    await wrapper.get("#css-width-padding").setValue("-1");
    expect(total().exists()).toBe(false);
    await wrapper.get('[data-testid="width-reset"]').trigger("click");
    expect(total().text()).toBe("320 px");
  });

  it("keeps the stacking preview in sync with edits and resets", async () => {
    const wrapper = await mountPage(toolPath("en", "stacking-context"));
    await expectElement(wrapper, "#stacking-context-input");
    const order = () => wrapper.find('[data-testid="stack-order"]');
    expect(order().text()).toBe("A → B → C");
    await wrapper.get('[data-testid="stack-toggle"]').trigger("click");
    expect(order().text()).toBe("A → C → B");
    await wrapper.get("#stacking-context-C").setValue("10000");
    expect(order().exists()).toBe(false);
    await wrapper.get('[data-testid="stack-reset"]').trigger("click");
    expect(order().text()).toBe("A → B → C");
  });

  it("checks SOA wraparound and removes stale comparisons", async () => {
    const wrapper = await mountPage(toolPath("en", "dns-serial"));
    await expectElement(wrapper, "#dns-serial-input");
    await wrapper.get('[data-testid="dns-serial-sample"]').trigger("click");
    const result = () => wrapper.find('[data-testid="dns-serial-result"]');
    expect(result().text()).toContain("newer");
    await wrapper.get("#dns-serial-candidate").setValue("2147483646");
    expect(result().text()).toContain("undefined");
    await wrapper.get("#dns-serial-input").setValue("-1");
    expect(result().exists()).toBe(false);
    await wrapper.get("#dns-serial-input").setValue("2147483646");
    expect(result().text()).toContain("equal");
    await wrapper.get('[data-testid="dns-serial-clear"]').trigger("click");
    expect(result().exists()).toBe(false);
  });

  it("recomputes NUMERIC after precision, scale and value changes on the Vapor route", async () => {
    const wrapper = await mountPage(toolPath("en", "pg-numeric"));
    await expectElement(wrapper, "#pg-numeric-input");
    const value = wrapper.get<HTMLInputElement>("#pg-numeric-input");
    const precision = wrapper.get<HTMLInputElement>("#pg-numeric-precision");
    const scale = wrapper.get<HTMLInputElement>("#pg-numeric-scale");
    const output = () => wrapper.get('[data-testid="pg-numeric-output"]').text();
    const hasCopy = () => wrapper.find('[data-testid="pg-numeric-result"] button').exists();
    await wrapper.get('[data-testid="pg-numeric-sample"]').trigger("click");
    expect(output()).toBe("1000.00");
    expect(hasCopy()).toBe(false);
    await precision.setValue("6");
    expect(hasCopy()).toBe(true);
    await scale.setValue("-3");
    await value.setValue("-98500");
    expect(output()).toBe("-99000");
    await scale.setValue("1001");
    expect(wrapper.get('[role="alert"]').text()).toContain("−1000");
    expect(wrapper.find('[data-testid="pg-numeric-result"]').exists()).toBe(false);
    await scale.setValue("0");
    expect(output()).toBe("-98500");
    await wrapper.get('[data-testid="pg-numeric-clear"]').trigger("click");
    expect(value.element.value).toBe("");
    expect(precision.element.value).toBe("5");
    expect(scale.element.value).toBe("2");
    expect(wrapper.find('[data-testid="pg-numeric-result"]').exists()).toBe(false);
  });

  it("steps across a drop-frame boundary and rejects skipped labels on the Vapor route", async () => {
    const wrapper = await mountPage(toolPath("en", "frame-timecode"));
    await expectElement(wrapper, "#frame-timecode-input");
    const position = wrapper.get<HTMLInputElement>("#frame-timecode-input");
    const output = () => wrapper.get('[data-testid="frame-output"]').text();
    await position.setValue("671");
    expect(output()).toBe("00:00:27:23");
    expect(wrapper.get('[data-testid="frame-ordinal"]').text()).toBe("672");
    await wrapper.get('[data-testid="frame-sample"]').trigger("click");
    expect(output()).toBe("00:00:59;29");
    await wrapper.get('[data-testid="frame-next"]').trigger("click");
    expect(output()).toBe("00:01:00;02");
    await position.setValue("00:01:00;00");
    expect(wrapper.find('[data-testid="frame-result"]').exists()).toBe(false);
    expect(wrapper.get('[role="alert"]').text()).toContain("skipped");
    await position.setValue("00:01:00;02");
    expect(output()).toBe("1800");
    await wrapper.get('[data-testid="frame-previous"]').trigger("click");
    expect(position.element.value).toBe("00:00:59;29");
    expect(output()).toBe("1799");
    await wrapper.get("#frame-rate").setValue("29.97 NDF");
    expect(wrapper.get('[role="alert"]').text()).toContain("HH:MM:SS:FF");
    await wrapper.get('[data-testid="frame-clear"]').trigger("click");
    expect(position.element.value).toBe("");
    expect(wrapper.find('[role="alert"]').exists()).toBe(false);
  });

  it("checks WebVTT timing through the Vapor route and clears invalidated ranges", async () => {
    const wrapper = await mountPage(toolPath("en", "webvtt"));
    await expectElement(wrapper, "#webvtt-input");
    await wrapper.get('[data-testid="webvtt-sample"]').trigger("click");
    const editor = wrapper.get<HTMLTextAreaElement>("#webvtt-input");
    const sample = editor.element.value;
    const report = '[data-testid="webvtt-report"]';
    expect(wrapper.get(report).text()).toContain("Lines 3, 6 · 500 ms");
    await editor.setValue(sample.replace("00:02.500", "00:00.500"));
    expect(wrapper.find(report).exists()).toBe(false);
    expect(wrapper.get('[role="alert"]').text()).toContain("Line 6 starts earlier");
    await editor.setValue(sample.replace("00:02.500", "00:03.000"));
    expect(wrapper.get(report).text()).toContain("No simultaneous cues");
    await editor.setValue("");
    expect(wrapper.find(report).exists()).toBe(false);
  });

  it("recomputes sequence headroom through the Vapor route and discards invalid snapshots", async () => {
    const wrapper = await mountPage(toolPath("en", "pg-sequence"));
    await expectElement(wrapper, "#pg-sequence-input");
    await wrapper.get('[data-testid="pg-sequence-sample"]').trigger("click");
    const editor = wrapper.get<HTMLTextAreaElement>("#pg-sequence-input");
    const remaining = '[data-testid="pg-sequence-remaining"]';
    expect(wrapper.findAll(remaining).map(row => row.text())).toEqual(["0", "2"]);
    const sample = editor.element.value;
    await editor.setValue(sample.replace("9223372036854775802", "9223372036854775804"));
    expect(wrapper.findAll(remaining).map(row => row.text())).toEqual(["0", "1"]);
    await editor.setValue("schemaname,wrong");
    expect(wrapper.find('[data-testid="pg-sequence-report"]').exists()).toBe(false);
    expect(wrapper.get('[role="alert"]').text()).toContain("CSV header");
  });

  it("previews PostgreSQL identifier collisions through the Vapor route and invalidates rejected edits", async () => {
    const wrapper = await mountPage(toolPath("en", "pg-identifier"));
    await expectElement(wrapper, "#pg-identifier-input");
    const editor = wrapper.get<HTMLTextAreaElement>("#pg-identifier-input");
    const groups = '[data-testid="pg-identifier-group"]';
    const rows = '[data-testid="pg-identifier-row"]';
    await wrapper.get('[data-testid="pg-identifier-sample"]').trigger("click");
    expect(wrapper.get(groups).text()).toContain("Lines 1, 2");
    await wrapper.get("#pg-identifier-mode").setValue("fold-ascii");
    expect(wrapper.get(groups).text()).toContain('"orders"');
    expect(wrapper.get(groups).text()).toContain("Lines 3, 4");
    expect(wrapper.findAll('[data-testid="pg-identifier-row-error"]')).toHaveLength(2);

    editor.element.select();
    const paste = new Event("paste", { bubbles: true, cancelable: true });
    Object.defineProperty(paste, "clipboardData", { value: { getData: () => "name\ranother" } });
    expect(editor.element.dispatchEvent(paste)).toBe(false);
    await nextTick();
    expect(wrapper.findAll(rows)).toHaveLength(0);
    expect(wrapper.get("#pg-identifier-error").text()).toContain("standalone CR");

    await editor.setValue("Orders\n\norders");
    expect(wrapper.get(groups).text()).toContain("Lines 1, 3");
    expect(wrapper.find("#pg-identifier-error").exists()).toBe(false);
    await wrapper.get('[data-testid="pg-identifier-clear"]').trigger("click");
    expect(editor.element.value).toBe("");
    expect(wrapper.get<HTMLSelectElement>("#pg-identifier-mode").element.value).toBe("preserve");
    expect(wrapper.findAll(rows)).toHaveLength(0);
  });

  it("compares pasted hreflang heads in the real Vapor tool and removes invalidated results", async () => {
    const wrapper = await mountPage(toolPath("en", "hreflang"));
    await expectElement(wrapper, "#hreflang-a-head");
    const result = '[data-testid="hreflang-result"]';
    const status = '[data-testid="apply-control"]';
    expect(wrapper.find(result).exists()).toBe(false);
    expect(wrapper.get('[data-testid="hreflang-incomplete"]').text()).toContain("both URLs");

    await wrapper.get('[data-testid="hreflang-sample"]').trigger("click");
    const head = wrapper.get<HTMLTextAreaElement>("#hreflang-a-head");
    const url = wrapper.get<HTMLTextAreaElement>("#hreflang-a-url");
    expect(wrapper.get(result).text()).toContain("The submitted pair matches");
    expect(wrapper.get('[data-testid="hreflang-announcement"]').text()).toBe("The submitted pair matches");
    expect(wrapper.findAll('[data-testid="hreflang-row"]')).toHaveLength(8);
    await url.setValue("https://example.test/ja");
    expect(wrapper.get(result).text()).toContain("Missing self-reference");
    await url.setValue(HREFLANG_SAMPLE.a.url);
    expect(wrapper.get(result).text()).toContain("The submitted pair matches");

    head.element.setSelectionRange(0, head.element.value.length);
    const paste = new Event("paste", { bubbles: true, cancelable: true });
    Object.defineProperty(paste, "clipboardData", {
      value: { getData: () => "é".repeat(HREFLANG_LIMITS.headBytes / 2) + "\r\n" },
    });
    head.element.dispatchEvent(paste);
    await nextTick();
    expect(paste.defaultPrevented).toBe(true);
    expect(wrapper.find(result).exists()).toBe(false);
    expect(wrapper.text()).toContain("The edit was rejected");
    await head.setValue(HREFLANG_SAMPLE.a.head);
    expect(wrapper.get(result).text()).toContain("The submitted pair matches");

    controlExecutionClock();
    await head.setValue("<!--" + "a".repeat(HREFLANG_LIMITS.instantCharacters) + "-->" + HREFLANG_SAMPLE.a.head);
    expect(wrapper.get(status).attributes("data-status")).toBe("pending");
    expect(wrapper.find(result).exists()).toBe(false);
    await wrapper.get('[data-testid="hreflang-cancel"]').trigger("click");
    await advanceExecutionClock(800);
    expect(wrapper.get(status).attributes("data-status")).toBe("cancelled");
    expect(wrapper.find(result).exists()).toBe(false);
    await wrapper.get('[data-testid="hreflang-clear"]').trigger("click");
    expect(wrapper.get<HTMLTextAreaElement>("#hreflang-a-head").element.value).toBe("");
    expect(wrapper.get('[data-testid="hreflang-announcement"]').text()).toBe("");
  });

  it("uses the public URL language ahead of saved preferences and preserves static guide content", async () => {
    settings.preferences.locale = "ja";
    const guide = document.createElement("article");
    guide.id = "page-guide";
    guide.dataset.tool = "url";
    guide.dataset.locale = "en";
    guide.innerHTML = "<h1>URL parser guide</h1><p>Static usage remains available.</p>";
    document.body.append(guide);
    const wrapper = await mountPage(toolPath("en", "url"));
    await expectElement(wrapper, "#url-input");
    expect(settings.preferences.locale).toBe("en");
    expect(document.documentElement.lang).toBe("en");
    expect(document.title).toBe(`${i18n.global.t("tool.url.name")} — Army Knife`);
    expect(wrapper.get(".workbench-title h2").text()).toBe(i18n.global.t("tool.url.name"));
    expect(wrapper.find(".workbench-title h1").exists()).toBe(false);
    expect(document.getElementById("page-guide")).toBe(guide);
    expect(guide.textContent).toContain("Static usage remains available.");
  });

  it("renders ordinary links with readable destinations and preserves modified click behavior", async () => {
    const wrapper = await mountApp();
    const link = wrapper.get('[data-testid="tool-card-cidr"]');
    expect(link.attributes("href")).toBe(toolPath("en", "cidr"));
    expect(wrapper.get("a.brand").attributes("href")).toBe(localeHomePath("en"));
    const click = new MouseEvent("click", { bubbles: true, cancelable: true, ctrlKey: true });
    link.element.dispatchEvent(click);
    expect(click.defaultPrevented).toBe(false);
  });

  it("does not show the collection for an unknown pathname", async () => {
    const wrapper = await mountPage("/army-knife/en/tools/not-a-tool/");
    expect(wrapper.find('[data-testid="page-not-found"]').exists()).toBe(true);
    expect(wrapper.find('[data-testid^="tool-card-"]').exists()).toBe(false);
    expect(wrapper.find("textarea").exists()).toBe(false);
  });

  it("preserves homepage category and favorite navigation without adding input data to the URL", async () => {
    settings.preferences.favorites = ["cidr"];
    const wrapper = await mountPage(`${localeHomePath("en")}#category-network`);
    expect(wrapper.find('[data-testid="tool-card-cidr"]').exists()).toBe(true);
    expect(wrapper.find('[data-testid="tool-card-csv"]').exists()).toBe(false);
    const favorites = wrapper.get('a[href="/army-knife/en/#favorites"]');
    expect(favorites.text()).toContain("Favorites");
    window.history.replaceState(null, "", `${localeHomePath("en")}#favorites`);
    window.dispatchEvent(new HashChangeEvent("hashchange"));
    await flushPromises();
    expect(wrapper.findAll('[data-testid^="tool-card-"]')).toHaveLength(1);
    expect(wrapper.find('[data-testid="tool-card-cidr"]').exists()).toBe(true);
  });

  it("shows the complementary tools and keeps every DevToys overlap off by default", async () => {
    const wrapper = await mountApp();
    const cards = wrapper
      .findAll('[data-testid^="tool-card-"]')
      .map((card) => card.attributes("data-testid"))
      .sort();
    expect(cards).toEqual(tools.filter(tool => !tool.devtoys).map(tool => "tool-card-" + tool.id).sort());
    expect(wrapper.find(".tool-panel").exists()).toBe(false);
    expect(setFontLocale).toHaveBeenCalledWith("en");
  });

  it.each(["sets", "json-format", "contrast", "radix"])(
    "keeps the disabled %s tool URL and does not instantiate its component",
    async (id) => {
      const wrapper = await mountApp(`#/tool/${id}`);
      expect(wrapper.find(`[data-testid="tool-card-${id}"]`).exists()).toBe(false);
      expect(wrapper.find('[data-testid="tool-disabled"]').exists()).toBe(true);
      expect(wrapper.get('[data-testid="disabled-settings"]').text()).toBe("Settings");
      expect(window.location.pathname).toBe(`/army-knife/en/tools/${id}/`);
      expect(wrapper.find(".tool-panel").exists()).toBe(false);
      expect(wrapper.find(".result-panel").exists()).toBe(false);
      expect(wrapper.find("textarea").exists()).toBe(false);
    },
  );

  it("applies small JSON edits immediately and replaces the previous structural result", async () => {
    const wrapper = await mountApp("#/tool/json-diff");
    await expectElement(wrapper, "#json-left");
    await wrapper.get("#json-left").setValue('{"a/b":1,"remove":false,"stay":true}');
    await wrapper.get("#json-right").setValue('{"a/b":2,"add":"new","stay":true}');
    await flushPromises();
    expect(wrapper.get('[data-testid="apply-control"]').attributes("data-mode")).toBe("instant");
    expect(wrapper.find('[data-testid="apply-now"]').exists()).toBe(false);

    const rows = wrapper
      .findAll(".diff-table tbody tr")
      .map((row) => row.findAll("th, td").map((cell) => cell.text()));
    expect(rows).toEqual([
      ["Changed", "/a~1b", "1", "2"],
      ["Added", "/add", "—", '"new"'],
      ["Removed", "/remove", "false", "—"],
    ]);
    expect(wrapper.findAll(".metric").map((metric) => metric.text())).toEqual([
      "Added1",
      "Removed1",
      "Changed1",
    ]);
    expect(wrapper.find('[role="alert"]').exists()).toBe(false);

    await wrapper.get("#json-left").setValue('{"a/b":2,"add":"new","stay":true}');
    await flushPromises();
    expect(wrapper.find(".equal-state").exists()).toBe(true);
    expect(wrapper.find(".diff-table").exists()).toBe(false);
    await wrapper.get("#json-left").setValue("{");
    await flushPromises();
    expect(wrapper.find(".result-panel").exists()).toBe(false);
    expect(wrapper.find('[role="alert"]').exists()).toBe(true);
  });

  it("applies real Unicode and CIDR edits without an Apply action", async () => {
    const wrapper = await mountApp("#/tool/unicode");
    await expectElement(wrapper, "#unicode-input");
    await wrapper.get("#unicode-input").setValue("a\u200bb");
    await flushPromises();
    expect(wrapper.get(".unicode-table").text()).toContain("U+200B");
    expect(wrapper.get('[data-testid="apply-control"]').attributes("data-mode")).toBe("instant");
    expect(wrapper.find('[data-testid="apply-now"]').exists()).toBe(false);

    await route("#/tool/cidr");
    await expectElement(wrapper, "#cidr-input");
    await wrapper.get("#cidr-input").setValue("192.0.2.129/25");
    await flushPromises();
    expect(wrapper.get(".cidr-network code").text()).toBe("192.0.2.128/25");
    expect(wrapper.get(".cidr-wide-metric .metric-value").text()).toBe("128");
    expect(wrapper.find('[data-testid="apply-now"]').exists()).toBe(false);
    await wrapper.get("#cidr-input").setValue("invalid");
    await flushPromises();
    expect(wrapper.find(".result-panel").exists()).toBe(false);
    expect(wrapper.find('[role="alert"]').exists()).toBe(true);
  });

  it("defers large radix input and applies only the latest value on demand", async () => {
    controlExecutionClock();
    settings.preferences.enabledTools.push("radix");
    settings.preferences.autoApply = false;
    const wrapper = await mountApp("#/tool/radix");
    await expectElement(wrapper, "#quick-input");
    const control = () => wrapper.get('[data-testid="apply-control"]');
    await wrapper.get("#quick-input").setValue("1".repeat(2_048));
    await flushPromises();
    expect(control().attributes("data-mode")).toBe("deferred");
    expect(control().attributes("data-status")).toBe("manual");
    expect(wrapper.find(".result-panel").exists()).toBe(false);

    await advanceExecutionClock(1_600);
    expect(wrapper.find(".result-panel").exists()).toBe(false);
    await wrapper.get('[data-testid="apply-now"]').trigger("click");
    await flushPromises();
    expect(control().attributes("data-status")).toBe("applied");
    expect(wrapper.findAll('[data-testid="quick-output-row"]')[2]!.get("td code").text()).toBe("1".repeat(2_048));

    await wrapper.get("#quick-input").setValue("2".repeat(2_048));
    await flushPromises();
    expect(wrapper.find(".result-panel").exists()).toBe(false);
    expect(control().attributes("data-status")).toBe("manual");
    await wrapper.get('[data-testid="apply-now"]').trigger("click");
    await flushPromises();
    expect(wrapper.findAll('[data-testid="quick-output-row"]')[2]!.get("td code").text()).toBe("2".repeat(2_048));
  });

  it("debounces large JSON, switches to manual apply, and discards outdated results", async () => {
    controlExecutionClock();
    const wrapper = await mountApp("#/tool/json-diff");
    await expectElement(wrapper, "#json-left");
    const document = (revision: number) => JSON.stringify({ payload: "x".repeat(8300), revision });
    await wrapper.get("#json-left").setValue(document(1));
    await wrapper.get("#json-right").setValue(document(2));
    await flushPromises();
    const control = () => wrapper.get('[data-testid="apply-control"]');
    expect(control().attributes("data-mode")).toBe("deferred");
    expect(control().attributes("data-status")).toBe("pending");
    expect(wrapper.find(".result-panel").exists()).toBe(false);
    await advanceExecutionClock(799);
    expect(wrapper.find(".result-panel").exists()).toBe(false);
    await advanceExecutionClock(1);
    expect(wrapper.get(".diff-table tbody tr").text()).toContain("/revision");
    expect(control().attributes("data-status")).toBe("applied");

    await wrapper.get('[data-testid="auto-apply-toggle"]').setValue(false);
    await wrapper.get("#json-left").setValue(document(3));
    await flushPromises();
    expect(control().attributes("data-status")).toBe("manual");
    expect(wrapper.find(".result-panel").exists()).toBe(false);
    await advanceExecutionClock(1600);
    expect(wrapper.find(".result-panel").exists()).toBe(false);
    await wrapper.get('[data-testid="apply-now"]').trigger("click");
    await flushPromises();
    expect(
      wrapper
        .get(".diff-table tbody tr")
        .findAll("th, td")
        .map((cell) => cell.text()),
    ).toEqual(["Changed", "/revision", "3", "2"]);
    expect(settings.preferences.autoApply).toBe(false);
    expect(JSON.parse(localStorage.getItem(STORAGE_KEY)!).autoApply).toBe(false);

    await wrapper.get("#json-left").setValue(document(2));
    await wrapper.get('[data-testid="auto-apply-toggle"]').setValue(true);
    await flushPromises();
    expect(control().attributes("data-status")).toBe("pending");
    expect(wrapper.find(".result-panel").exists()).toBe(false);
    await advanceExecutionClock(799);
    expect(wrapper.find(".result-panel").exists()).toBe(false);
    await advanceExecutionClock(1);
    expect(wrapper.find(".equal-state").exists()).toBe(true);
    expect(wrapper.find(".diff-table").exists()).toBe(false);
  });

  it("repairs an oversized encoded URL by shortening or removing its query value", async () => {
    const wrapper = await mountApp("#/tool/url");
    await expectElement(wrapper, "#url-input");
    // The raw Unicode input fits the input limit. Percent encoding expands the
    // generated URL past the output limit, so editing must retain the raw base.
    const value = "あ".repeat(2000);
    await wrapper.get("#url-input").setValue(`https://example.test/?x=${value}`);
    await flushPromises();
    expect(wrapper.find('[data-testid="query-value-0"]').exists()).toBe(true);
    expect(wrapper.find('[role="alert"]').exists()).toBe(true);
    expect(wrapper.find('[data-testid="url-output"]').exists()).toBe(false);

    await wrapper.get('[data-testid="query-value-0"]').setValue("short");
    await flushPromises();
    expect(wrapper.get('[data-testid="url-output"]').text()).toBe("https://example.test/?x=short");
    expect(wrapper.find('[role="alert"]').exists()).toBe(false);

    await wrapper.get('[data-testid="query-value-0"]').setValue(value);
    await flushPromises();
    expect(wrapper.find('[role="alert"]').exists()).toBe(true);
    await wrapper.get('[data-testid="query-remove-0"]').trigger("click");
    await flushPromises();
    expect(wrapper.get('[data-testid="url-output"]').text()).toBe("https://example.test/");
    expect(wrapper.find('[role="alert"]').exists()).toBe(false);
  });

  it("discards CSV and log input when routing between tools and only stores preferences", async () => {
    // This spy calls through if invoked: no successful WASM response is mocked.
    // Navigating before the debounce deadline must cancel the reserved work.
    const runEngine = vi.spyOn(engine, "runEngine");
    controlExecutionClock();
    const marker = "PRIVATE_APP_INPUT_2647";
    const wrapper = await mountApp("#/tool/csv");
    await expectElement(wrapper, "#csv-input");
    await wrapper.get("#csv-input").setValue(`id,secret\n1,${marker}`);
    await flushPromises();
    expect(wrapper.get('[data-testid="apply-control"]').attributes("data-status")).toBe("pending");
    await wrapper.get('button[aria-label="Add to favorites"]').trigger("click");
    await advanceExecutionClock(799);
    expect(runEngine).not.toHaveBeenCalled();

    await route("#/tool/logs");
    await expectElement(wrapper, "#logs-input");
    expect((wrapper.get("#logs-input").element as HTMLTextAreaElement).value).toBe("");
    expect(wrapper.find("#csv-input").exists()).toBe(false);
    await advanceExecutionClock(1);
    expect(runEngine).not.toHaveBeenCalled();
    await wrapper.get("#logs-input").setValue(`ERROR ${marker}`);
    await flushPromises();
    expect(wrapper.get('[data-testid="apply-control"]').attributes("data-status")).toBe("pending");

    await route("#/tool/csv");
    await expectElement(wrapper, "#csv-input");
    expect((wrapper.get("#csv-input").element as HTMLTextAreaElement).value).toBe("");
    await advanceExecutionClock(1600);
    expect(wrapper.find(".result-panel").exists()).toBe(false);
    expect(runEngine).not.toHaveBeenCalled();

    expect(Object.keys(localStorage)).toEqual([STORAGE_KEY]);
    const saved = localStorage.getItem(STORAGE_KEY)!;
    expect(JSON.parse(saved)).toEqual({
      ...defaultPreferences("en"),
      favorites: ["csv"],
    });
    expect(saved).not.toContain(marker);
    expect(sessionStorage.length).toBe(0);
    expect(window.location.href).not.toContain(marker);
  });

  it("applies settings through the actual dialog and keeps the page when its tool is disabled", async () => {
    const wrapper = await mountApp();
    let dialog = await openSettings(wrapper);
    await dialog.get('[data-testid="theme-dark"]').trigger("click");
    await dialog.get('[data-testid="locale-select"]').setValue("ja");
    await dialog.get('[data-testid="toggle-json-format"]').trigger("click");
    await flushPromises();

    expect(document.documentElement.classList.contains("dark")).toBe(true);
    expect(document.documentElement.style.colorScheme).toBe("dark");
    expect(document.documentElement.lang).toBe("ja");
    expect(setFontLocale).toHaveBeenLastCalledWith("ja");
    expect(dialog.get('[data-testid="theme-dark"]').attributes("aria-pressed")).toBe("true");
    expect(dialog.get('[data-testid="toggle-json-format"]').attributes("aria-checked")).toBe(
      "true",
    );
    expect(wrapper.get('[data-testid="settings-button"]').text()).toBe("日本語");
    expect(wrapper.get('[data-testid="tool-card-json-format"]').text()).toContain("JSON");
    expect(JSON.parse(localStorage.getItem(STORAGE_KEY)!)).toEqual({
      ...defaultPreferences("en"),
      theme: "dark",
      locale: "ja",
      enabledTools: [...defaultPreferences("en").enabledTools, "json-format"],
    });

    await dialog.get('[data-testid="settings-close"]').trigger("click");
    await route("#/tool/json-format");
    await expectElement(wrapper, "#json-left");
    dialog = await openSettings(wrapper);
    await dialog.get('[data-testid="toggle-json-format"]').trigger("click");
    await dialog.get('[data-testid="settings-close"]').trigger("click");
    await vi.waitFor(() => {
      expect(window.location.pathname).toBe(toolPath("ja", "json-format"));
      expect(wrapper.find("#json-left").exists()).toBe(false);
      expect(wrapper.find('[data-testid="tool-card-json-format"]').exists()).toBe(false);
      expect(wrapper.find('[data-testid="tool-disabled"]').exists()).toBe(true);
    });
    expect(JSON.parse(localStorage.getItem(STORAGE_KEY)!).enabledTools).not.toContain(
      "json-format",
    );
  });
});
