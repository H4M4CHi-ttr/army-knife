<script setup vapor lang="ts">
import { computed, ref } from "vue";
import CodeInput from "@/components/CodeInput.vue";
import EmptyResult from "@/components/EmptyResult.vue";
import { Button } from "@/components/ui/button";
import { useAppI18n } from "@/i18n/useAppI18n";
import { formatWebVttTime, inspectWebVtt, WEBVTT_LIMITS, WEBVTT_SAMPLE } from "@/lib/tools/webvtt";

const { t } = useAppI18n();
const input = ref("");
const rejected = ref(false);
const loading = ref(false);
const editorVersion = ref(0);
const offset = ref(0);
const pageSize = 20;
const inspection = computed(() => {
  if (rejected.value || loading.value || !input.value) return null;
  return inspectWebVtt(input.value);
});
const report = computed(() => inspection.value?.kind === "report" ? inspection.value : null);
const summary = computed(() => report.value
  ? t("webvtt.summary", { count: report.value.count, ranges: report.value.overlaps.length }) : "");
const error = computed(() => {
  const result = inspection.value;
  if (!result || result.kind === "report") return "";
  const key = "webvtt." + result.kind;
  return "line" in result ? t(key, { line: result.line }) : t(key);
});

function update(value: string) {
  input.value = value;
  offset.value = 0;
  rejected.value = false;
}

function replace(value: string) {
  // Remounting cancels the import, so the old editor may never emit loading=false.
  loading.value = false;
  update(value);
  editorVersion.value++;
}
</script>

<template>
  <div class="tool-panel">
    <div class="tool-toolbar">
      <div class="toolbar-label">{{ t("labels.input") }}</div>
      <div class="control-row">
        <Button variant="outline" size="sm" data-testid="webvtt-sample" @click="replace(WEBVTT_SAMPLE)">{{ t("actions.sample") }}</Button>
        <Button variant="ghost" size="sm" @click="replace('')">{{ t("actions.clear") }}</Button>
      </div>
    </div>
    <CodeInput
      :key="editorVersion"
      :model-value="input"
      input-id="webvtt-input"
      :label="t('webvtt.input')"
      :input-hint="t('webvtt.limits')"
      :placeholder="t('webvtt.paste')"
      :rows="10"
      accept=".vtt,text/vtt"
      preserve-bom
      :max-bytes="WEBVTT_LIMITS.bytes"
      @update:model-value="update"
      @rejected="rejected = true"
      @loading="loading = $event"
    />
    <p class="hint">{{ t("tool.webvtt.hint") }}</p>
  </div>

  <p v-if="error" class="error-panel" role="alert">{{ error }}</p>
  <p class="sr-only" role="status" aria-atomic="true">{{ summary }}</p>
  <section v-if="report" class="result-panel" data-testid="webvtt-report">
    <h2>{{ summary }}</h2>
    <template v-if="report.overlaps.length">
      <p class="hint mt-2">{{ t("webvtt.explain") }}</p>
      <div v-if="report.overlaps.length > pageSize" class="control-row mt-3">
        <Button variant="outline" size="sm" :disabled="offset === 0" @click="offset -= pageSize">{{ t("expansion.previous") }}</Button>
        <span role="status">{{ offset + 1 }}–{{ Math.min(offset + pageSize, report.overlaps.length) }} / {{ report.overlaps.length }}</span>
        <Button variant="outline" size="sm" :disabled="offset + pageSize >= report.overlaps.length" @click="offset += pageSize">{{ t("expansion.next") }}</Button>
      </div>
      <ul role="list" class="mt-3 grid gap-2">
        <li v-for="range in report.overlaps.slice(offset, offset + pageSize)" :key="range.start"
            class="flex min-w-0 flex-wrap items-baseline justify-between gap-2 rounded-md border border-border p-3" data-testid="webvtt-range">
          <code class="tabular-nums">{{ formatWebVttTime(range.start) }} – {{ formatWebVttTime(range.end) }}</code>
          <span class="wrap-anywhere">{{ t("webvtt.lines", { lines: range.lines.join(", "), ms: range.end - range.start }) }}</span>
        </li>
      </ul>
    </template>
    <p v-else class="mt-2">{{ report.count ? t("webvtt.none") : t("webvtt.empty") }}</p>
  </section>
  <EmptyResult v-else-if="!error && !loading && !rejected" />
</template>
