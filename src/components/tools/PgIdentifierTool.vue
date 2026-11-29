<script setup vapor lang="ts">
import { computed, ref } from "vue";
import { Button } from "@/components/ui/button";
import EmptyResult from "@/components/EmptyResult.vue";
import { useAppI18n } from "@/i18n/useAppI18n";
import {
  analyzePgIdentifiers,
  exceedsPgIdentifierInputBytes,
  formatPgIdentifier,
  PG_IDENTIFIER_LIMITS,
  type PgIdentifierMode,
} from "@/lib/tools/pg-identifier";
import { PG_IDENTIFIER_SAMPLE } from "@/lib/tools/pg-identifier-sample";

const { t } = useAppI18n();
const input = ref("");
const mode = ref<PgIdentifierMode>("preserve");
const rejectedEdit = ref<"inputBytes" | "bareCr" | null>(null);
const report = computed(() => rejectedEdit.value ? null : analyzePgIdentifiers(input.value, mode.value));
const error = computed(() => rejectedEdit.value ?? report.value?.limit);
const summary = computed(() => {
  if (!report.value?.rows.length) return null;
  const { rows, groups } = report.value;
  const checked = rows.filter(row => row.error === null);
  return {
    valid: checked.length,
    invalid: rows.length - checked.length,
    truncated: checked.filter(row => row.truncated).length,
    groups: groups.length,
  };
});

function setInput(value: string) {
  rejectedEdit.value = null;
  input.value = value;
}

function onInput(event: Event) {
  const field = event.currentTarget as HTMLTextAreaElement;
  if (field.value.length > PG_IDENTIFIER_LIMITS.inputBytes) {
    field.value = input.value;
    rejectedEdit.value = "inputBytes";
    return;
  }
  setInput(field.value);
}

function onPaste(event: ClipboardEvent) {
  const pasted = event.clipboardData?.getData("text/plain");
  if (!pasted) return;
  const field = event.currentTarget as HTMLTextAreaElement;
  const start = field.selectionStart;
  const end = field.selectionEnd;
  const combinedLength = field.value.length - (end - start) + pasted.length;
  // The textarea would normalize raw line endings before the input event.
  if (combinedLength > PG_IDENTIFIER_LIMITS.inputBytes ||
      exceedsPgIdentifierInputBytes(field.value.slice(0, start) + pasted + field.value.slice(end))) {
    event.preventDefault();
    rejectedEdit.value = "inputBytes";
  } else if (/\r(?!\n)/.test(pasted)) {
    event.preventDefault();
    rejectedEdit.value = "bareCr";
  } else if (pasted.includes("\r")) {
    event.preventDefault();
    field.setRangeText(pasted.replaceAll("\r\n", "\n"), start, end, "end");
    setInput(field.value);
  }
}

function replace(value: string) {
  setInput(value);
  mode.value = "preserve";
}
</script>

