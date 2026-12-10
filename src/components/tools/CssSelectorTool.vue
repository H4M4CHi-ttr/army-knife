<script setup vapor lang="ts">
import { computed, shallowRef } from "vue";
import ApplyControl from "@/components/ApplyControl.vue";
import CodeInput from "@/components/CodeInput.vue";
import EmptyResult from "@/components/EmptyResult.vue";
import OutputActions from "@/components/OutputActions.vue";
import { Button } from "@/components/ui/button";
import { useToolExecution } from "@/composables/useToolExecution";
import { useAppI18n } from "@/i18n/useAppI18n";
import { inspectCssSelector } from "@/lib/tools/css-selector";
import { CSS_SELECTOR_LIMITS, CSS_SELECTOR_SAMPLE, type CssSelectorInput } from "@/lib/tools/css-selector-input";
import { runInspectorWorker } from "@/lib/tools/inspector-worker";

const { t, locale } = useAppI18n();
const limits = CSS_SELECTOR_LIMITS;
const blank = { html: "", selector: "" };
const source = shallowRef({ input: blank, rejected: new Set<keyof CssSelectorInput>(), revision: 0 });
const instant = computed(() => source.value.input.html.length + source.value.input.selector.length <= limits.instantCharacters);
const { result, error, control, apply, cancel, setAuto } = useToolExecution({
  source,
  canRun: () => /[^\t\n\f\r ]/.test(source.value.input.selector) && !source.value.rejected.size,
  mode: () => instant.value ? "instant" : "deferred",
  execute: signal => instant.value
    ? inspectCssSelector(source.value.input)
    : runInspectorWorker({ kind: "css-selector", input: source.value.input }, signal).then(reply => reply.data),
});

const number = computed(() => new Intl.NumberFormat(locale.value));
const summary = computed(() => {
  if (!result.value) return "";
  const count = result.value.count;
  if (count === 0) return t("cssSelector.zero");
  if (count === 1) return t("cssSelector.one");
  return t("cssSelector.many", { count: number.value.format(count) });
});

function edit(field: keyof CssSelectorInput, value?: string) {
  const { input, revision } = source.value;
  const rejected = new Set(source.value.rejected);
  if (value === undefined) {
    rejected.add(field);
    source.value = { input, rejected, revision };
  } else {
    rejected.delete(field);
    source.value = { input: { ...input, [field]: value }, rejected, revision };
  }
}

function replace(input: CssSelectorInput) {
  source.value = { input, rejected: new Set(), revision: source.value.revision + 1 };
}

function ignoreFileDrop(event: DragEvent) {
  if (!event.dataTransfer?.files.length) return;
  event.preventDefault();
  event.stopPropagation();
}

function errorText(code: string) {
  switch (code) {
    case "syntax":
    case "unsupported":
    case "complexity":
    case "structure":
    case "time":
      return t("cssSelector." + code, limits);
    default:
      return t("errors." + code);
  }
}
</script>

<template>
  <div class="tool-panel" @drop.capture="ignoreFileDrop">
    <div class="tool-toolbar">
      <div class="toolbar-label">{{ t("labels.input") }}</div>
      <div class="control-row">
        <Button variant="outline" size="sm" data-testid="css-selector-sample" @click="replace(CSS_SELECTOR_SAMPLE)">{{ t("actions.sample") }}</Button>
        <Button variant="ghost" size="sm" data-testid="css-selector-clear" @click="replace(blank)">{{ t("actions.clear") }}</Button>
      </div>
    </div>
    <CodeInput
      :key="'html-' + source.revision"
      input-id="css-selector-input"
      :label="t('cssSelector.html')"
      :model-value="source.input.html"
      :max-bytes="limits.htmlBytes"
      :input-hint="t('cssSelector.htmlLimit', { kib: limits.htmlBytes / 1024 })"
      :rows="8"
      :file="false"
      @update:model-value="edit('html', $event)"
      @rejected="edit('html')"
    />
    <CodeInput
      :key="'selector-' + source.revision"
      input-id="css-selector-expression"
      :label="t('cssSelector.selector')"
      :model-value="source.input.selector"
      :max-bytes="limits.selectorBytes"
      :input-hint="t('cssSelector.selectorLimit', limits)"
      :rows="1"
      :file="false"
      @update:model-value="edit('selector', $event)"
      @rejected="edit('selector')"
    />
    <div class="run-bar">
      <p class="hint">{{ t("cssSelector.privacy") }}</p>
      <ApplyControl :state="control" @apply="apply" @cancel="cancel" @auto="setAuto" />
      <Button v-if="control.pending" variant="outline" size="sm" data-testid="css-selector-cancel" @click="cancel">{{ t("actions.cancel") }}</Button>
    </div>
    <p v-if="error" class="error-panel" role="alert" data-testid="css-selector-error">{{ errorText(error) }}</p>
  </div>

  <p class="sr-only" role="status" aria-live="polite">{{ summary }}</p>
  <section v-if="result" class="result-panel">
    <div class="result-header">
      <h2 id="css-selector-matches" data-testid="css-selector-count">{{ summary }}</h2>
      <OutputActions v-if="result.rows.length" :text="JSON.stringify(result, null, 2)" copy-only />
    </div>
    <p v-if="result.omitted" class="hint" data-testid="css-selector-omitted">{{ t("cssSelector.omitted", { count: number.format(result.omitted), rows: number.format(limits.rows) }) }}</p>
    <p v-if="result.rows.some(row => row.shortened)" class="hint" data-testid="css-selector-shortened">{{ t("cssSelector.shortened") }}</p>
    <div v-if="result.rows.length" class="table-scroll" role="region" aria-labelledby="css-selector-matches" tabindex="0">
      <table class="data-table">
        <thead>
          <tr>
            <th scope="col">{{ t("cssSelector.path") }}</th>
            <th scope="col">{{ t("cssSelector.text") }}</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="row in result.rows" :key="row.path" data-testid="css-selector-match">
            <th class="whitespace-normal [overflow-wrap:anywhere]" scope="row"><code>{{ row.path }}</code></th>
            <td class="whitespace-normal [overflow-wrap:anywhere]">{{ row.text || "—" }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
  <EmptyResult v-else />
</template>
