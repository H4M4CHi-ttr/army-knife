<script setup vapor lang="ts">
import { computed, ref } from "vue";
import EmptyResult from "@/components/EmptyResult.vue";
import { Button } from "@/components/ui/button";
import { useAppI18n } from "@/i18n/useAppI18n";
import { GIT_STATUS_COUNTS, GIT_STATUS_SAMPLE, exceedsGitStatusBytes, inspectGitStatus } from "@/lib/tools/git-status";

const { t } = useAppI18n();
const input = ref("");
const rejected = ref<"" | "bytes" | "nul" | "newline">("");
const inspection = computed(() => input.value && !rejected.value ? inspectGitStatus(input.value) : null);
const report = computed(() => inspection.value && "rows" in inspection.value ? inspection.value : null);
const error = computed(() => {
  if (rejected.value) return t("gitStatus.error." + rejected.value);
  const result = inspection.value;
  if (!result || !("error" in result)) return "";
  return result.error === "line"
    ? t("gitStatus.error.line", { line: result.line })
    : t("gitStatus.error." + result.error);
});
const announcement = computed(() => {
  const result = report.value;
  if (!result) return "";
  return [
    t("gitStatus.summary", { count: result.rows.length }),
    ...GIT_STATUS_COUNTS.map(key => t("gitStatus." + key) + " " + result.counts[key]),
  ].join(". ");
});

function isAcceptable(candidate: string): boolean {
  rejected.value = exceedsGitStatusBytes(candidate) ? "bytes"
    : candidate.includes("\0") ? "nul"
    : /\r(?!\n)/u.test(candidate) ? "newline" : "";
  return !rejected.value;
}

function onInput(event: Event) {
  const editor = event.currentTarget as HTMLTextAreaElement;
  if (isAcceptable(editor.value)) input.value = editor.value;
  else editor.value = input.value;
}

function onPaste(event: ClipboardEvent) {
  const pasted = event.clipboardData?.getData("text/plain");
  if (!pasted) return;
  const editor = event.currentTarget as HTMLTextAreaElement;
  const { value, selectionStart, selectionEnd } = editor;
  // Count raw bytes before reading the textarea's normalized LF value.
  if (!isAcceptable(pasted) || !isAcceptable(value.slice(0, selectionStart) + pasted + value.slice(selectionEnd))) {
    event.preventDefault();
  } else if (pasted.includes("\r")) {
    event.preventDefault();
    editor.setRangeText(pasted.replaceAll("\r\n", "\n"), selectionStart, selectionEnd, "end");
    input.value = editor.value;
  }
}

function replace(value: string) {
  rejected.value = "";
  input.value = value;
}
</script>

<template>
  <div class="tool-panel">
    <div class="tool-toolbar">
      <div class="toolbar-label">{{ t("labels.input") }}</div>
      <div class="control-row">
        <Button variant="outline" size="sm" data-testid="git-status-sample" @click="replace(GIT_STATUS_SAMPLE)">{{ t("actions.sample") }}</Button>
        <Button variant="ghost" size="sm" data-testid="git-status-clear" @click="replace('')">{{ t("actions.clear") }}</Button>
      </div>
    </div>
    <div class="code-field">
      <div class="input-heading">
        <label class="field-label" for="git-status-input">{{ t("gitStatus.input") }}</label>
      </div>
      <textarea
        id="git-status-input"
        :value="input"
        rows="7"
        class="code-editor w-full border-input focus-visible:border-ring focus-visible:ring-ring/50 outline-none focus-visible:ring-3"
        spellcheck="false"
        autocapitalize="off"
        autocomplete="off"
        autocorrect="off"
        :aria-invalid="Boolean(error)"
        :aria-describedby="'git-status-input-hint' + (error ? ' git-status-error' : '')"
        @input="onInput"
        @paste="onPaste"
        @dragover.prevent
        @drop.prevent
      />
      <p id="git-status-input-hint" class="input-footnote">{{ t("gitStatus.limits") }}</p>
      <p v-if="error" id="git-status-error" class="error-panel" role="alert">{{ error }}</p>
    </div>
    <p class="hint">{{ t("gitStatus.format") }}</p>
  </div>
  <p class="sr-only" role="status" aria-atomic="true">{{ announcement }}</p>
  <section v-if="report" class="result-panel" data-testid="git-status-result">
    <div class="result-header">
      <h2>{{ t("gitStatus.summary", { count: report.rows.length }) }}</h2>
    </div>
    <dl class="status-totals">
      <div v-for="key in GIT_STATUS_COUNTS" :key="key">
        <dt>{{ t("gitStatus." + key) }}</dt>
        <dd :data-testid="'git-status-count-' + key">{{ report.counts[key] }}</dd>
      </div>
    </dl>
    <p class="hint">{{ t("gitStatus.counting") }}</p>
    <p class="hint">{{ t("gitStatus.paths") }}</p>
    <table class="data-table" :aria-label="t('gitStatus.summary', { count: report.rows.length })">
      <thead>
        <tr>
          <th scope="col">{{ t("gitStatus.line") }}</th>
          <th scope="col">{{ t("gitStatus.status") }}</th>
          <th scope="col">{{ t("gitStatus.path") }}</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="row in report.rows" :key="row.line" data-testid="git-status-row">
          <td>{{ row.line }}</td>
          <td>
            <code class="status-code" dir="ltr">{{ row.xy }}</code>
            <template v-if="row.kind === 'tracked'">
              <div>{{ t("gitStatus.index") }} · {{ t("gitStatus.change." + row.index) }}</div>
              <div>{{ t("gitStatus.worktree") }} · {{ t("gitStatus.change." + row.worktree) }}</div>
            </template>
            <template v-else-if="row.kind === 'conflicted'">
              <div>{{ t("gitStatus.conflicted") }} · {{ t("gitStatus.conflict." + row.xy) }}</div>
            </template>
            <div v-else>{{ t("gitStatus." + row.kind) }}</div>
          </td>
          <td>
            <template v-if="row.originalPath !== undefined">
              <span class="sr-only">{{ t("gitStatus.original") }}</span>
              <code dir="ltr" data-testid="git-status-original">{{ row.originalPath }}</code>
              <span aria-hidden="true"> → </span>
              <span class="sr-only">{{ t("gitStatus.destination") }}</span>
            </template>
            <code dir="ltr" data-testid="git-status-path">{{ row.path }}</code>
          </td>
        </tr>
      </tbody>
    </table>
  </section>
  <EmptyResult v-else />
</template>

<style scoped>
.status-totals { display: flex; flex-wrap: wrap; gap: .75rem 1.5rem; margin-block: 1rem; }
.status-totals dt { font-size: .8rem; color: var(--muted-foreground); }
.status-totals dd { margin: .25rem 0 0; font-family: var(--font-mono); font-size: 1.2rem; }
table { width: 100%; table-layout: fixed; margin-top: .75rem; }
th:first-child { width: 3.5rem; }
th:nth-child(2) { width: 44%; }
th, td { vertical-align: top; overflow-wrap: anywhere; }
code { white-space: pre-wrap; overflow-wrap: anywhere; unicode-bidi: isolate; }
.status-code { display: inline-block; background: var(--muted); border-radius: .25rem; padding-inline: .25rem; }
</style>