<template>
  <div class="tool-panel">
    <div class="tool-toolbar">
      <div class="toolbar-label">{{ t("labels.input") }}</div>
      <div class="control-row">
        <Button variant="outline" size="sm" data-testid="pg-identifier-sample" @click="replace(PG_IDENTIFIER_SAMPLE)">{{ t("actions.sample") }}</Button>
        <Button variant="ghost" size="sm" data-testid="pg-identifier-clear" @click="replace('')">{{ t("actions.clear") }}</Button>
      </div>
    </div>
    <div class="code-field">
      <div class="input-heading">
        <label class="field-label" for="pg-identifier-input">{{ t("pgIdentifier.names") }}</label>
      </div>
      <textarea
        id="pg-identifier-input"
        :value="input"
        rows="6"
        class="code-editor identifier-editor w-full border-input focus-visible:border-ring focus-visible:ring-ring/50 outline-none focus-visible:ring-3"
        spellcheck="false"
        autocapitalize="off"
        autocomplete="off"
        autocorrect="off"
        :aria-invalid="Boolean(error)"
        :aria-describedby="'pg-identifier-limits' + (error ? ' pg-identifier-error' : '')"
        @input="onInput"
        @paste="onPaste"
        @dragover.prevent
        @drop.prevent
      />
      <p id="pg-identifier-limits" class="input-footnote">{{ t("pgIdentifier.limits") }}</p>
    </div>
    <div class="identifier-option">
      <label class="field-label" for="pg-identifier-mode">{{ t("pgIdentifier.mode") }}</label>
      <select id="pg-identifier-mode" v-model="mode" aria-describedby="pg-identifier-mode-help">
        <option value="preserve">{{ t("pgIdentifier.preserve") }}</option>
        <option value="fold-ascii">{{ t("pgIdentifier.fold") }}</option>
      </select>
      <p id="pg-identifier-mode-help" class="hint">{{ t(mode === "preserve" ? "pgIdentifier.preserveHelp" : "pgIdentifier.foldHelp") }}</p>
    </div>
    <p class="hint">{{ t("pgIdentifier.scope") }}</p>
  </div>
  <p v-if="error" id="pg-identifier-error" class="error-panel" role="alert">{{ t("pgIdentifier." + error) }}</p>
  <p class="sr-only" role="status" aria-atomic="true">
    {{ summary ? t("pgIdentifier.summary", summary) : "" }}
    {{ summary?.invalid ? t("pgIdentifier.incomplete", { count: summary.invalid }) : "" }}
  </p>
  <section v-if="report && summary" class="result-panel identifier-result" data-testid="pg-identifier-result">
    <div class="result-header">
      <h2>{{ t("pgIdentifier.summary", summary) }}</h2>
    </div>
    <p v-if="summary.invalid" class="notice" data-testid="pg-identifier-incomplete">{{ t("pgIdentifier.incomplete", { count: summary.invalid }) }}</p>
    <section v-if="report.groups.length" class="identifier-groups">
      <h3>{{ t("pgIdentifier.groups") }}</h3>
      <ul>
        <li v-for="group in report.groups" :key="group.preview" data-testid="pg-identifier-group">
          <code><bdi>{{ formatPgIdentifier(group.preview) }}</bdi></code>
          <span>{{ t("pgIdentifier.groupLines", { lines: group.lines.join(", ") }) }}</span>
        </li>
      </ul>
    </section>
    <p id="pg-identifier-display" class="hint">{{ t("pgIdentifier.display") }}</p>
    <table aria-describedby="pg-identifier-display">
      <thead>
        <tr>
          <th scope="col">{{ t("pgIdentifier.line") }}</th>
          <th scope="col">{{ t("pgIdentifier.original") }}</th>
          <th scope="col">{{ t("pgIdentifier.bytes") }}</th>
          <th scope="col">{{ t("pgIdentifier.preview") }}</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="row in report.rows" :key="row.line" :data-line="row.line" data-testid="pg-identifier-row">
          <th scope="row">{{ row.line }}</th>
          <template v-if="row.error === null">
            <td><code><bdi>{{ formatPgIdentifier(row.original) }}</bdi></code></td>
            <td>{{ row.bytes }}</td>
            <td>
              <code data-testid="pg-identifier-preview"><bdi>{{ formatPgIdentifier(row.preview) }}</bdi></code>
              <small v-if="row.truncated">
                {{ t("pgIdentifier.truncated") }} · {{ t("pgIdentifier.previewBytes", { count: row.previewBytes }) }}
              </small>
            </td>
          </template>
          <td v-else colspan="3" data-testid="pg-identifier-row-error">{{ t("pgIdentifier." + row.error) }}</td>
        </tr>
      </tbody>
    </table>
  </section>
  <EmptyResult v-else />
</template>

<style scoped>
.identifier-editor { min-height: 8rem; }
.identifier-option { display: grid; justify-items: start; gap: .4rem; margin: 1rem 0; }
.identifier-option select {
  width: fit-content;
  max-width: 100%;
  padding: .4rem;
  border: 1px solid var(--border);
  border-radius: .4rem;
  background: var(--background);
  color: var(--foreground);
}
.identifier-option select:focus-visible { outline: 2px solid var(--ring); outline-offset: 2px; }
.identifier-groups { margin: 1rem 0; padding: .8rem 1rem; border: 1px solid var(--border); border-radius: .5rem; }
.identifier-groups h3 { font-weight: 600; }
.identifier-groups li { display: flex; flex-wrap: wrap; gap: .2rem 1rem; margin-top: .4rem; }
.identifier-groups span, .identifier-result small { color: var(--muted-foreground); }
.identifier-result code { white-space: pre-wrap; overflow-wrap: anywhere; }
.identifier-result table { table-layout: fixed; width: 100%; margin-top: .55rem; font-size: .85rem; }
.identifier-result th, .identifier-result td {
  border-bottom: 1px solid var(--border);
  padding: .55rem .35rem;
  text-align: start;
  vertical-align: top;
  overflow-wrap: anywhere;
}
.identifier-result thead th:first-child { width: 10%; }
.identifier-result thead th:nth-child(3) { width: 18%; }
.identifier-result small { display: block; }
</style>
