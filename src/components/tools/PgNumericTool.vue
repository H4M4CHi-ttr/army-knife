<script setup vapor lang="ts">
import { computed, ref } from "vue";
import { Button } from "@/components/ui/button";
import EmptyResult from "@/components/EmptyResult.vue";
import OutputActions from "@/components/OutputActions.vue";
import { useAppI18n } from "@/i18n/useAppI18n";
import { fieldLimits, PG_NUMERIC_SAMPLE, previewPgNumeric, type NumericInput } from "@/lib/tools/pg-numeric";

type Field = keyof NumericInput;
const fields = ["value", "precision", "scale"] as const;
const { t } = useAppI18n();
const input = ref({ ...PG_NUMERIC_SAMPLE, value: "" });
const rejected = ref<Field | null>(null);
const preview = computed(() => previewPgNumeric(input.value));
const errorField = computed(() => {
  if (rejected.value) return rejected.value;
  if (preview.value.kind === "result") return null;
  if (preview.value.field === "value" && input.value.value === "") return null;
  return preview.value.field;
});
const result = computed(() => preview.value.kind === "result" ? preview.value : null);
const status = computed(() => {
  if (result.value?.overflow) return t("pgNumeric.overflow");
  return t(result.value?.changed ? "pgNumeric.rounded" : "pgNumeric.same");
});

function reset(value: string) {
  input.value = { ...PG_NUMERIC_SAMPLE, value };
  rejected.value = null;
}

function update(field: Field, event: Event) {
  const element = event.target as HTMLInputElement;
  rejected.value = element.value.length > fieldLimits[field] ? field : null;
  if (rejected.value) element.value = "";
  input.value[field] = element.value;
}

// A single-line input would otherwise turn two pasted values into one.
function paste(field: Field, event: ClipboardEvent) {
  const text = event.clipboardData?.getData("text/plain");
  if (text && (text.length > fieldLimits[field] || /[\r\n]/u.test(text))) {
    event.preventDefault();
    input.value[field] = "";
    rejected.value = field;
  }
}
</script>

<template>
  <div class="tool-panel">
    <div class="tool-toolbar">
      <div class="toolbar-label">{{ t("labels.input") }}</div>
      <div class="control-row">
        <Button variant="outline" size="sm" data-testid="pg-numeric-sample" @click="reset(PG_NUMERIC_SAMPLE.value)">{{ t("actions.sample") }}</Button>
        <Button variant="ghost" size="sm" data-testid="pg-numeric-clear" @click="reset('')">{{ t("actions.clear") }}</Button>
      </div>
    </div>
    <div class="grid grid-cols-2 gap-3 sm:grid-cols-4">
      <label v-for="field in fields" :key="field" class="grid min-w-0 gap-1" :class="{ 'col-span-2': field === 'value' }">
        <span class="field-label">{{ t("pgNumeric." + field) }}</span>
        <input :id="field === 'value' ? 'pg-numeric-input' : 'pg-numeric-' + field" class="native-select w-full min-w-0 font-mono" type="text" autocomplete="off"
          :spellcheck="false" :value="input[field]" :placeholder="PG_NUMERIC_SAMPLE[field]" :aria-invalid="errorField === field"
          :aria-describedby="errorField === field ? 'pg-numeric-format pg-numeric-error' : 'pg-numeric-format'"
          @input="update(field, $event)" @paste="paste(field, $event)" @drop.prevent />
      </label>
    </div>
    <p class="hint mt-2" id="pg-numeric-format">{{ t("pgNumeric.format") }}</p>
  </div>
  <p v-if="errorField" id="pg-numeric-error" class="error-panel" role="alert">{{ t("pgNumeric." + errorField + "Error") }}</p>
  <section v-if="result" class="result-panel min-w-0" data-testid="pg-numeric-result">
    <div class="result-header">
      <h2 class="font-mono">NUMERIC({{ input.precision }}, {{ input.scale }})</h2>
      <OutputActions v-if="!result.overflow" :text="result.rounded" copy-only />
    </div>
    <div role="status" aria-atomic="true">
      <p :class="result.overflow ? 'error-text' : 'text-muted-foreground'">{{ status }}</p>
      <p class="break-all font-mono text-2xl font-semibold" data-testid="pg-numeric-output">{{ result.rounded }}</p>
    </div>
    <dl class="my-3 grid gap-3 text-sm sm:grid-cols-3">
      <div class="min-w-0">
        <dt class="hint">{{ t("pgNumeric.min") }}</dt>
        <dd data-testid="pg-numeric-min">{{ result.minimumPrecision > 1000 ? t("pgNumeric.impossible") : result.minimumPrecision }}</dd>
      </div>
      <div class="min-w-0">
        <dt class="hint">{{ t("pgNumeric.max") }}</dt>
        <dd class="break-all font-mono">{{ result.maxAbsolute }}</dd>
      </div>
      <div class="min-w-0">
        <dt class="hint">{{ t("pgNumeric.step") }}</dt>
        <dd class="break-all font-mono">{{ result.step }}</dd>
      </div>
    </dl>
    <p class="hint">{{ t("tool.pg-numeric.hint") }}</p>
  </section>
  <EmptyResult v-else-if="!errorField" />
</template>
