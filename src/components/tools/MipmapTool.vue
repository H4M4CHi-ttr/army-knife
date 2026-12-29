<script setup vapor lang="ts">
import { computed, ref } from "vue";
import { Button } from "@/components/ui/button";
import { useAppI18n } from "@/i18n/useAppI18n";
import { mipFormats, mipLayout, type MipFormat } from "@/lib/tools/mipmap";

const { t } = useAppI18n();
const width = ref("12"), height = ref("8"), format = ref<MipFormat>("BC1");
const result = computed(() => mipLayout(width.value, height.value, format.value));
function sample() { width.value = "12"; height.value = "8"; format.value = "BC1"; }
</script>
<template>
  <section class="tool-panel">
    <div class="grid gap-3 md:grid-cols-3">
      <div><label for="mipmap-input" class="field-label block">{{ t("mip.width") }}</label>
        <input id="mipmap-input" v-model="width" class="w-full rounded-md border bg-background p-2 font-mono text-base" type="text" inputmode="numeric" autocomplete="off" /></div>
      <div><label for="mip-height" class="field-label block">{{ t("mip.height") }}</label>
        <input id="mip-height" v-model="height" class="w-full rounded-md border bg-background p-2 font-mono text-base" type="text" inputmode="numeric" autocomplete="off" /></div>
      <div><label for="mip-format" class="field-label block">{{ t("mip.format") }}</label>
        <select id="mip-format" v-model="format" class="w-full rounded-md border bg-background p-2">
          <option v-for="(_, key) in mipFormats" :key="key" :value="key">{{ key }}</option>
        </select></div>
    </div>
    <p class="hint my-2">{{ t("mip.rule") }} {{ t("tool.mipmap.hint") }}</p>
    <Button size="sm" variant="outline" @click="sample">{{ t("actions.sample") }}</Button>
  </section>
  <p v-if="!result" class="error-panel" role="alert">{{ t("mip.error") }}</p>
  <section v-else class="result-panel" data-testid="mip-result">
    <p role="status" aria-live="polite">{{ t("mip.total") }}: <strong data-testid="mip-total">{{ result.total }} B</strong></p>
    <table class="mt-2 w-full text-left">
      <caption class="sr-only">{{ t("tool.mipmap.description") }}</caption>
      <thead><tr><th scope="col">{{ t("mip.level") }}</th><th scope="col">{{ t("mip.size") }}</th><th scope="col">{{ t("mip.bytes") }}</th></tr></thead>
      <tbody><tr v-for="(level, index) in result.levels" :key="index" class="border-t">
        <th scope="row" class="py-1 font-mono">{{ index }}</th><td class="font-mono">{{ level.width }} × {{ level.height }}</td>
        <td class="font-mono">{{ level.bytes }}</td></tr></tbody>
    </table>
  </section>
</template>
