<script setup vapor lang="ts">
import { computed, reactive } from "vue";
import { Button } from "@/components/ui/button";
import EmptyResult from "@/components/EmptyResult.vue";
import { useAppI18n } from "@/i18n/useAppI18n";
import { CSS_FONT_WEIGHT_SAMPLE, exceedsFontWeightLimit, inspectFontWeight } from "@/lib/tools/css-font-weight";

const { t } = useAppI18n();
const fields = ["request", "faces"] as const;
type Field = (typeof fields)[number];
const values = reactive({ request: "", faces: "" });
const rejected = reactive<Record<Field, "" | "requestSize" | "facesSize" | "newline">>({ request: "", faces: "" });
const analysis = computed(() => {
  if (rejected.request || rejected.faces || !values.request || !values.faces) return null;
  return inspectFontWeight(values.request, values.faces);
});
const report = computed(() => analysis.value && "weight" in analysis.value ? analysis.value : null);

function errorFor(field: Field) {
  if (rejected[field]) return t("cssFontWeight.error." + rejected[field]);
  const result = analysis.value;
  if (!result || !("error" in result)) return "";
  if (field === "request" && (result.error === "request" || result.error === "requestSize")) {
    return t("cssFontWeight.error." + result.error);
  }
  if (field === "faces" && result.error !== "request" && result.error !== "requestSize") {
    return t("cssFontWeight.error." + result.error, { line: result.error === "face" ? result.line : 0 });
  }
  return "";
}

function acceptEdit(field: Field, value: string): boolean {
  rejected[field] = exceedsFontWeightLimit(value, field)
    ? (field === "request" ? "requestSize" : "facesSize")
    : /\r(?!\n)/.test(value) ? "newline" : "";
  return !rejected[field];
}

function onInput(event: Event, field: Field) {
  const editor = event.currentTarget as HTMLTextAreaElement;
  if (acceptEdit(field, editor.value)) values[field] = editor.value;
  else editor.value = values[field];
}

function onPaste(event: ClipboardEvent, field: Field) {
  const pasted = event.clipboardData?.getData("text/plain");
  if (!pasted) return;
  const editor = event.currentTarget as HTMLTextAreaElement;
  const { value, selectionStart, selectionEnd } = editor;
  if (!acceptEdit(field, pasted) || !acceptEdit(field, value.slice(0, selectionStart) + pasted + value.slice(selectionEnd))) {
    event.preventDefault();
  } else if (pasted.includes("\r")) {
    event.preventDefault();
    editor.setRangeText(pasted.replaceAll("\r\n", "\n"), selectionStart, selectionEnd, "end");
    values[field] = editor.value;
  }
}

function replace(sample: boolean) {
  for (const field of fields) {
    values[field] = sample ? CSS_FONT_WEIGHT_SAMPLE[field] : "";
    rejected[field] = "";
  }
}
</script>

<template>
  <div class="tool-panel">
    <div class="tool-toolbar">
      <div class="toolbar-label">{{ t("labels.input") }}</div>
      <div class="control-row">
        <Button variant="outline" size="sm" data-testid="css-font-weight-sample" @click="replace(true)">{{ t("actions.sample") }}</Button>
        <Button variant="ghost" size="sm" data-testid="css-font-weight-clear" @click="replace(false)">{{ t("actions.clear") }}</Button>
      </div>
    </div>
    <div v-for="field in fields" :key="field" class="code-field">
      <label class="field-label" :for="'css-font-weight-' + field">{{ t("cssFontWeight.input." + field) }}</label>
      <textarea
        :id="'css-font-weight-' + field"
        :value="values[field]"
        :rows="field === 'request' ? 1 : 5"
        class="code-editor w-full border-input focus-visible:border-ring focus-visible:ring-ring/50 outline-none focus-visible:ring-3"
        spellcheck="false"
        autocapitalize="off"
        autocomplete="off"
        autocorrect="off"
        :aria-invalid="Boolean(errorFor(field))"
        :aria-describedby="'css-font-weight-' + field + '-help' + (errorFor(field) ? ' css-font-weight-' + field + '-error' : '')"
        @input="onInput($event, field)"
        @paste="onPaste($event, field)"
        @dragover.prevent
        @drop.prevent
      />
      <p :id="'css-font-weight-' + field + '-help'" class="input-footnote">{{ t("cssFontWeight.help." + field) }}</p>
      <p v-if="errorFor(field)" :id="'css-font-weight-' + field + '-error'" class="error-panel" role="alert">{{ errorFor(field) }}</p>
    </div>
    <p class="hint">{{ t("cssFontWeight.scope") }}</p>
  </div>
  <p class="sr-only" role="status" aria-atomic="true">
    {{ report ? t("cssFontWeight.matched", { weight: report.weight }) + " " + t("cssFontWeight.candidates", { lines: report.lines.join(", ") }) : "" }}
  </p>
  <section v-if="report" class="result-panel" data-testid="css-font-weight-result">
    <div class="result-header">
      <h2 data-testid="css-font-weight-match">{{ t("cssFontWeight.matched", { weight: report.weight }) }}</h2>
    </div>
    <p class="hint" data-testid="css-font-weight-phase">{{ t("cssFontWeight.phase." + report.phase) }}</p>
    <p class="candidate-lines" data-testid="css-font-weight-lines">{{ t("cssFontWeight.candidates", { lines: report.lines.join(", ") }) }}</p>
  </section>
  <EmptyResult v-else />
</template>

<style scoped>
#css-font-weight-request { min-height: 3.5rem; height: 3.5rem; }
.code-field { margin-block: 1rem; min-width: 0; }
.candidate-lines { margin-top: .5rem; overflow-wrap: anywhere; }
</style>
