<script setup vapor lang="ts">
import { computed, ref } from "vue";
import { Button } from "@/components/ui/button";
import { useAppI18n } from "@/i18n/useAppI18n";
import { accessorComponents, accessorLayout, accessorTypes, type AccessorInput } from "@/lib/tools/gltf-accessor";

const { t } = useAppI18n();
const example: AccessorInput = {
  type: "VEC3", component: "5126", count: "3", offset: "12",
  viewOffset: "64", viewLength: "72", stride: "24",
};
const input = ref({ ...example });
const result = computed(() => accessorLayout(input.value));
const fields = [
  { key: "count", id: "gltf-accessor-input", label: "accessor.count" },
  { key: "offset", id: "gltf-offset", label: "accessor.byteOffset" },
  { key: "viewOffset", id: "gltf-viewOffset", label: "bufferView.byteOffset" },
  { key: "viewLength", id: "gltf-viewLength", label: "bufferView.byteLength" },
  { key: "stride", id: "gltf-stride", label: "bufferView.byteStride" },
] as const;

function sample() { input.value = { ...example }; }
</script>

<template>
  <section class="tool-panel">
    <div class="grid gap-3 sm:grid-cols-2">
      <div class="min-w-0">
        <label for="gltf-type" class="field-label block">accessor.type</label>
        <select id="gltf-type" v-model="input.type" class="w-full rounded-md border bg-background p-2 font-mono">
          <option v-for="type in accessorTypes" :key="type" :value="type">{{ type }}</option>
        </select>
      </div>
      <div class="min-w-0">
        <label for="gltf-component" class="field-label block">accessor.componentType</label>
        <select id="gltf-component" v-model="input.component" class="w-full rounded-md border bg-background p-2 font-mono">
          <option v-for="(value, key) in accessorComponents" :key="key" :value="key">{{ key }} · {{ value.name }}</option>
        </select>
      </div>
      <div v-for="field in fields" :key="field.key" class="min-w-0">
        <label :for="field.id" class="field-label block break-all">{{ field.label }}</label>
        <input :id="field.id" v-model="input[field.key]" class="w-full rounded-md border bg-background p-2 font-mono text-base" type="text" inputmode="numeric" autocomplete="off" />
      </div>
    </div>
    <p class="hint my-2">{{ t("gltf.rule") }}</p>
    <Button size="sm" variant="outline" @click="sample">{{ t("actions.sample") }}</Button>
  </section>
  <p v-if="!result" class="error-panel" role="alert">{{ t("gltf.error") }}</p>
  <section v-else class="result-panel min-w-0" data-testid="gltf-result">
    <p :class="result.remaining < 0 ? 'text-destructive' : ''" role="status" aria-live="polite" class="font-medium">
      {{ result.remaining < 0 ? t("gltf.overflow") : t("gltf.fits") }}:
      <strong data-testid="gltf-gap" class="break-all font-mono">{{ Math.abs(result.remaining) }} B</strong>
    </p>
    <dl class="mt-3 grid gap-3 sm:grid-cols-2">
      <div><dt class="hint">{{ t("gltf.packed") }}</dt><dd class="break-all font-mono">{{ result.packedBytes }} B</dd></div>
      <div><dt class="hint">{{ t("gltf.element") }}</dt><dd data-testid="gltf-element" class="break-all font-mono">{{ result.elementBytes }} B</dd></div>
      <div><dt class="hint">{{ t("gltf.stride") }}</dt><dd data-testid="gltf-stride" class="break-all font-mono">{{ result.stride }} B</dd></div>
      <div><dt class="hint">{{ t("gltf.span") }}</dt><dd data-testid="gltf-span" class="break-all font-mono">{{ result.span }} B</dd></div>
      <div><dt class="hint">{{ t("gltf.required") }}</dt><dd data-testid="gltf-required" class="break-all font-mono">{{ result.required }} B</dd></div>
      <div><dt class="hint">{{ t("gltf.range") }}</dt><dd data-testid="gltf-range" class="break-all font-mono">[{{ result.start }}, {{ result.end }})</dd></div>
    </dl>
    <p class="hint mt-3">{{ t("tool.gltf-accessor.hint") }}</p>
  </section>
</template>
