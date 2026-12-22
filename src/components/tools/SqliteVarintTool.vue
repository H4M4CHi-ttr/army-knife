<script setup vapor lang="ts">
import { computed, ref } from "vue";
import { Button } from "@/components/ui/button";
import { useAppI18n } from "@/i18n/useAppI18n";
import { fromHex, fromRowid } from "@/lib/tools/sqlite-varint";

const { t } = useAppI18n();
const fields = ["rowid", "hex"] as const;
type Field = typeof fields[number];
const source = ref<Field>("rowid");
const input = ref("300");
const result = computed(() => source.value === "rowid" ? fromRowid(input.value) : fromHex(input.value));
const length = computed(() => (source.value === "rowid" ? result.value : input.value)?.replaceAll(" ", "").length);

function edit(field: Field, element: HTMLTextAreaElement) {
  if (element.value.length > 26) element.value = "";
  source.value = field;
  input.value = element.value;
}
</script>

<template>
  <div class="tool-panel">
    <div class="tool-toolbar">
      <span class="toolbar-label">SQLite varint</span>
      <Button variant="outline" size="sm" @click="source = 'rowid'; input = '300'">{{ t("actions.sample") }}</Button>
    </div>
    <div class="grid gap-4 md:grid-cols-2">
      <label v-for="field in fields" :key="field" class="grid min-w-0 gap-2">
        <span class="field-label">{{ t(field === 'rowid' ? 'varint.rowid' : 'varint.hex') }}</span>
        <textarea :id="field === 'rowid' ? 'sqlite-varint-input' : 'sqlite-varint-hex'"
          class="w-full min-w-0 resize-none rounded-md border bg-background p-3 font-mono text-base" rows="2"
          autocomplete="off" autocapitalize="off" :spellcheck="false"
          :value="field === source ? input : result ?? ''" :aria-invalid="field === source && result === null"
          aria-describedby="varint-help" @input="edit(field, $event.target as HTMLTextAreaElement)" />
      </label>
    </div>
    <p id="varint-help" class="hint mt-3">{{ t("varint.edit") }} {{ t("tool.sqlite-varint.hint") }}</p>
  </div>
  <p v-if="result === null" class="error-panel" role="alert">
    {{ t(source === "rowid" ? "varint.range" : "varint.format") }}
  </p>
  <section v-else class="result-panel" role="status" data-testid="varint-result">
    <strong>{{ t("varint.size") }} · {{ (length ?? 0) / 2 }}</strong>
    <p class="hint">{{ t("varint.ninth") }}</p>
  </section>
</template>
