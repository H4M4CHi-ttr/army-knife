<script setup vapor lang="ts">
import { computed, ref } from "vue";
import { Button } from "@/components/ui/button";
import { useAppI18n } from "@/i18n/useAppI18n";
import { dibBitDepths, dibLayout } from "@/lib/tools/dib-stride";

const { t } = useAppI18n();
const width = ref("5"), height = ref("3"), bpp = ref<number>(4);
const result = computed(() => dibLayout(width.value, height.value, bpp.value));
const outputs = ["packed", "tail", "pad", "stride", "total"] as const;

function edit(event: Event, field: "width" | "height") {
  const input = event.target as HTMLInputElement;
  // Keep one excess digit so a long paste cannot silently become a valid dimension.
  if (input.value.length > 11) input.value = input.value.slice(0, 11);
  (field === "width" ? width : height).value = input.value;
}
function sample() { width.value = "5"; height.value = "3"; bpp.value = 4; }
</script>
<template>
  <section class="tool-panel">
    <div class="grid gap-3 md:grid-cols-3">
      <div><label class="field-label block" for="dib-stride-input">{{ t("dib.width") }}</label>
        <input id="dib-stride-input" class="w-full rounded-md border bg-background p-2 font-mono text-base"
          inputmode="numeric" autocomplete="off" :value="width" @input="edit($event, 'width')" /></div>
      <div><label class="field-label block" for="dib-height">{{ t("dib.height") }}</label>
        <input id="dib-height" class="w-full rounded-md border bg-background p-2 font-mono text-base"
          inputmode="numeric" autocomplete="off" :value="height" @input="edit($event, 'height')" /></div>
      <div><label class="field-label block" for="dib-depth">{{ t("dib.depth") }}</label>
        <select id="dib-depth" v-model.number="bpp" class="w-full rounded-md border bg-background p-2">
          <option v-for="depth in dibBitDepths" :key="depth" :value="depth">{{ depth }}</option>
        </select></div>
    </div>
    <p class="hint my-2">{{ t("dib.rule") }} {{ t("tool.dib-stride.hint") }}</p>
    <Button size="sm" variant="outline" @click="sample">{{ t("actions.sample") }}</Button>
  </section>
  <p v-if="!result" role="alert" class="error-panel">{{ t("dib.error") }}</p>
  <section v-else class="result-panel" role="status" data-testid="dib-result">
    <dl class="grid gap-3 sm:grid-cols-2">
      <div v-for="key in outputs" :key="key"><dt class="field-label">{{ t(`dib.${key}`) }}</dt>
        <dd class="break-all font-mono" :data-testid="'dib-'+key">{{ String(result[key]) }} {{ key === "tail" ? "bit" : "B" }}</dd></div>
    </dl>
  </section>
</template>
