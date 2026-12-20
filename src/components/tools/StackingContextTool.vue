<script setup vapor lang="ts">
import { computed, ref } from "vue";
import { Button } from "@/components/ui/button";
import { useAppI18n } from "@/i18n/useAppI18n";
import { exampleLevels, layers, paintOrder, validLevel, type Layer } from "@/lib/tools/stacking-context";

const { t } = useAppI18n();
const levels = ref({ ...exampleLevels });
const errors = computed(() => layers.filter(key => !validLevel(levels.value[key])));
const order = computed(() => paintOrder(levels.value));

function update(key: Layer, event: Event) {
  const input = event.target as HTMLInputElement;
  if (input.value.length > 5) input.value = "";
  levels.value[key] = input.value;
}

function paste(key: Layer, event: ClipboardEvent) {
  // A native single-line input would concatenate separate lines.
  const text = event.clipboardData?.getData("text/plain");
  if (text && (text.length > 5 || /[\r\n]/u.test(text))) {
    event.preventDefault();
    levels.value[key] = "";
  }
}
</script>

<template>
  <div class="tool-panel">
    <div class="tool-toolbar">
      <div class="toolbar-label">z-index</div>
      <Button variant="outline" size="sm" data-testid="stack-reset" @click="levels = { ...exampleLevels }">{{ t("actions.sample") }}</Button>
    </div>
    <p class="hint mb-3">{{ t("stack.tree") }}</p>
    <div class="grid grid-cols-3 gap-3">
      <label v-for="key in layers" :key="key" class="grid min-w-0 gap-1">
        <span class="field-label">{{ key }}</span>
        <input :id="key === 'A' ? 'stacking-context-input' : 'stacking-context-' + key"
          class="native-select min-w-0 w-full font-mono" type="text" autocomplete="off" autocapitalize="off"
          :spellcheck="false" :value="levels[key]" :aria-invalid="errors.includes(key)" aria-describedby="stack-format"
          @input="update(key, $event)" @paste="paste(key, $event)" @drop.prevent />
      </label>
    </div>
    <p id="stack-format" class="hint mt-2">{{ t("stack.format") }}</p>
    <Button variant="outline" size="sm" class="mt-3" data-testid="stack-toggle"
      @click="levels.A = levels.A === 'auto' ? '0' : 'auto'">
      A → z-index: {{ levels.A === "auto" ? "0" : "auto" }}
    </Button>
  </div>
  <p v-if="errors.length" class="error-panel" role="alert">{{ errors.join(", ") }} — {{ t("stack.format") }}</p>
  <section v-if="order" class="result-panel grid items-center gap-4 md:grid-cols-2" data-testid="stack-result">
    <div class="relative isolate h-56 rounded-lg border bg-muted/40 text-lg font-bold text-white" aria-hidden="true" data-testid="stack-stage">
      <div data-layer="A" class="absolute left-[5%] top-[6%] h-[60%] w-[60%] rounded-lg bg-blue-800 p-3"
        :style="{ zIndex: levels.A }">A
        <div data-layer="B" class="absolute left-[30%] top-[35%] h-full w-full rounded-lg bg-teal-700 px-3 pt-1 text-right"
          :style="{ zIndex: levels.B }">B</div>
      </div>
      <div data-layer="C" class="absolute bottom-[5%] right-[5%] flex h-[52%] w-[52%] items-end justify-end rounded-lg bg-orange-800 p-3"
        :style="{ zIndex: levels.C }">C</div>
    </div>
    <div role="status" aria-atomic="true">
      <h2 class="field-label">{{ t("stack.order") }}</h2>
      <p class="my-2 font-mono text-2xl font-semibold" data-testid="stack-order">{{ order.join(" → ") }}</p>
      <p>{{ t(levels.A === "auto" ? "stack.free" : "stack.group") }}</p>
      <p class="hint mt-2">{{ t("tool.stacking-context.hint") }}</p>
    </div>
  </section>
</template>
