<script setup vapor lang="ts">
import { computed, ref } from "vue";
import { Button } from "@/components/ui/button";
import { useAppI18n } from "@/i18n/useAppI18n";
import { compareWidths, validWidth, widthFields, widthSample, type WidthField } from "@/lib/tools/css-width";

const { t } = useAppI18n();
const values = ref({ ...widthSample });
const errors = computed(() => widthFields.filter(key => !validWidth(key, values.value[key])));
const result = computed(() => compareWidths(values.value));

function update(key: WidthField, event: Event) {
  const field = event.target as HTMLInputElement;
  if (field.value.length > 4) field.value = "";
  values.value[key] = field.value;
}

function paste(key: WidthField, event: ClipboardEvent) {
  // Reject multiline text before the browser silently joins the lines.
  const text = event.clipboardData?.getData("text/plain");
  if (text && (text.length > 4 || /[\r\n]/u.test(text))) {
    event.preventDefault();
    values.value[key] = "";
  }
}
</script>

<template>
  <div class="tool-panel">
    <div class="tool-toolbar">
      <div class="toolbar-label">{{ t("labels.input") }} (px)</div>
      <Button variant="outline" size="sm" data-testid="width-reset" @click="values = { ...widthSample }">{{ t("actions.sample") }}</Button>
    </div>
    <div class="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-5">
      <label v-for="key in widthFields" :key="key" class="grid min-w-0 gap-1">
        <span class="field-label">{{ key }}</span>
        <input :id="key === 'width' ? 'css-width-input' : 'css-width-' + key"
          class="native-select min-w-0 w-full font-mono" type="text" autocomplete="off" autocapitalize="off"
          :inputmode="key === 'max-width' ? 'text' : 'numeric'" :spellcheck="false" :value="values[key]"
          :aria-invalid="errors.includes(key)" aria-describedby="width-format width-edges"
          @input="update(key, $event)" @paste="paste(key, $event)" @drop.prevent />
      </label>
    </div>
    <p id="width-format" class="hint mt-3">{{ t("widthCalc.format") }}</p>
    <p id="width-edges" class="hint">{{ t("widthCalc.edges") }}</p>
  </div>
  <p v-if="errors.length" class="error-panel" role="alert">{{ errors.join(", ") }} — {{ t("widthCalc.format") }}</p>
  <section v-if="result" class="result-panel" data-testid="width-result" role="status" aria-atomic="true">
    <h2 class="font-semibold">{{ t("widthCalc.target") }}</h2>
    <p class="font-mono text-xl" data-testid="width-rule">{{ result.rule }} → {{ result.target }} px</p>
    <p v-if="result.conflict" class="mt-2" data-testid="width-conflict">{{ t("widthCalc.conflict") }}</p>
    <p v-if="result.floor" class="mt-2" data-testid="width-floor">{{ t("widthCalc.floor") }}</p>
    <div v-for="box in result.boxes" :key="box.sizing" class="mt-5">
      <div class="flex flex-wrap items-center justify-between gap-1">
        <h3 class="font-mono font-semibold">{{ box.sizing }}</h3>
        <span class="text-sm">{{ t("widthCalc.total") }} <strong :data-testid="box.sizing + '-total'">{{ box.total }} px</strong></span>
      </div>
      <div class="my-2 h-6 overflow-hidden rounded bg-muted" aria-hidden="true">
        <div class="flex h-full justify-center bg-slate-500" :style="{ width: box.total / result.scale * 100 + '%' }">
          <div class="flex h-full justify-center bg-amber-400" :style="{ width: (box.content + 2 * result.padding) / (box.total || 1) * 100 + '%' }">
            <div class="h-full bg-sky-600" :style="{ width: box.content / (box.content + 2 * result.padding || 1) * 100 + '%' }"></div>
          </div>
        </div>
      </div>
      <div class="flex flex-wrap gap-x-4 gap-y-1 text-sm">
        <span><span class="inline-block size-2.5 bg-sky-600"></span> {{ t("widthCalc.content") }} <b :data-testid="box.sizing + '-content'">{{ box.content }} px</b></span>
        <span><span class="inline-block size-2.5 bg-amber-400"></span> padding 2 × {{ result.padding }} px</span>
        <span><span class="inline-block size-2.5 bg-slate-500"></span> border 2 × {{ result.border }} px</span>
      </div>
    </div>
    <p class="hint mt-4">{{ t("tool.css-width.hint") }}</p>
  </section>
</template>
