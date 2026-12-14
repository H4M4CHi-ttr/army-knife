<script setup vapor lang="ts">
import { computed, ref } from "vue";
import CodeInput from "@/components/CodeInput.vue";
import EmptyResult from "@/components/EmptyResult.vue";
import { Button } from "@/components/ui/button";
import { useAppI18n } from "@/i18n/useAppI18n";
import { convertPosition, encodings, LSP_LIMIT, LSP_SAMPLE, type Encoding } from "@/lib/tools/lsp-position";

const { t } = useAppI18n();
// null is untouched or cleared. An explicitly supplied empty document has a valid (0, 0).
const source = ref<string | null>(null);
const line = ref("0");
const character = ref("0");
const encoding = ref<Encoding>("UTF-16");
const rejected = ref(false);
const loading = ref(false);
const version = ref(0);
const analysis = computed(() => loading.value || rejected.value || source.value === null
  ? null : convertPosition(source.value, line.value, character.value, encoding.value));
const result = computed(() => analysis.value?.kind === "result" ? analysis.value : null);
const error = computed(() => analysis.value && analysis.value.kind !== "result" ? analysis.value.kind : "");

const invalidLine = computed(() => error.value === "lineError" || error.value === "range");
const invalidCharacter = computed(() => error.value === "characterError" || error.value === "split");

// Single-line inputs silently join pasted lines. Never turn two coordinates into one.
function pasteCoordinate(event: ClipboardEvent, field: "line" | "character") {
  const text = event.clipboardData?.getData("text/plain");
  if (text && (text.length > 10 || /[\r\n]/u.test(text))) {
    event.preventDefault();
    if (field === "line") line.value = "";
    else character.value = "";
  }
}

function edit(value: string | null) {
  source.value = value;
  rejected.value = false;
}

function replace(sample: boolean) {
  loading.value = false;
  edit(sample ? LSP_SAMPLE : null);
  line.value = sample ? "1" : "0";
  character.value = sample ? "3" : "0";
  encoding.value = "UTF-16";
  version.value++;
}
</script>

<template>
  <div class="tool-panel">
    <div class="tool-toolbar">
      <div class="toolbar-label">{{ t("labels.input") }}</div>
      <div class="control-row">
        <Button variant="outline" size="sm" data-testid="lsp-sample" @click="replace(true)">{{ t("actions.sample") }}</Button>
        <Button variant="ghost" size="sm" data-testid="lsp-clear" @click="replace(false)">{{ t("actions.clear") }}</Button>
      </div>
    </div>
    <CodeInput
      :key="version"
      :model-value="source ?? ''"
      :label="t('lsp.source')"
      :input-hint="t('lsp.limit')"
      input-id="lsp-position-input"
      :rows="4"
      accept="text/*,.js,.ts,.py,.json,.rs,.go,.java"
      preserve-bom
      preserve-carriage-returns
      :max-bytes="LSP_LIMIT"
      @update:model-value="edit"
      @rejected="rejected = true"
      @loading="loading = $event"
    />
    <div class="mt-4 grid gap-3 sm:grid-cols-3">
      <label class="grid gap-1">
        <span class="field-label">{{ t("lsp.encoding") }}</span>
        <select id="lsp-encoding" v-model="encoding" class="native-select">
          <option v-for="value in encodings" :key="value" :value="value">{{ value }}</option>
        </select>
      </label>
      <label class="grid gap-1">
        <span class="field-label">{{ t("lsp.line") }}</span>
        <input id="lsp-line" v-model="line" type="text" inputmode="numeric" autocomplete="off"
          @paste="pasteCoordinate($event, 'line')" @drop.prevent
          :aria-describedby="invalidLine ? 'lsp-hint lsp-error' : 'lsp-hint'" :aria-invalid="invalidLine" />
      </label>
      <label class="grid gap-1">
        <span class="field-label">{{ t("lsp.character") }}</span>
        <input id="lsp-character" v-model="character" type="text" inputmode="numeric" autocomplete="off"
          @paste="pasteCoordinate($event, 'character')" @drop.prevent
          :aria-describedby="invalidCharacter ? 'lsp-hint lsp-error' : 'lsp-hint'" :aria-invalid="invalidCharacter" />
      </label>
    </div>
    <p id="lsp-hint" class="hint mt-2">{{ t("tool.lsp-position.hint") }}</p>
  </div>
  <p v-if="error" id="lsp-error" class="error-panel" role="alert">{{ t("lsp." + error) }}</p>
  <section v-if="result" class="result-panel" data-testid="lsp-result" aria-live="polite" aria-atomic="true">
    <h2>{{ t("lsp.heading", { line: result.line }) }}</h2>
    <p v-if="result.clamped" class="mt-2 font-medium" data-testid="lsp-clamped">{{ t("lsp.clamped") }}</p>
    <dl class="my-3 grid grid-cols-3 gap-2">
      <div v-for="value in encodings" :key="value" class="rounded-md border border-border p-3" :class="{ 'bg-muted': value === encoding }">
        <dt class="text-sm">{{ value }}</dt>
        <dd class="font-mono text-xl" data-testid="lsp-column">{{ result.columns[value] }}</dd>
      </div>
    </dl>
    <dl class="grid gap-2 text-sm sm:grid-cols-3">
      <div><dt class="hint">{{ t("lsp.bytes") }}</dt><dd class="font-mono" data-testid="lsp-bytes">{{ result.bytes }}</dd></div>
      <div><dt class="hint">{{ t("lsp.units") }}</dt><dd class="font-mono" data-testid="lsp-units">{{ result.units }}</dd></div>
      <div><dt class="hint">{{ t("lsp.next") }}</dt><dd class="font-mono" data-testid="lsp-next">{{ result.next ?? t("lsp.end") }}</dd></div>
    </dl>
  </section>
  <EmptyResult v-else-if="!error && !loading && !rejected" />
</template>

<style scoped>
input {
  width: 100%;
  min-width: 0;
  height: 2.25rem;
  border: 1px solid var(--input);
  border-radius: .375rem;
  padding-inline: .75rem;
  font-family: var(--font-mono);
}
input:focus-visible { outline: 2px solid var(--ring); }
</style>
