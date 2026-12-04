<script setup vapor lang="ts">
import { computed, reactive } from "vue";
import EmptyResult from "@/components/EmptyResult.vue";
import { Button } from "@/components/ui/button";
import { useAppI18n } from "@/i18n/useAppI18n";
import {
  gridLineLabel, gridPlacementLimits, gridPlacementSample, parseExplicitTracks, resolveGridAxis, type GridAxis,
} from "@/lib/tools/css-grid-placement";

const { t } = useAppI18n();
const fields = ["rows", "columns", "row", "column"] as const;
type Field = typeof fields[number];
const values = reactive<Record<Field, string>>({ rows: "", columns: "", row: "", column: "" });
const tooLong = reactive(new Set<Field>());
const rowCount = computed(() => parseExplicitTracks(values.rows));
const columnCount = computed(() => parseExplicitTracks(values.columns));
const row = computed(() => rowCount.value === null || tooLong.has("row") ? null : resolveGridAxis(rowCount.value, values.row));
const column = computed(() => columnCount.value === null || tooLong.has("column") ? null : resolveGridAxis(columnCount.value, values.column));
const result = computed(() => {
  if (!row.value || !("grid" in row.value) || !column.value || !("grid" in column.value)) return null;
  const y = row.value.grid;
  const x = column.value.grid;
  return {
    rows: y.last - y.first,
    columns: x.last - x.first,
    rowLabels: lines(y),
    columnLabels: lines(x),
    explicit: area(y, x, 1, 1, y.explicitEnd, x.explicitEnd),
    item: area(y, x, y.start, x.start, y.end, x.end),
    axes: [{ label: "rowsAxis", axis: y }, { label: "columnsAxis", axis: x }] as const,
  };
});

const announcement = computed(() => result.value?.axes.map(({ label, axis }) =>
  t("cssGrid." + label) + ". " + t("cssGrid.summary", axisSummary(axis)),
).join(" ") ?? "");

function area(y: GridAxis, x: GridAxis, top: number, left: number, bottom: number, right: number) {
  return `${top - y.first + 1} / ${left - x.first + 1} / ${bottom - y.first + 1} / ${right - x.first + 1}`;
}

function lines(axis: GridAxis) {
  return Array.from({ length: axis.last - axis.first + 1 }, (_, index) => {
    const line = axis.first + index;
    return { label: gridLineLabel(line, axis.explicitEnd), boundary: line === 1 || line === axis.explicitEnd };
  });
}

function axisSummary(axis: GridAxis) {
  return {
    start: gridLineLabel(axis.start, axis.explicitEnd),
    end: gridLineLabel(axis.end, axis.explicitEnd),
    span: axis.end - axis.start,
    before: axis.before,
    after: axis.after,
  };
}

function update(field: Field, event: Event) {
  const input = event.currentTarget as HTMLInputElement;
  if (input.value.length > gridPlacementLimits.characters) {
    tooLong.add(field);
    values[field] = input.value = "";
  } else {
    tooLong.delete(field);
    values[field] = input.value;
  }
}

function errorFor(field: Field) {
  if (tooLong.has(field)) return t("cssGrid.length");
  if (!values[field]) return "";
  if (field === "rows" || field === "columns") {
    return (field === "rows" ? rowCount.value : columnCount.value) === null ? t("cssGrid.count") : "";
  }
  const axis = field === "row" ? row.value : column.value;
  return axis && "error" in axis ? t("cssGrid." + axis.error) : "";
}

function replace(sample: boolean) {
  for (const field of fields) values[field] = sample ? gridPlacementSample[field] : "";
  tooLong.clear();
}
</script>

