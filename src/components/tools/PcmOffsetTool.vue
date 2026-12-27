<script setup vapor lang="ts">
import { computed, ref } from "vue";
import { Button } from "@/components/ui/button";
import { useAppI18n } from "@/i18n/useAppI18n";
import { containerBits, locatePcmByte } from "@/lib/tools/pcm-offset";

const { t } = useAppI18n();
const offset = ref("11"), channels = ref("2"), bits = ref<number>(24);
const result = computed(() => locatePcmByte(offset.value, channels.value, bits.value));
const keys = ["frame", "channel", "sampleByte", "frameBytes"] as const;

function edit(event: Event, field: "offset" | "channels", limit: number) {
  const input = event.target as HTMLInputElement;
  // Keep one extra character so an oversized paste is invalid, never a different number.
  if (input.value.length > limit + 1) input.value = input.value.slice(0, limit + 1);
  (field === "offset" ? offset : channels).value = input.value;
}
function sample() { offset.value = "11"; channels.value = "2"; bits.value = 24; }
</script>
<template>
  <section class="tool-panel">
    <div class="grid gap-3 md:grid-cols-3">
      <div><label class="field-label block" for="pcm-offset-input">{{ t("pcm.offset") }}</label>
        <input id="pcm-offset-input" class="w-full rounded-md border bg-background p-2 font-mono text-base"
          :value="offset" inputmode="numeric" autocomplete="off" aria-describedby="pcm-help" @input="edit($event, 'offset', 20)" /></div>
      <div><label class="field-label block" for="pcm-channels">{{ t("pcm.channels") }}</label>
        <input id="pcm-channels" class="w-full rounded-md border bg-background p-2 font-mono text-base"
          :value="channels" inputmode="numeric" autocomplete="off" @input="edit($event, 'channels', 2)" /></div>
      <div><label class="field-label block" for="pcm-bits">{{ t("pcm.bits") }}</label>
        <select id="pcm-bits" v-model.number="bits" class="w-full rounded-md border bg-background p-2">
          <option v-for="width in containerBits" :key="width" :value="width">{{ width }}</option>
        </select></div>
    </div>
    <p id="pcm-help" class="hint my-2">{{ t("pcm.rule") }} {{ t("tool.pcm-offset.hint") }}</p>
    <Button size="sm" variant="outline" @click="sample">{{ t("actions.sample") }}</Button>
  </section>
  <p v-if="!result" role="alert" class="error-panel">{{ t("pcm.error") }}</p>
  <section v-else class="result-panel" role="status" data-testid="pcm-result">
    <dl class="grid gap-3 sm:grid-cols-2">
      <div v-for="key in keys" :key="key"><dt class="field-label">{{ t(`pcm.${key}`) }}</dt>
        <dd class="break-all font-mono" :data-testid="'pcm-'+key">{{ String(result[key]) }}</dd></div>
      <div><dt class="field-label">{{ t("pcm.range") }}</dt>
        <dd class="break-all font-mono" data-testid="pcm-range">[{{ String(result.start) }}, {{ String(result.end) }}) B</dd></div>
    </dl>
  </section>
</template>
