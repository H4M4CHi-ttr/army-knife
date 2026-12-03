<script setup vapor lang="ts">
import { computed, reactive, ref } from "vue";
import EmptyResult from "@/components/EmptyResult.vue";
import { Button } from "@/components/ui/button";
import { useAppI18n } from "@/i18n/useAppI18n";
import {
  fitViewBox, makeViewBoxPreview, parseViewBoxNumber,
  previewHeight, previewWidth, viewBoxAlignments, viewBoxFields, viewBoxInputLimit,
  viewBoxSample, type ViewBoxAlignment, type ViewBoxField,
} from "@/lib/tools/svg-viewbox";

const { t } = useAppI18n();
const values = reactive<Record<ViewBoxField, string>>({
  minX: "", minY: "", boxWidth: "", boxHeight: "", viewportWidth: "", viewportHeight: "",
});
const tooLong = reactive(new Set<ViewBoxField>());
const alignment = ref<ViewBoxAlignment>("xMidYMid");
const mode = ref<"meet" | "slice">("meet");
const alignments = Object.keys(viewBoxAlignments) as ViewBoxAlignment[];
const groups = [
  { label: "viewBox", fields: viewBoxFields.slice(0, 4) },
  { label: "viewport", fields: viewBoxFields.slice(4) },
] as const;
const parsed = computed(() => Object.fromEntries(viewBoxFields.map((field) => [
  field, parseViewBoxNumber(values[field], field !== "minX" && field !== "minY"),
])) as Record<ViewBoxField, number | null>);
const result = computed(() => {
  const numbers = parsed.value;
  if (tooLong.size || viewBoxFields.some(field => numbers[field] === null)) return null;
  const fit = fitViewBox(numbers as Record<ViewBoxField, number>, alignment.value, mode.value);
  const matrix = [fit.scaleX, 0, 0, fit.scaleY, fit.translateX, fit.translateY];
  if (!matrix.every(Number.isFinite)) return null;
  return {
    matrix: "matrix(" + matrix.join(" ") + ")",
    preview: makeViewBoxPreview(fit),
  };
});

function update(field: ViewBoxField, event: Event) {
  const input = event.currentTarget as HTMLInputElement;
  const text = input.value;
  if (text.length > viewBoxInputLimit) {
    tooLong.add(field);
    values[field] = input.value = "";
  } else {
    tooLong.delete(field);
    values[field] = text;
  }
}

function errorFor(field: ViewBoxField) {
  if (tooLong.has(field)) return t("svgViewBox.length");
  if (values[field] && parsed.value[field] === null) {
    return t(field === "minX" || field === "minY" ? "svgViewBox.coordinate" : "svgViewBox.dimension");
  }
  return "";
}

function replace(sample: boolean) {
  for (const field of viewBoxFields) values[field] = sample ? viewBoxSample[field] : "";
  tooLong.clear();
  alignment.value = "xMidYMid";
  mode.value = "meet";
}
</script>

