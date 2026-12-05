import { flushPromises, mount, type VueWrapper } from "@vue/test-utils";
import { defineComponent, h, vaporInteropPlugin } from "vue";
import { afterEach, beforeEach, describe, expect, it, vi } from "vite-plus/test";
import { i18n } from "@/i18n";
import { defaultPreferences, settings } from "@/lib/preferences";
import { JSON_PATCH_EXAMPLE_RESULT, JSON_PATCH_TARGET_SAMPLE } from "@/lib/tools/json-patch-sample";
import JsonPatchTool from "./JsonPatchTool.vue";

let wrapper: VueWrapper;
const copy = vi.fn(async (_text: string) => {});
const json = () => wrapper.find('[data-testid="json-patch-json"]');
const failure = () => wrapper.find('[data-testid="json-patch-failure"]');
const sample = () => wrapper.get('[data-testid="json-patch-sample"]').trigger("click");

beforeEach(() => {
  copy.mockClear();
  Object.defineProperty(navigator, "clipboard", { configurable: true, value: { writeText: copy } });
  Object.assign(settings.preferences, defaultPreferences("en"));
  i18n.global.locale.value = "en";
  wrapper = mount(defineComponent({ render: () => h("div", [h(JsonPatchTool)]) }), {
    global: { plugins: [vaporInteropPlugin, i18n] },
  });
});

afterEach(() => {
  wrapper.unmount();
  vi.useRealTimers();
});

describe("JSON Patch real Vapor view", () => {
  it("copies complete JSON on success and removes exports on the first failing test", async () => {
    expect(json().exists()).toBe(false);
    await sample();
    expect(json().text()).toBe(JSON_PATCH_EXAMPLE_RESULT);
    expect(copy).not.toHaveBeenCalled();
    await wrapper.get(".output-actions button").trigger("click");
    await flushPromises();
    expect(copy).toHaveBeenCalledWith(JSON_PATCH_EXAMPLE_RESULT);

    await wrapper.get("#json-patch-target").setValue(JSON_PATCH_TARGET_SAMPLE.replace('"a","b"', '"b","a"'));
    expect(failure().text()).toContain("Operation 2 failed");
    expect(failure().text()).toContain('"/items/0"');
    expect(wrapper.findAll('[data-testid="json-patch-row"]')).toHaveLength(1);
    expect(json().exists()).toBe(false);
    expect(wrapper.find(".output-actions").exists()).toBe(false);
  });

  it("keeps a rejected paste invalid when the other field is edited", async () => {
    await sample();
    const event = new Event("paste", { bubbles: true, cancelable: true });
    Object.defineProperty(event, "clipboardData", { value: { getData: () => "\r\n".repeat(8193) } });
    wrapper.get("#json-patch-target").element.dispatchEvent(event);
    await flushPromises();
    expect(event.defaultPrevented).toBe(true);
    expect(json().exists()).toBe(false);
    await wrapper.get("#json-patch-patch").setValue("[]");
    expect(json().exists()).toBe(false);
    await wrapper.get("#json-patch-target").setValue("null");
    expect(json().text()).toBe("null");
  });

  it("keeps JSON pasted with bare CR whitespace editable after checking raw bytes", async () => {
    await sample();
    const event = new Event("paste", { bubbles: true, cancelable: true });
    Object.defineProperty(event, "clipboardData", { value: { getData: () => "{\r\"items\":[]\r}" } });
    const target = wrapper.get<HTMLTextAreaElement>("#json-patch-target");
    target.element.select();
    target.element.dispatchEvent(event);
    await flushPromises();
    expect(event.defaultPrevented).toBe(true);
    expect(target.element.value).toBe("{\n\"items\":[]\n}");
    expect(target.element.readOnly).toBe(false);
    await target.setValue(JSON_PATCH_TARGET_SAMPLE);
    expect(json().text()).toBe(JSON_PATCH_EXAMPLE_RESULT);
  });

  it("defers a short patch when its operation count reaches the work threshold", async () => {
    await sample();
    const patch = JSON.stringify(Array(7).fill({ op: "test", path: "/items/0", value: "a" }));
    await wrapper.get("#json-patch-patch").setValue(patch);
    expect(wrapper.get('[data-testid="apply-control"]').attributes("data-status")).toBe("pending");
    expect(json().exists()).toBe(false);
  });

  it("clears exports during deferred work and stops the pending countdown", async () => {
    vi.useFakeTimers();
    await sample();
    expect(json().exists()).toBe(true);
    await wrapper.get("#json-patch-target").setValue("{}".padEnd(2049));
    const control = wrapper.get('[data-testid="apply-control"]');
    expect(control.attributes("data-status")).toBe("pending");
    expect(json().exists()).toBe(false);
    await vi.advanceTimersByTimeAsync(799);
    expect(control.attributes("data-status")).toBe("pending");
    await wrapper.get('[data-testid="json-patch-cancel"]').trigger("click");
    await vi.advanceTimersByTimeAsync(1000);
    expect(control.attributes("data-status")).toBe("cancelled");
    expect(json().exists()).toBe(false);
  });
});
