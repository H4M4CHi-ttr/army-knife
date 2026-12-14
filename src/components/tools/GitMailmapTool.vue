<script setup vapor lang="ts">
import { computed, reactive, ref } from "vue";
import { Button } from "@/components/ui/button";
import CodeInput from "@/components/CodeInput.vue";
import EmptyResult from "@/components/EmptyResult.vue";
import OutputActions from "@/components/OutputActions.vue";
import { MAILMAP_COMMAND } from "@/i18n/git-mailmap";
import { useAppI18n } from "@/i18n/useAppI18n";
import { inspectMailmap, MAILMAP_LIMITS, MAILMAP_SAMPLE } from "@/lib/tools/git-mailmap";

const { t } = useAppI18n();
const fields = ["rules", "contacts"] as const;
type Field = typeof fields[number];
const inputs = reactive({ rules: "", contacts: "" });
const rejected = reactive({ rules: false, contacts: false });
const loading = reactive({ rules: false, contacts: false });
const version = ref(0);
const busy = computed(() => fields.some(field => rejected[field] || loading[field]));
const analysis = computed(() => busy.value || (!inputs.rules && !inputs.contacts)
  ? null : inspectMailmap(inputs.rules, inputs.contacts));
const report = computed(() => analysis.value?.kind === "report" && analysis.value.rows.length ? analysis.value : null);
const error = computed(() => {
  const value = analysis.value;
  if (!value || value.kind === "report") return "";
  return "line" in value ? t("mailmap." + value.kind, { line: value.line }) : t("mailmap.size");
});
const summary = computed(() => report.value ? t("mailmap.summary", {
  count: report.value.rows.length, changed: report.value.changed,
}) : "");
const output = computed(() => report.value?.rows.map(row => row.after).join("\n") ?? "");

function edit(field: Field, value: string) {
  // Keep ordinary CRLF imports editable. Bare CR stays protected until replaced.
  inputs[field] = /\r(?!\n)/u.test(value) ? value : value.replaceAll("\r\n", "\n");
  rejected[field] = false;
}

function replace(sample: boolean) {
  for (const field of fields) {
    loading[field] = false;
    edit(field, sample ? MAILMAP_SAMPLE[field] : "");
  }
  version.value++;
}
</script>

<template>
  <div class="tool-panel">
    <div class="tool-toolbar">
      <div class="toolbar-label">{{ t("labels.input") }}</div>
      <div class="control-row">
        <Button variant="outline" size="sm" data-testid="mailmap-sample" @click="replace(true)">{{ t("actions.sample") }}</Button>
        <Button variant="ghost" size="sm" data-testid="mailmap-clear" @click="replace(false)">{{ t("actions.clear") }}</Button>
      </div>
    </div>
    <div class="grid gap-4 lg:grid-cols-2">
      <CodeInput
        v-for="field in fields"
        :key="field + version"
        :model-value="inputs[field]"
        :label="t('mailmap.' + field)"
        :input-id="field === 'rules' ? 'git-mailmap-input' : 'git-mailmap-contacts'"
        :input-hint="field === 'rules' ? t('mailmap.rulesHint') : t('mailmap.contactsHint', { command: MAILMAP_COMMAND })"
        :rows="6"
        :accept="field === 'rules' ? '.mailmap,.txt,text/plain' : '.txt,.log,text/plain'"
        preserve-bom
        preserve-carriage-returns
        :max-bytes="MAILMAP_LIMITS.bytes"
        @update:model-value="edit(field, $event)"
        @loading="loading[field] = $event"
        @rejected="rejected[field] = true"
      />
    </div>
    <p class="hint mt-3">{{ t("mailmap.limit") }}</p>
    <p class="hint">{{ t("tool.git-mailmap.hint") }}</p>
  </div>
  <p v-if="error" class="error-panel" role="alert">{{ error }}</p>
  <p role="status" class="sr-only" aria-atomic="true">{{ summary }}</p>
  <section v-if="report" class="result-panel" data-testid="mailmap-report">
    <div class="result-header">
      <h2>{{ summary }}</h2>
      <OutputActions :text="output" copy-only />
    </div>
    <p class="hint">{{ t("mailmap.copy") }}</p>
    <ol class="grid gap-2 mt-3" role="list">
      <li v-for="row in report.rows" :key="row.line" class="min-w-0 rounded-md border border-border p-3">
        <div class="flex flex-wrap justify-between gap-1 text-sm">
          <span>{{ t("mailmap.row", { line: row.line }) }}</span>
          <span data-testid="mailmap-match">{{ row.rules.length ? t("mailmap.matched", { lines: row.rules.join(", ") }) : t("mailmap.miss") }}</span>
        </div>
        <del v-if="row.before !== row.after" class="hint mt-2 block wrap-anywhere"><bdi class="font-mono whitespace-pre-wrap">{{ row.before }}</bdi></del>
        <bdi class="block mt-1 font-mono whitespace-pre-wrap wrap-anywhere" data-testid="mailmap-after">{{ row.after }}</bdi>
      </li>
    </ol>
  </section>
  <EmptyResult v-else-if="!error && !busy" />
</template>
