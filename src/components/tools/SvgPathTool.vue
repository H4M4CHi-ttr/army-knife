<script setup vapor lang="ts">
import { computed, ref, watchPostEffect } from "vue";
import EmptyResult from "@/components/EmptyResult.vue";
import { Button } from "@/components/ui/button";
import { useAppI18n } from "@/i18n/useAppI18n";
import { parseSvgPath, svgPathInputLimit, svgPathSample } from "@/lib/tools/svg-path";

const { t } = useAppI18n();
const input = ref("");
const rejected = ref(false);
const path = ref<SVGPathElement | null>(null);
const geometry = ref<{ bounds: number[]; viewBox: string } | null>(null);
const parsed = computed(() => parseSvgPath(input.value));
const result = computed(() => !rejected.value && parsed.value.kind === "valid" ? parsed.value : null);
const error = computed(() => {
  if (rejected.value) return t("svgPath.length");
  const value = parsed.value;
  return value.kind === "error" ? t("svgPath." + value.error, { position: value.position }) : "";
});

function replace(value: string) {
  input.value = value;
  rejected.value = false;
}

function edit(event: Event) {
  const field = event.currentTarget as HTMLTextAreaElement;
  if (field.value.length > svgPathInputLimit) {
    field.value = input.value;
    rejected.value = true;
    return;
  }
  replace(field.value);
}

function paste(event: ClipboardEvent) {
  const text = event.clipboardData?.getData("text/plain");
  if (!text) return;
  const { value, selectionStart, selectionEnd } = event.currentTarget as HTMLTextAreaElement;
  if (value.length - (selectionEnd - selectionStart) + text.length > svgPathInputLimit) {
    event.preventDefault();
    rejected.value = true;
  }
}

watchPostEffect(() => {
  const element = path.value;
  const data = result.value;
  geometry.value = null;
  if (!element || !data?.hasOutline) return;

  // Set the validated geometry on the connected node before measuring it.
  element.setAttribute("d", data.path);
  try {
    const { x, y, width, height } = element.getBBox();
    const span = Math.max(width, height);
    const bounds = [x, y, width, height];
    if (!bounds.every(Number.isFinite) || span <= 0) return;
    const padding = span / 10;
    geometry.value = {
      bounds,
      viewBox: [x - padding, y - padding, width + 2 * padding, height + 2 * padding].join(" "),
    };
  } catch {
    // The command list remains useful if native geometry is unavailable.
  }
});

function display(value: number) {
  return String(Number(value.toPrecision(9)));
}
</script>

<template>
  <div class="tool-panel">
    <div class="tool-toolbar">
      <label class="toolbar-label" for="svg-path-input">{{ t("svgPath.input") }}</label>
      <div class="control-row">
        <Button variant="outline" size="sm" data-testid="svg-path-sample" @click="replace(svgPathSample)">{{ t("actions.sample") }}</Button>
        <Button variant="ghost" size="sm" data-testid="svg-path-clear" @click="replace('')">{{ t("actions.clear") }}</Button>
      </div>
    </div>
    <textarea
      id="svg-path-input"
      class="code-editor w-full border-input focus-visible:border-ring focus-visible:ring-ring/50 outline-none focus-visible:ring-3"
      :value="input"
      rows="4"
      spellcheck="false"
      autocomplete="off"
      autocapitalize="off"
      autocorrect="off"
      :aria-describedby="'svg-path-limits' + (error ? ' svg-path-error' : '')"
      :aria-invalid="Boolean(error)"
      @input="edit"
      @paste="paste"
      @dragover.prevent
      @drop.prevent
    ></textarea>
    <p id="svg-path-limits" class="hint">{{ t("svgPath.limits") }}</p>
    <p v-if="error" id="svg-path-error" class="error-panel" role="alert">{{ error }}</p>
  </div>

  <template v-if="result">
    <section class="result-panel">
      <div class="result-header"><h2 id="svg-path-preview-heading">{{ t("svgPath.preview") }}</h2></div>
      <svg
        v-if="result.hasOutline"
        class="block h-48 w-full rounded-md border border-border bg-muted/40"
        :class="{ 'sr-only': !geometry }"
        :viewBox="geometry?.viewBox ?? '0 0 1 1'"
        :aria-hidden="!geometry"
        role="img"
        aria-labelledby="svg-path-preview-heading"
        data-testid="svg-path-preview"
      >
        <path ref="path" fill="none" stroke="currentColor" stroke-width="2" vector-effect="non-scaling-stroke" />
      </svg>
      <template v-if="geometry">
        <h3 class="field-label">{{ t("svgPath.bounds") }}</h3>
        <dl class="grid grid-cols-2 gap-2 sm:grid-cols-4" data-testid="svg-path-bounds">
          <div v-for="(value, index) in geometry.bounds" :key="index">
            <dt class="hint">{{ ["x", "y", "width", "height"][index] }}</dt>
            <dd class="font-mono">{{ display(value) }}</dd>
          </div>
        </dl>
      </template>
      <p v-else class="hint" data-testid="svg-path-no-preview">{{ t("svgPath.noPreview") }}</p>
      <p class="hint">{{ t("svgPath.precision") }}</p>
    </section>

    <section class="result-panel">
      <div class="result-header">
        <h2 id="svg-path-commands-heading">{{ t("svgPath.commandsHeading", { count: result.rows.length }) }}</h2>
      </div>
      <div class="table-scroll" tabindex="0" role="region" aria-labelledby="svg-path-commands-heading">
        <table class="data-table" aria-labelledby="svg-path-commands-heading">
          <thead>
            <tr>
              <th scope="col">#</th>
              <th scope="col">{{ t("svgPath.command") }}</th>
              <th scope="col">{{ t("svgPath.arguments") }}</th>
              <th scope="col">{{ t("svgPath.endpoint") }}</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(row, index) in result.rows" :key="index" data-testid="svg-path-row">
              <th scope="row">{{ index + 1 }}</th>
              <td><code>{{ row.command }}</code></td>
              <td class="break-words whitespace-normal"><code>{{ row.arguments.map(display).join(" ") || "—" }}</code></td>
              <td><code>{{ row.end.map(display).join(", ") }}</code></td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  </template>
  <EmptyResult v-else />
</template>
