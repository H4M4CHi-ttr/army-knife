<script setup vapor lang="ts">
import { computed, ref } from "vue";
import { Button } from "@/components/ui/button";
import { useAppI18n } from "@/i18n/useAppI18n";
import { atlasSample, inspectAtlasBleed, type Edge } from "@/lib/tools/atlas-bleed";

const { t } = useAppI18n();
const input = ref({ ...atlasSample });
const result = computed(() => inspectAtlasBleed(input.value));
const fields = [
  ["width", "atlas.width"], ["height", "atlas.height"], ["x", "atlas.x"], ["y", "atlas.y"],
  ["spriteWidth", "atlas.spriteWidth"], ["spriteHeight", "atlas.spriteHeight"], ["maxLevel", "atlas.maxLevel"],
] as const;
const edges: Edge[] = ["left", "top", "right", "bottom"];

function values(b: Record<Edge, number>) {
  return edges.map(edge => b[edge]).join(" / ");
}
</script>

<template>
  <section class="tool-panel">
    <div class="grid gap-3 sm:grid-cols-2">
      <div v-for="[key, label] in fields" :key="key" class="min-w-0">
        <label :for="key === 'width' ? 'atlas-bleed-input' : 'atlas-' + key" class="field-label block">{{ t(label) }}</label>
        <input :id="key === 'width' ? 'atlas-bleed-input' : 'atlas-' + key" v-model="input[key]" type="text" inputmode="numeric" autocomplete="off" class="w-full rounded-md border bg-background p-2 font-mono text-base" />
      </div>
    </div>
    <fieldset class="mt-3">
      <legend class="font-medium">{{ t("atlas.padding") }}</legend>
      <p class="hint my-2">{{ t("atlas.paddingHint") }}</p>
      <div class="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div v-for="edge in edges" :key="edge" class="min-w-0">
          <label :for="'atlas-' + edge" class="field-label block">{{ t("atlas." + edge) }} (px)</label>
          <input :id="'atlas-' + edge" v-model="input[edge]" type="text" inputmode="numeric" autocomplete="off" class="w-full rounded-md border bg-background p-2 font-mono text-base" />
        </div>
      </div>
    </fieldset>
    <p class="hint my-3">{{ t("tool.atlas-bleed.hint") }}</p>
    <Button size="sm" variant="outline" @click="input = { ...atlasSample }">{{ t("actions.sample") }}</Button>
  </section>
  <p v-if="!result" class="error-panel" role="alert">{{ t("atlas.error") }}</p>
  <section v-else class="result-panel min-w-0" aria-live="polite" data-testid="atlas-result">
    <p class="font-medium break-words" :class="result.firstIssue ? 'text-destructive' : ''" data-testid="atlas-status">
      <template v-if="result.firstIssue">{{ t("atlas.first") }}: L{{ result.firstIssue.level }} · {{ t("atlas." + result.firstIssue.status) }}</template>
      <template v-else>{{ t("atlas.allCovered") }}</template>
    </p>
    <p class="hint my-2">{{ t("atlas.order") }}</p>
    <dl>
      <dt class="hint">{{ t("atlas.maxRequired") }}</dt>
      <dd class="font-mono break-all" data-testid="atlas-required">{{ values(result.required) }} px</dd>
    </dl>
    <svg :viewBox="[result.diagram.x0, result.diagram.y0, result.diagram.x1 - result.diagram.x0, result.diagram.y1 - result.diagram.y0].join(' ')"
      aria-hidden="true" class="my-3 h-36 w-full overflow-visible text-primary">
      <rect :x="result.padded.x0" :y="result.padded.y0" :width="result.padded.x1 - result.padded.x0" :height="result.padded.y1 - result.padded.y0" fill="currentColor" opacity=".22" />
      <rect :x="result.crop.x0" :y="result.crop.y0" :width="result.crop.x1 - result.crop.x0" :height="result.crop.y1 - result.crop.y0" fill="currentColor" />
      <rect :x="result.bounds.x0" :y="result.bounds.y0" :width="result.bounds.x1 - result.bounds.x0" :height="result.bounds.y1 - result.bounds.y0" fill="none"
        stroke="currentColor" stroke-width="2" stroke-dasharray="4 3" vector-effect="non-scaling-stroke" />
    </svg>
    <p class="hint my-2">{{ t("atlas.preview") }}</p>
    <div v-for="row in result.levels" :key="row.level" :data-testid="'atlas-level-' + row.level" class="border-t py-3 grid gap-2 sm:grid-cols-3">
      <div class="min-w-0">
        <p class="font-mono font-medium">L{{ row.level }} · {{ row.stride }} × {{ row.stride }} px</p>
        <p :class="row.status === 'covered' ? '' : 'text-destructive'" data-testid="atlas-level-status">{{ t("atlas." + row.status) }}</p>
      </div>
      <div class="min-w-0"><p class="hint">{{ t("atlas.required") }}</p><p class="font-mono break-all" data-testid="atlas-level-required">{{ values(row.required) }}</p></div>
      <div class="min-w-0"><p class="hint">{{ t("atlas.missing") }}</p><p class="font-mono break-all" data-testid="atlas-level-missing">{{ values(row.missing) }}</p></div>
    </div>
  </section>
</template>
