<script setup vapor lang="ts">
import { computed, ref } from "vue";
import CodeInput from "@/components/CodeInput.vue";
import EmptyResult from "@/components/EmptyResult.vue";
import { Button } from "@/components/ui/button";
import { useAppI18n } from "@/i18n/useAppI18n";
import { formatPgIdentifier } from "@/lib/tools/pg-identifier";
import { inspectPgSequences, PG_SEQUENCE_LIMITS, PG_SEQUENCE_QUERY, PG_SEQUENCE_SAMPLE } from "@/lib/tools/pg-sequence";

const { t } = useAppI18n();
const input = ref("");
const rejected = ref(false);
const loading = ref(false);
const editorVersion = ref(0);
const inspection = computed(() => {
  if (rejected.value || loading.value) return null;
  return input.value ? inspectPgSequences(input.value) : null;
});
const report = computed(() => inspection.value?.kind === "report" ? inspection.value : null);
const error = computed(() => {
  const result = inspection.value;
  if (!result || result.kind === "report") return "";
  const key = "pgSequence." + result.kind;
  return "record" in result ? t(key, { record: result.record }) : t(key);
});

function update(value: string) {
  input.value = value;
  rejected.value = false;
}

function replace(value: string) {
  update(value);
  editorVersion.value++;
}
</script>

<template>
  <div class="tool-panel">
    <div class="tool-toolbar">
      <div class="toolbar-label">{{ t("labels.input") }}</div>
      <div class="control-row">
        <Button variant="outline" size="sm" data-testid="pg-sequence-sample" @click="replace(PG_SEQUENCE_SAMPLE)">{{ t("actions.sample") }}</Button>
        <Button variant="ghost" size="sm" @click="replace('')">{{ t("actions.clear") }}</Button>
      </div>
    </div>
    <details>
      <summary class="w-fit cursor-pointer">{{ t("pgSequence.query") }}</summary>
      <p class="hint mt-2">{{ t("pgSequence.guidePaste") }}</p>
      <pre class="mt-2 whitespace-pre-wrap wrap-anywhere rounded-md border border-border p-3 text-sm"><code>{{ PG_SEQUENCE_QUERY }}</code></pre>
    </details>
    <CodeInput
      :key="editorVersion"
      :model-value="input"
      input-id="pg-sequence-input"
      :label="t('pgSequence.input')"
      :input-hint="t('pgSequence.limits')"
      :rows="5"
      accept=".csv,text/csv"
      preserve-carriage-returns
      :max-bytes="PG_SEQUENCE_LIMITS.bytes"
      @update:model-value="update"
      @rejected="rejected = true"
      @loading="loading = $event"
    />
    <p class="hint">{{ t("tool.pg-sequence.hint") }}</p>
  </div>

  <p v-if="error" class="error-panel" role="alert">{{ error }}</p>
  <p class="sr-only" role="status" aria-atomic="true">{{ report ? t("pgSequence.count", { count: report.rows.length }) : "" }}</p>
  <section v-if="report" class="result-panel" data-testid="pg-sequence-report">
    <h2>{{ t("pgSequence.count", { count: report.rows.length }) }}</h2>
    <p v-if="report.rows.length" class="hint">{{ t("pgSequence.order") }}</p>
    <ul v-if="report.rows.length" class="grid gap-3" role="list">
      <li v-for="row in report.rows" :key="JSON.stringify([row.schema, row.name])" class="min-w-0 rounded-md border border-border p-3" data-testid="pg-sequence-row">
        <h3 class="mb-2 wrap-anywhere"><code dir="ltr">{{ formatPgIdentifier(row.schema) + "." + formatPgIdentifier(row.name) }}</code></h3>
        <p v-if="row.boundary.kind === 'unknown'">{{ t("pgSequence.unknown") }}</p>
        <template v-else>
          <dl class="grid gap-2 sm:grid-cols-2">
            <div class="min-w-0">
              <dt class="hint">{{ t("pgSequence.remaining") }}</dt>
              <dd class="font-mono tabular-nums wrap-anywhere" data-testid="pg-sequence-remaining">{{ String(row.boundary.remaining) }}</dd>
            </div>
            <div v-if="row.boundary.finalValue !== null" class="min-w-0">
              <dt class="hint">{{ t("pgSequence.finalValue") }}</dt>
              <dd class="font-mono tabular-nums wrap-anywhere">{{ String(row.boundary.finalValue) }}</dd>
            </div>
          </dl>
          <p v-if="row.boundary.kind === 'stop'" class="mt-2">{{ t("pgSequence.stop") }}</p>
          <p v-else class="mt-2 wrap-anywhere">{{ t("pgSequence.wrap", { value: String(row.boundary.restartValue) }) }}</p>
        </template>
      </li>
    </ul>
    <p v-else>{{ t("pgSequence.noRows") }}</p>
  </section>
  <EmptyResult v-else-if="!error && !loading && !rejected" />
</template>