<template>
  <div class="tool-panel">
    <div class="tool-toolbar">
      <div class="toolbar-label">{{ t("labels.input") }}</div>
      <div class="control-row">
        <Button variant="outline" size="sm" data-testid="svg-viewbox-sample" @click="replace(true)">{{ t("actions.sample") }}</Button>
        <Button variant="ghost" size="sm" data-testid="svg-viewbox-clear" @click="replace(false)">{{ t("actions.clear") }}</Button>
      </div>
    </div>
    <p id="svg-viewbox-number-help" class="hint">{{ t("svgViewBox.numbers") }}</p>
    <fieldset v-for="group in groups" :key="group.label" class="dimension-group">
      <legend class="field-label">{{ t("svgViewBox." + group.label) }}</legend>
      <div class="field-grid">
        <div v-for="field in group.fields" :key="field" class="dimension-field">
          <label class="field-label" :for="'svg-viewbox-' + field">{{ t("svgViewBox." + field) }}</label>
          <input
            :id="'svg-viewbox-' + field"
            type="text"
            :inputmode="field === 'minX' || field === 'minY' ? 'text' : 'decimal'"
            dir="ltr"
            autocomplete="off"
            spellcheck="false"
            autocapitalize="off"
            :value="values[field]"
            class="fit-control"
            :aria-invalid="Boolean(errorFor(field))"
            :aria-describedby="'svg-viewbox-number-help' + (errorFor(field) ? ' svg-viewbox-error-' + field : '')"
            @input="update(field, $event)"
          />
          <p v-if="errorFor(field)" :id="'svg-viewbox-error-' + field" class="error-panel" role="alert">{{ errorFor(field) }}</p>
        </div>
      </div>
    </fieldset>
    <div class="field-grid">
      <div class="dimension-field">
        <label class="field-label" for="svg-viewbox-align">preserveAspectRatio</label>
        <select id="svg-viewbox-align" v-model="alignment" class="fit-control">
          <option v-for="value in alignments" :key="value" :value="value">{{ value }}</option>
        </select>
      </div>
      <div class="dimension-field">
        <label class="field-label" for="svg-viewbox-mode">{{ t("svgViewBox.mode") }}</label>
        <select id="svg-viewbox-mode" v-model="mode" :disabled="alignment === 'none'" class="fit-control" aria-describedby="svg-viewbox-fit-help">
          <option value="meet">meet</option>
          <option value="slice">slice</option>
        </select>
      </div>
    </div>
    <p id="svg-viewbox-fit-help" class="hint">{{ t("svgViewBox.fit") }}</p>
  </div>

  <section v-if="result" class="result-panel" data-testid="svg-viewbox-result">
    <div class="result-header"><h2 id="svg-viewbox-preview-heading">{{ t("svgViewBox.preview") }}</h2></div>
    <svg
      class="fit-preview"
      :viewBox="`0 0 ${previewWidth} ${previewHeight}`"
      role="img"
      aria-labelledby="svg-viewbox-preview-heading"
      aria-describedby="svg-viewbox-legend"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect v-bind="result.preview.fitted" class="preview-clipped" />
      <rect v-bind="result.preview.viewport" class="preview-margin" />
      <rect v-bind="result.preview.visible" class="preview-visible" />
      <rect v-bind="result.preview.viewport" class="preview-outline" />
    </svg>
    <ul id="svg-viewbox-legend" class="preview-legend">
      <li><span class="swatch preview-outline" aria-hidden="true"></span>{{ t("svgViewBox.boundary") }}</li>
      <li><span class="swatch preview-visible" aria-hidden="true"></span>{{ t("svgViewBox.visible") }}</li>
      <li><span class="swatch preview-margin" aria-hidden="true"></span>{{ t("svgViewBox.margin") }}</li>
      <li><span class="swatch preview-clipped" aria-hidden="true"></span>{{ t("svgViewBox.clipped") }}</li>
    </ul>
    <p v-if="result.preview.thin" class="hint">{{ t("svgViewBox.thin") }}</p>
    <code class="fit-matrix" data-testid="svg-viewbox-matrix">{{ result.matrix }}</code>
    <p class="hint">{{ t("svgViewBox.precision") }}</p>
  </section>
  <EmptyResult v-else />
  <p class="sr-only" role="status" aria-atomic="true">{{ result?.matrix }}</p>
</template>

<style scoped>
.dimension-group { margin-block: 1rem; min-inline-size: 0; }
.field-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 9rem), 1fr)); gap: .75rem; }
.dimension-field { display: grid; align-content: start; gap: .25rem; min-width: 0; }
.fit-control { width: 100%; min-height: 2.25rem; border: 1px solid var(--input); border-radius: var(--radius); padding-inline: .75rem; background: var(--background); }
.fit-control:focus-visible { outline: 2px solid var(--ring); outline-offset: 2px; }
.fit-control[aria-invalid="true"] { border-color: var(--destructive); }
.fit-control:disabled { opacity: .6; }
.fit-preview { display: block; width: 100%; max-width: 36rem; margin-inline: auto; }
.preview-legend { display: flex; flex-wrap: wrap; gap: .4rem 1rem; padding: 0; list-style: none; }
.preview-legend li { display: inline-flex; align-items: center; gap: .35rem; }
.swatch { width: .8rem; height: .8rem; flex: none; }
.preview-visible { fill: var(--primary); background: var(--primary); }
.preview-margin { fill: var(--muted); background: var(--muted); }
.preview-clipped { fill: color-mix(in srgb, var(--destructive) 42%, var(--background)); background: color-mix(in srgb, var(--destructive) 42%, var(--background)); }
.preview-outline { fill: none; stroke: var(--foreground); stroke-width: 1.5; vector-effect: non-scaling-stroke; }
.swatch.preview-outline { border: 1.5px solid var(--foreground); }
.fit-matrix { display: block; margin-top: .75rem; overflow-wrap: anywhere; }
</style>
