<script setup vapor lang="ts">
import { computed, reactive } from "vue";
import { Button } from "@/components/ui/button";
import EmptyResult from "@/components/EmptyResult.vue";
import { useAppI18n } from "@/i18n/useAppI18n";
import { ToolError } from "@/lib/tools/errors";
import { compareHttpVary, HTTP_VARY_LIMITS } from "@/lib/tools/http-vary";
import { HTTP_VARY_SAMPLE } from "@/lib/tools/http-vary-sample";

const { t } = useAppI18n();
const inputs = [
  { id: "vary", editorId: "http-vary-input", bytes: HTTP_VARY_LIMITS.varyBytes, rows: 2, parseErrors: ["HTTP_VARY_SYNTAX", "HTTP_VARY_SLOTS"] },
  { id: "original", editorId: "http-vary-original", bytes: HTTP_VARY_LIMITS.requestBytes, rows: 5, parseErrors: ["HTTP_VARY_ORIGINAL", "HTTP_VARY_ORIGINAL_LINES"] },
  { id: "later", editorId: "http-vary-later", bytes: HTTP_VARY_LIMITS.requestBytes, rows: 5, parseErrors: ["HTTP_VARY_LATER", "HTTP_VARY_LATER_LINES"] },
] as const;

type Input = (typeof inputs)[number];
type Rejection = "" | "HTTP_VARY_EDIT_SIZE" | "HTTP_VARY_EDIT_CR";
const values = reactive({ vary: "", original: "", later: "" });
const rejections = reactive<Record<Input["id"], Rejection>>({ vary: "", original: "", later: "" });
const analysis = computed(() => {
  if (inputs.some(({ id }) => rejections[id] !== "")) return { report: null, error: "" };
  if (inputs.every(({ id }) => values[id] === "")) return { report: null, error: "" };
  try {
    return { report: compareHttpVary(values.vary, values.original, values.later), error: "" };
  } catch (failure) {
    return { report: null, error: failure instanceof ToolError ? failure.code : "INTERNAL_ERROR" };
  }
});
const encoder = new TextEncoder();

function hasParseError(input: Input): boolean {
  return input.parseErrors.some(code => code === analysis.value.error);
}

function descriptions(input: Input): string {
  const prefix = input.editorId;
  if (rejections[input.id]) return prefix + "-help " + prefix + "-error";
  return prefix + "-help" + (hasParseError(input) ? " http-vary-parse-error" : "");
}

function acceptEdit(input: Input, value: string): boolean {
  if (value.length > input.bytes || encoder.encode(value).byteLength > input.bytes) {
    rejections[input.id] = "HTTP_VARY_EDIT_SIZE";
  } else if (/\r(?!\n)/.test(value)) {
    rejections[input.id] = "HTTP_VARY_EDIT_CR";
  } else {
    rejections[input.id] = "";
    return true;
  }
  return false;
}

function onInput(event: Event, input: Input) {
  const editor = event.currentTarget as HTMLTextAreaElement;
  if (acceptEdit(input, editor.value)) values[input.id] = editor.value;
  else editor.value = values[input.id];
}

function onPaste(event: ClipboardEvent, input: Input) {
  const pasted = event.clipboardData?.getData("text/plain");
  if (!pasted) return;
  const editor = event.currentTarget as HTMLTextAreaElement;
  const { selectionStart, selectionEnd, value } = editor;
  if (pasted.length > input.bytes) {
    event.preventDefault();
    rejections[input.id] = "HTTP_VARY_EDIT_SIZE";
    return;
  }
  const candidate = value.slice(0, selectionStart) + pasted + value.slice(selectionEnd);
  if (!acceptEdit(input, candidate)) {
    event.preventDefault();
  } else if (pasted.includes("\r")) {
    // Check the pasted UTF-8 budget before the textarea normalizes CRLF.
    event.preventDefault();
    editor.setRangeText(pasted.replaceAll("\r\n", "\n"), selectionStart, selectionEnd, "end");
    values[input.id] = editor.value;
  }
}

