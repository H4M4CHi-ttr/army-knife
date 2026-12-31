<script setup vapor lang="ts">
import { computed, ref } from "vue";
import { Button } from "@/components/ui/button";
import { useAppI18n } from "@/i18n/useAppI18n";
import { locateSprite, spriteSample } from "@/lib/tools/sprite-grid";

const { t } = useAppI18n();
const input = ref({ ...spriteSample });
const result = computed(() => locateSprite(input.value));
const fields = [
  ["width", "sprite.width"], ["height", "sprite.height"], ["tileWidth", "sprite.tileWidth"],
  ["tileHeight", "sprite.tileHeight"], ["margin", "sprite.margin"], ["gap", "sprite.gap"], ["index", "sprite.index"],
] as const;
</script>

<template>
  <section class="tool-panel">
    <div class="grid gap-3 sm:grid-cols-2">
      <div v-for="[key, label] in fields" :key="key" class="min-w-0">
        <label :for="key === 'width' ? 'sprite-grid-input' : 'sprite-' + key" class="field-label block">{{ t(label) }}</label>
        <input :id="key === 'width' ? 'sprite-grid-input' : 'sprite-' + key" v-model="input[key]" type="text"
          inputmode="numeric" autocomplete="off" class="w-full rounded-md border bg-background p-2 font-mono text-base" />
      </div>
    </div>
    <p class="hint my-2">{{ t("tool.sprite-grid.hint") }}</p>
    <Button size="sm" variant="outline" @click="input = { ...spriteSample }">{{ t("actions.sample") }}</Button>
  </section>
  <p v-if="!result" class="error-panel" role="alert">{{ t("sprite.error") }}</p>
  <section v-else class="result-panel min-w-0" aria-live="polite">
    <dl class="grid gap-3 sm:grid-cols-2">
      <div><dt class="hint">{{ t("sprite.grid") }}</dt><dd class="break-all font-mono" data-testid="sprite-grid">{{ result.columns }} × {{ result.rows }} = {{ result.total }}</dd></div>
      <div v-if="result.rect"><dt class="hint">{{ t("sprite.rect") }}</dt><dd class="break-all font-mono" data-testid="sprite-rect">{{ result.rect.x }}, {{ result.rect.y }}, {{ result.rect.w }}, {{ result.rect.h }}</dd></div>
    </dl>
    <svg v-if="result.rect" :viewBox="'0 0 ' + result.width + ' ' + result.height" aria-hidden="true" class="my-3 h-32 w-full text-primary">
      <rect :width="result.width" :height="result.height" fill="currentColor" opacity=".14" />
      <rect :x="result.rect.x" :y="result.rect.y" :width="result.rect.w" :height="result.rect.h" fill="currentColor" />
    </svg>
    <p v-else role="status">{{ t("sprite.missing") }}</p>
  </section>
</template>
