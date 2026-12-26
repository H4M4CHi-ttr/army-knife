<script setup vapor lang="ts">
import { computed, ref } from "vue";
import { Button } from "@/components/ui/button";
import { useAppI18n } from "@/i18n/useAppI18n";
import { sectorBoundary, sectorFormats, type SectorFormat } from "@/lib/tools/sector-boundary";

const { t } = useAppI18n();
const format = ref<SectorFormat>("512e");
const fields = ref({ lba: "0", length: "4096", bias: "1536" });
const keys = ["lba", "length", "bias"] as const;
const outputs = ["touched", "full", "partial"] as const;
const result = computed(() => sectorBoundary(format.value, fields.value.lba, fields.value.length, fields.value.bias));
function fieldId(key: typeof keys[number]) {
  return key === "lba" ? "sector-boundary-input" : "sector-" + key;
}
function edit(key: typeof keys[number], event: Event) {
  const input = event.target as HTMLInputElement;
  // Never truncate a pasted number into a different valid number.
  if (input.value.length > 20) input.value = input.value.slice(0, 21);
  fields.value = { ...fields.value, [key]: input.value };
}
function sample() {
  format.value = "512e";
  fields.value = { lba: "0", length: "4096", bias: "1536" };
}
</script>
<template>
  <section class="tool-panel">
    <div class="tool-toolbar">
      <label class="field-label" for="sector-format">{{ t("sector.format") }}</label>
      <select id="sector-format" v-model="format" class="rounded-md border bg-background p-2">
        <option v-for="(sizes, name) in sectorFormats" :key="name" :value="name">{{ name }} ({{ String(sizes[0]) }} / {{ String(sizes[1]) }} B)</option>
      </select>
      <Button size="sm" variant="outline" @click="sample">{{ t("actions.sample") }}</Button>
    </div>
    <div class="grid gap-3 md:grid-cols-3">
      <div v-for="key in keys" :key="key" class="min-w-0">
        <label class="field-label block" :for="fieldId(key)">{{ t(`sector.${key}`) }}</label>
        <input class="w-full rounded-md border bg-background p-2 font-mono text-base" :id="fieldId(key)"
          :value="fields[key]" inputmode="numeric" autocomplete="off" aria-describedby="sector-help" @input="edit(key, $event)" />
      </div>
    </div>
    <p class="hint mt-2" id="sector-help">{{ t("sector.rule") }} {{ t("tool.sector-boundary.hint") }}</p>
  </section>
  <p v-if="!result" role="alert" class="error-panel">{{ t("sector.error") }}</p>
  <section v-else class="result-panel" role="status" data-testid="sector-result">
    <dl class="grid gap-3 sm:grid-cols-2">
      <div><dt class="field-label">{{ t("sector.range") }}</dt><dd class="break-all font-mono">{{ result.range }}</dd></div>
      <div v-if="result.span !== null"><dt class="field-label">{{ t("sector.span") }}</dt><dd class="break-all font-mono">{{ result.span }}</dd></div>
      <div v-for="key in outputs" :key="key"><dt class="field-label">{{ t(`sector.${key}`) }}</dt>
        <dd class="font-mono" :data-testid="'sector-' + key">{{ result[key] === null ? t("sector.unknown") : String(result[key]) }}</dd></div>
    </dl>
  </section>
</template>