<template>
  <div class="tool-panel">
    <div class="tool-toolbar">
      <div class="toolbar-label">{{ t("labels.input") }}</div>
      <div class="control-row">
        <Button variant="outline" size="sm" data-testid="css-grid-placement-sample" @click="replace(true)">{{ t("actions.sample") }}</Button>
        <Button variant="ghost" size="sm" data-testid="css-grid-placement-clear" @click="replace(false)">{{ t("actions.clear") }}</Button>
      </div>
    </div>
    <p id="css-grid-placement-input-help" class="hint">{{ t("cssGrid.input") }}</p>
    <div class="grid-controls">
      <div v-for="field in fields" :key="field" class="grid-field">
        <label class="field-label" :for="'css-grid-placement-' + field">{{ t("cssGrid." + field) }}</label>
        <input
          :id="'css-grid-placement-' + field"
          type="text"
          :inputmode="field === 'rows' || field === 'columns' ? 'numeric' : 'text'"
          autocomplete="off"
          autocapitalize="off"
          dir="ltr"
          spellcheck="false"
          class="grid-control"
          :value="values[field]"
          :aria-invalid="Boolean(errorFor(field))"
          :aria-describedby="'css-grid-placement-input-help' + (errorFor(field) ? ' css-grid-error-' + field : '')"
          @input="update(field, $event)"
        />
        <p v-if="errorFor(field)" :id="'css-grid-error-' + field" class="error-panel" role="alert">{{ errorFor(field) }}</p>
      </div>
    </div>
  </div>
  <section v-if="result" class="result-panel" data-testid="css-grid-placement-result">
    <div class="result-header"><h2 id="css-grid-preview-heading">{{ t("cssGrid.preview") }}</h2></div>
    <p class="hint">{{ t("cssGrid.legend") }}</p>
    <div class="grid-scroll" tabindex="0" role="region" aria-labelledby="css-grid-preview-heading">
      <div class="diagram" aria-hidden="true">
        <div
          class="track-grid"
          data-testid="css-grid-placement-tracks"
          :style="{ '--rows': result.rows, '--columns': result.columns }"
        >
          <div class="item-area" data-testid="css-grid-placement-item" :style="{ gridArea: result.item }"></div>
          <div class="explicit-area" data-testid="css-grid-placement-explicit" :style="{ gridArea: result.explicit }"></div>
          <span
            v-for="(line, index) in result.columnLabels" :key="index"
            class="column-line" :class="{ boundary: line.boundary }"
            :style="{ left: 'calc(var(--track) * ' + index + ')' }"
          >{{ line.label }}</span>
          <span
            v-for="(line, index) in result.rowLabels" :key="index"
            class="row-line" :class="{ boundary: line.boundary }"
            :style="{ top: 'calc(var(--track) * ' + index + ')' }"
          >{{ line.label }}</span>
        </div>
      </div>
    </div>
    <ul class="axis-summary">
      <li v-for="entry in result.axes" :key="entry.label">
        <strong>{{ t("cssGrid." + entry.label) }}</strong>
        <span :data-testid="'css-grid-placement-' + entry.label">{{ t("cssGrid.summary", axisSummary(entry.axis)) }}</span>
      </li>
    </ul>
  </section>
  <EmptyResult v-else />
  <p class="sr-only" role="status" aria-atomic="true" data-testid="css-grid-placement-status">{{ announcement }}</p>
</template>

<style scoped>
.grid-controls { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: .75rem; margin-top: .75rem; }
.grid-field { display: grid; align-content: start; min-width: 0; gap: .25rem; }
.grid-control { width: 100%; min-height: 2.25rem; border: 1px solid var(--input); border-radius: var(--radius); padding-inline: .75rem; background: var(--background); }
.grid-control[aria-invalid="true"] { border-color: var(--destructive); }
.grid-control:focus-visible, .grid-scroll:focus-visible { outline: 2px solid var(--ring); outline-offset: 2px; }
.grid-scroll { overflow: auto; max-block-size: 27rem; margin-block: .75rem; border-radius: var(--radius); border: 1px solid var(--border); }
.diagram { width: max-content; padding: 2rem 1.75rem 1rem 3.5rem; direction: ltr; }
.track-grid {
  --track: 3rem;
  --line: color-mix(in srgb, var(--foreground) 68%, var(--muted));
  display: grid;
  position: relative;
  inline-size: calc(var(--columns) * var(--track));
  block-size: calc(var(--rows) * var(--track));
  grid-template: repeat(var(--rows), var(--track)) / repeat(var(--columns), var(--track));
  outline: 1px solid var(--line);
  background:
    linear-gradient(to right, var(--line) 1px, transparent 1px),
    linear-gradient(to bottom, var(--line) 1px, transparent 1px),
    var(--muted);
  background-size: var(--track) var(--track);
}
.item-area { background: color-mix(in srgb, var(--primary) 30%, transparent); outline: 2px solid var(--primary); outline-offset: -2px; }
.explicit-area { border: 2px dashed var(--foreground); }
.column-line, .row-line { position: absolute; white-space: nowrap; font-size: .75rem; font-variant-numeric: tabular-nums; }
.column-line { bottom: calc(100% + .375rem); transform: translateX(-50%); }
.row-line { right: calc(100% + .375rem); transform: translateY(-50%); }
.boundary { font-weight: 700; }
.axis-summary { display: grid; gap: .4rem; padding: 0; list-style: none; }
.axis-summary li { display: flex; flex-wrap: wrap; gap: .25rem .6rem; }
</style>