function replace(sample: boolean) {
  for (const { id } of inputs) {
    values[id] = sample ? HTTP_VARY_SAMPLE[id] : "";
    rejections[id] = "";
  }
}
</script>

<template>
  <div class="tool-panel">
    <div class="tool-toolbar">
      <div class="toolbar-label">{{ t("labels.input") }}</div>
      <div class="control-row">
        <Button variant="outline" size="sm" data-testid="http-vary-sample" @click="replace(true)">{{ t("actions.sample") }}</Button>
        <Button variant="ghost" size="sm" data-testid="http-vary-clear" @click="replace(false)">{{ t("actions.clear") }}</Button>
      </div>
    </div>
    <div class="vary-inputs">
      <div v-for="input in inputs" :key="input.id" class="code-field">
        <label class="field-label" :for="input.editorId">{{ t("httpVary.input." + input.id) }}</label>
        <textarea
          :id="input.editorId"
          :value="values[input.id]"
          :rows="input.rows"
          class="code-editor w-full border-input focus-visible:border-ring focus-visible:ring-ring/50 outline-none focus-visible:ring-3"
          spellcheck="false"
          autocapitalize="off"
          autocomplete="off"
          autocorrect="off"
          :aria-invalid="Boolean(rejections[input.id] || hasParseError(input))"
          :aria-describedby="descriptions(input)"
          @input="onInput($event, input)"
          @paste="onPaste($event, input)"
          @dragover.prevent
          @drop.prevent
        />
        <p :id="input.editorId + '-help'" class="input-footnote">
          {{ t(input.id === "vary" ? "httpVary.varyHelp" : "httpVary.requestHelp") }}
        </p>
        <p v-if="rejections[input.id]" :id="input.editorId + '-error'" class="error-panel" role="alert">
          {{ t("errors." + rejections[input.id]) }}
        </p>
      </div>
    </div>
    <p class="hint">{{ t("httpVary.scope") }}</p>
  </div>
  <p v-if="analysis.error" id="http-vary-parse-error" class="error-panel" role="alert">{{ t("errors." + analysis.error) }}</p>
  <p class="sr-only" role="status" aria-atomic="true">{{ analysis.report ? t("httpVary.outcome." + analysis.report.outcome) : "" }}</p>
  <section v-if="analysis.report" class="result-panel" data-testid="http-vary-result">
    <div class="result-header">
      <h2 data-testid="http-vary-outcome">{{ t("httpVary.outcome." + analysis.report.outcome) }}</h2>
    </div>
    <ul v-if="analysis.report.fields.length" class="vary-fields">
      <li v-for="field in analysis.report.fields" :key="field.name" :data-result="field.result" data-testid="http-vary-field">
        <div class="vary-field-summary">
          <code>{{ field.name }}</code>
          <strong>{{ t("httpVary.field." + field.result) }}</strong>
        </div>
        <p>{{ t("httpVary.reason." + field.reason) }} {{ t("httpVary.lines", { original: field.originalLines, later: field.laterLines }) }}</p>
      </li>
    </ul>
  </section>
  <EmptyResult v-else />
</template>

<style scoped>
.vary-inputs {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1rem;
  margin-block: 1rem;
}
.code-field:first-child { grid-column: 1 / -1; }
.code-field { min-width: 0; }
.vary-fields { display: grid; gap: .6rem; margin-top: .8rem; }
.vary-fields li { border: 1px solid var(--border); border-radius: .5rem; padding: .7rem .85rem; }
.vary-fields p { color: var(--muted-foreground); margin-top: .25rem; }
.vary-field-summary { display: flex; justify-content: space-between; flex-wrap: wrap; gap: .25rem .75rem; }
.vary-field-summary code { min-width: 0; overflow-wrap: anywhere; }
@media (max-width: 640px) {
  .vary-inputs { grid-template-columns: minmax(0, 1fr); }
}
</style>
