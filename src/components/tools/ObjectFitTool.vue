<script setup vapor lang="ts">
import { computed, ref } from "vue";
import { Button } from "@/components/ui/button";
import EmptyResult from "@/components/EmptyResult.vue";
import OutputActions from "@/components/OutputActions.vue";
import { useAppI18n } from "@/i18n/useAppI18n";
import { dimensions, modes, placeImage, sample, validDimension, type Dimension, type Fit } from "@/lib/tools/object-fit";

const { t } = useAppI18n();
const empty = { width: "", height: "", boxWidth: "", boxHeight: "" };
const values = ref({ ...empty });
const rejected = ref(new Set<Dimension>());
const mode = ref<Fit>("cover");
const position = ref({ x: 50, y: 50 });
const axes = ["x", "y"] as const;
const errors = computed(() => dimensions.filter(key => rejected.value.has(key) ||
  (values.value[key] !== "" && !validDimension(values.value[key]))));
const result = computed(() => placeImage(values.value, mode.value, position.value.x, position.value.y));
const previews = computed(() => {
  const fit = result.value;
  if (!fit) return [];
  const { w, h, bw, bh, left, top, width, height } = fit;
  // The drawing always uses 160 × 90 units. Map the box back into drawing
  // coordinates so the SVG viewport itself clips the image.
  return [
    { label: "original", ratio: w / h, view: "0 0 160 90" },
    { label: "preview", ratio: bw / bh, view: [-left / width * 160, -top / height * 90,
      bw / width * 160, bh / height * 90].join(" ") },
  ];
});

function reset(useSample: boolean) {
  values.value = { ...(useSample ? sample : empty) };
  rejected.value.clear();
  position.value = { x: 50, y: 50 };
  mode.value = "cover";
}

function update(key: Dimension, event: Event) {
  const field = event.target as HTMLInputElement;
  if (field.value.length > 5) {
    rejected.value.add(key);
    field.value = "";
  } else rejected.value.delete(key);
  values.value[key] = field.value;
}

function paste(key: Dimension, event: ClipboardEvent) {
  const text = event.clipboardData?.getData("text/plain");
  if (text && (text.length > 5 || /[\r\n]/u.test(text))) {
    event.preventDefault();
    rejected.value.add(key);
    values.value[key] = "";
  }
}

function px(n: number) {
  return n > 0 && n < 0.001 ? "<0.001" : Number(n.toFixed(3));
}
</script>

<template>
  <div class="tool-panel">
    <div class="tool-toolbar">
      <div class="toolbar-label">{{ t("labels.input") }}</div>
      <div class="control-row">
        <Button variant="outline" size="sm" data-testid="object-fit-sample" @click="reset(true)">{{ t("actions.sample") }}</Button>
        <Button variant="ghost" size="sm" data-testid="object-fit-clear" @click="reset(false)">{{ t("actions.clear") }}</Button>
      </div>
    </div>
    <div class="grid grid-cols-2 gap-3 lg:grid-cols-4">
      <label v-for="key in dimensions" :key="key" class="grid min-w-0 gap-1">
        <span class="field-label">{{ t("objectFit." + key) }}</span>
        <input :id="key === 'width' ? 'object-fit-input' : 'object-fit-' + key" class="native-select min-w-0 w-full font-mono"
          type="text" inputmode="numeric" autocomplete="off" :value="values[key]" :placeholder="sample[key]"
          :aria-invalid="errors.includes(key)" aria-describedby="object-fit-format"
          @input="update(key, $event)" @paste="paste(key, $event)" @drop.prevent />
      </label>
    </div>
    <p id="object-fit-format" class="hint mt-2">{{ t("objectFit.format") }}</p>
    <div class="mt-4 grid gap-4 sm:grid-cols-3">
      <label class="grid gap-1">
        <span class="field-label">object-fit</span>
        <select v-model="mode" class="native-select" id="object-fit-mode">
          <option v-for="item in modes" :key="item" :value="item">{{ item }}</option>
        </select>
      </label>
      <label v-for="axis in axes" :key="axis" class="grid gap-1">
        <span class="field-label">object-position {{ axis }} · {{ position[axis] }}%</span>
        <input v-model.number="position[axis]" :id="'object-fit-' + axis" class="w-full accent-primary" type="range" min="0" max="100" step="1" />
      </label>
    </div>
  </div>
  <p v-if="errors.length" class="error-panel" role="alert">{{ errors.map(key => t("objectFit." + key)).join(" / ") }} — {{ t("objectFit.format") }}</p>
  <section v-else-if="result" class="result-panel" data-testid="object-fit-result">
    <div class="grid gap-4 md:grid-cols-2">
      <figure v-for="item in previews" :key="item.label" class="min-w-0">
        <figcaption class="field-label mb-2">{{ t("objectFit." + item.label) }}</figcaption>
        <div class="grid h-48 place-items-center rounded-md border bg-muted/40 p-2">
          <svg :data-testid="'fit-' + item.label" :viewBox="item.view" preserveAspectRatio="none" aria-hidden="true"
            class="block overflow-hidden bg-slate-300 outline outline-slate-500"
            :style="{ width: 'min(100%, ' + 168 * item.ratio + 'px)', height: 'auto', aspectRatio: String(item.ratio) }">
            <rect width="160" height="90" fill="#91d9ee" />
            <circle cx="122" cy="24" r="14" fill="#ffdb79" />
            <path d="M0 50L29 15L68 58L96 33L160 78V90H0Z" fill="#287d89" />
            <path d="M0 54Q38 40 85 69Q117 43 160 51V90H0Z" fill="#13435b" />
            <path d="M12 90Q35 74 94 69Q66 79 62 90Z" fill="#ffb27d" />
            <rect v-if="item.label === 'original'" :x="result.source.left / result.w * 160" :y="result.source.top / result.h * 90"
              :width="result.source.width / result.w * 160" :height="result.source.height / result.h * 90"
              fill="none" stroke="white" stroke-width="3" stroke-dasharray="6 3" vector-effect="non-scaling-stroke" />
          </svg>
        </div>
      </figure>
    </div>
    <dl class="my-3 grid gap-3 text-sm sm:grid-cols-2" role="status" aria-atomic="true">
      <div><dt class="hint">{{ t("objectFit.rendered") }}</dt>
        <dd class="font-mono">{{ px(result.width) }} × {{ px(result.height) }} px</dd></div>
      <div><dt class="hint">{{ t("objectFit.visible") }}</dt>
        <dd class="font-mono" data-testid="fit-crop">{{ px(result.source.left) }}, {{ px(result.source.top) }} · {{ px(result.source.width) }} × {{ px(result.source.height) }} px</dd></div>
    </dl>
    <div class="result-header">
      <pre class="min-w-0 whitespace-pre-wrap break-all text-sm" data-testid="fit-css">{{ result.css }}</pre>
      <OutputActions :text="result.css" copy-only />
    </div>
    <p class="hint mt-2">{{ t("tool.object-fit.hint") }}</p>
  </section>
  <EmptyResult v-else />
</template>
