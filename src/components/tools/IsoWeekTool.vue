<script setup vapor lang="ts">
import { computed, ref } from "vue";
import { Button } from "@/components/ui/button";
import { useAppI18n } from "@/i18n/useAppI18n";
import { isoWeek } from "@/lib/tools/iso-week";

const { t, locale } = useAppI18n();
const sample = "2021-01-01";
const input = ref(sample);
const result = computed(() => isoWeek(input.value));
const weekdays = computed(() => {
  const format = new Intl.DateTimeFormat(locale.value, { weekday: "short", timeZone: "UTC" });
  return Array.from({ length: 7 }, (_, index) => format.format(Date.UTC(2024, 0, 1 + index)));
});

function edit(event: Event) {
  const field = event.target as HTMLTextAreaElement;
  if (field.value.length > 10) field.value = "";
  input.value = field.value;
}
</script>

<template>
  <div class="tool-panel">
    <div class="tool-toolbar">
      <label for="iso-week-input" class="toolbar-label">{{ t("week.input") }}</label>
      <Button variant="outline" size="sm" @click="input = sample">{{ t("actions.sample") }}</Button>
    </div>
    <textarea id="iso-week-input" rows="1" class="w-full resize-none rounded-md border bg-background p-3 font-mono text-base"
      autocomplete="off" autocapitalize="characters" :spellcheck="false" :value="input"
      :aria-invalid="!result" aria-describedby="week-help" @input="edit" />
    <p class="hint mt-2" id="week-help">YYYY-MM-DD / YYYY-Www-D · {{ t("tool.iso-week.hint") }}</p>
  </div>
  <p v-if="!result" class="error-panel" role="alert">{{ t("week.error") }}</p>
  <section v-else class="result-panel" data-testid="week-result">
    <div role="status" aria-atomic="true">
      <div class="flex flex-wrap items-center gap-2 font-mono text-lg font-semibold">
        <span>{{ result.date }}</span> ↔ <span>{{ result.code }}</span>
      </div>
      <p v-if="result.crossesYear" class="mt-2 text-sm font-medium">{{ t("week.boundary") }}</p>
    </div>
    <p class="hint mt-3">{{ t("week.choose") }}</p>
    <div class="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4 xl:grid-cols-7">
      <button v-for="(date, index) in result.days" :key="index" type="button" :disabled="!date"
        class="grid gap-1 rounded-md border px-1 py-2 text-sm hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring aria-pressed:border-primary aria-pressed:bg-primary aria-pressed:text-primary-foreground disabled:opacity-60"
        :aria-pressed="date === result.date" @click="date && (input = date)">
        <span>{{ index + 1 }} · {{ weekdays[index] }}</span>
        <span class="font-mono text-xs">{{ date ?? "—" }}</span>
      </button>
    </div>
    <p class="hint mt-3">{{ t("week.rule") }}</p>
    <p v-if="result.days.includes(null)" class="hint">{{ t("week.limit") }}</p>
  </section>
</template>
