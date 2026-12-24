<script setup vapor lang="ts">
import { computed, ref } from "vue";
import OutputActions from "@/components/OutputActions.vue";
import { Button } from "@/components/ui/button";
import { useAppI18n } from "@/i18n/useAppI18n";
import { a1Range } from "@/lib/tools/a1-range";

const { t, locale } = useAppI18n();
const sample = "B2:D5";
const input = ref(sample);
const result = computed(() => a1Range(input.value));

function edit(event: Event) {
  const field = event.target as HTMLTextAreaElement;
  if (field.value.length > 25) field.value = "";
  input.value = field.value;
}
</script>

<template>
  <div class="tool-panel">
    <div class="tool-toolbar">
      <label for="a1-range-input" class="toolbar-label">{{ t("gridRef.input") }}</label>
      <Button variant="outline" size="sm" @click="input = sample">{{ t("actions.sample") }}</Button>
    </div>
    <textarea id="a1-range-input" rows="2" class="w-full resize-none rounded-md border bg-background p-3 font-mono text-base"
      autocomplete="off" autocapitalize="characters" :spellcheck="false" :value="input"
      :aria-invalid="!result" aria-describedby="grid-help" @input="edit" />
    <p class="hint mt-2" id="grid-help">{{ t("gridRef.enter") }} {{ t("tool.a1-range.hint") }}</p>
  </div>
  <p v-if="!result" class="error-panel" role="alert">{{ t("gridRef.error") }}</p>
  <section v-else class="result-panel" data-testid="grid-result">
    <div class="grid gap-3 sm:grid-cols-3" role="status" aria-atomic="true">
      <div class="rounded-md border p-3">
        <strong>{{ t("gridRef.rows") }} · {{ result.rows.toLocaleString(locale) }}</strong>
        <div class="font-mono">[{{ result.bounds.startRowIndex }}, {{ result.bounds.endRowIndex }})</div>
      </div>
      <div class="rounded-md border p-3">
        <strong>{{ t("gridRef.columns") }} · {{ result.columns.toLocaleString(locale) }}</strong>
        <div class="font-mono">[{{ result.bounds.startColumnIndex }}, {{ result.bounds.endColumnIndex }})</div>
      </div>
      <div class="rounded-md border p-3">
        <strong>{{ t("gridRef.cells") }}</strong>
        <div class="font-mono" data-testid="grid-cells">{{ result.cells.toLocaleString(locale) }}</div>
      </div>
    </div>
    <p class="hint mt-3">{{ t("gridRef.rule") }}</p>
    <div class="tool-toolbar mt-4">
      <span class="toolbar-label">GridRange JSON</span>
      <OutputActions :text="result.json" copy-only />
    </div>
    <pre class="whitespace-pre-wrap break-all rounded-md bg-muted p-3 font-mono text-sm">{{ result.json }}</pre>
    <p class="hint mt-2">{{ t("gridRef.limit") }}</p>
  </section>
</template>
