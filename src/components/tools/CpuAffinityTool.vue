<script setup vapor lang="ts">
import { computed, ref } from "vue";
import OutputActions from "@/components/OutputActions.vue";
import { Button } from "@/components/ui/button";
import { useAppI18n } from "@/i18n/useAppI18n";
import { affinityInputLimit, cpuAffinity } from "@/lib/tools/cpu-affinity";

const { t } = useAppI18n();
const sample = "0-3,8,10-11";
const input = ref(sample);
const result = computed(() => cpuAffinity(input.value));

function edit(event: Event) {
  const field = event.target as HTMLTextAreaElement;
  if (field.value.length > affinityInputLimit) field.value = "";
  input.value = field.value;
}
</script>

<template>
  <div class="tool-panel">
    <div class="tool-toolbar">
      <label for="cpu-affinity-input" class="toolbar-label">{{ t("affinity.input") }}</label>
      <Button variant="outline" size="sm" @click="input = sample">{{ t("actions.sample") }}</Button>
    </div>
    <textarea id="cpu-affinity-input" rows="3" class="w-full rounded-md border bg-background p-3 font-mono text-base"
      autocomplete="off" autocapitalize="off" :spellcheck="false" :value="input"
      :aria-invalid="!result" aria-describedby="affinity-help" @input="edit" />
    <p class="hint mt-2" id="affinity-help">{{ t("affinity.enter") }} {{ t("tool.cpu-affinity.hint") }}</p>
  </div>
  <p v-if="!result" class="error-panel" role="alert">{{ t("affinity.error") }}</p>
  <section v-else class="result-panel" data-testid="affinity-result">
    <div class="tool-toolbar">
      <strong role="status">{{ t("affinity.count") }} · {{ result.count }}</strong>
      <Button variant="outline" size="sm" data-testid="affinity-swap" @click="input = result.output">{{ t("affinity.swap") }}</Button>
    </div>
    <div class="grid gap-3 lg:grid-cols-2">
      <section v-for="key in (['hex', 'list'] as const)" :key="key" class="min-w-0 rounded-md border p-3"
        :aria-label="t(key === 'hex' ? 'affinity.hex' : 'affinity.list')" :data-testid="'affinity-' + key">
        <div class="tool-toolbar">
          <span class="field-label">{{ t(key === 'hex' ? 'affinity.hex' : 'affinity.list') }}</span>
          <OutputActions :text="result[key]" copy-only />
        </div>
        <code class="break-all">{{ result[key] }}</code>
      </section>
    </div>
    <p class="hint mt-3">{{ t("affinity.rule") }} {{ t("affinity.limit") }}</p>
  </section>
</template>
