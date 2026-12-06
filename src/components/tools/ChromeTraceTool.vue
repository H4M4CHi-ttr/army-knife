<script setup vapor lang="ts">
import { computed, ref, shallowRef } from "vue";
import { Button } from "@/components/ui/button";
import ApplyControl from "@/components/ApplyControl.vue";
import { useToolExecution } from "@/composables/useToolExecution";
import { useAppI18n } from "@/i18n/useAppI18n";
import { runChromeTrace } from "@/lib/tools/chrome-trace-client";
import { traceFileError } from "@/lib/tools/chrome-trace-file";
import { CHROME_TRACE_SAMPLE } from "@/lib/tools/chrome-trace-sample";

const { t } = useAppI18n();
const picker = ref<HTMLInputElement>();
const file = shallowRef<File | null>(null);
const fileError = ref("");
const { result, error, control, apply, cancel, setAuto } = useToolExecution({
  source: file,
  canRun: () => file.value !== null,
  execute: (signal) => runChromeTrace(file.value!, signal),
});

const summary = computed(() => {
  if (!result.value) return "";
  const { total, issueCount } = result.value;
  const count = t("chromeTrace.total", { count: total });
  const details = issueCount
    ? t("chromeTrace.incomplete", { count: issueCount })
    : total === 0 ? t("chromeTrace.empty") : "";
  return details ? `${count}. ${details}` : count;
});

function selectFile(event: Event) {
  const input = event.target as HTMLInputElement;
  const selected = input.files?.[0];
  if (!selected) return;
  fileError.value = traceFileError(selected);
  file.value = fileError.value ? null : selected;
}

function clear() {
  if (picker.value) picker.value.value = "";
  fileError.value = "";
  file.value = null;
}

function sample() {
  clear();
  file.value = new File([CHROME_TRACE_SAMPLE], "sample.json");
}
</script>

<template>
  <div class="tool-panel trace-panel">
    <div class="tool-toolbar">
      <div class="control-row">
        <Button variant="outline" size="sm" data-testid="chrome-trace-sample" @click="sample">
          {{ t("actions.sample") }}
        </Button>
        <Button variant="ghost" size="sm" data-testid="chrome-trace-clear" @click="clear">
          {{ t("actions.clear") }}
        </Button>
      </div>
    </div>
    <label for="chrome-trace-input">{{ t("chromeTrace.input") }}</label>
    <input
      id="chrome-trace-input"
      ref="picker"
      class="trace-file"
      type="file"
      accept=".json,.json.gz"
      aria-describedby="chrome-trace-limits"
      :aria-invalid="Boolean(fileError)"
      @change="selectFile"
    />
    <p id="chrome-trace-limits" class="hint">{{ t("chromeTrace.limits") }}</p>
    <div class="run-bar">
      <p class="hint">{{ t("tool.chrome-trace.hint") }}</p>
      <div class="control-row">
        <Button v-if="control.pending" variant="outline" size="sm" @click="cancel">
          {{ t("actions.cancel") }}
        </Button>
        <ApplyControl :state="control" @apply="apply" @cancel="cancel" @auto="setAuto" />
      </div>
    </div>
  </div>

  <p v-if="fileError || error" class="error-panel" role="alert">
    {{ t(`errors.${fileError || error}`) }}
  </p>
  <p class="sr-only" role="status" aria-atomic="true">{{ summary }}</p>
  <section v-if="result" class="result-panel" data-testid="chrome-trace-result" aria-labelledby="chrome-trace-results">
    <h2 id="chrome-trace-results">{{ t("labels.result") }}</h2>
    <div>
      <p class="hint">{{ t("chromeTrace.coverage", { events: result.events, threads: result.threads }) }}</p>
      <p id="chrome-trace-task-count" data-testid="chrome-trace-total">{{ t("chromeTrace.total", { count: result.total }) }}</p>
      <p v-if="result.issueCount" class="notice">
        {{ t("chromeTrace.incomplete", { count: result.issueCount }) }}
      </p>
      <p v-else-if="!result.total">{{ t("chromeTrace.empty") }}</p>
    </div>

    <template v-if="result.tasks.length">
      <p v-if="result.tasks.length < result.total" class="hint">
        {{ t("chromeTrace.taskPreview", { shown: result.tasks.length, total: result.total }) }}
      </p>
      <div
        class="table-scroll trace-task-scroll"
        role="region"
        tabindex="0"
        aria-labelledby="chrome-trace-task-count"
      >
        <table class="data-table trace-task-table">
          <thead>
            <tr>
              <th scope="col">{{ t("chromeTrace.event") }}</th>
              <th scope="col">PID</th>
              <th scope="col">TID</th>
              <th scope="col">{{ t("chromeTrace.start") }}</th>
              <th scope="col">{{ t("chromeTrace.duration") }}</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="task in result.tasks" :key="task.index" data-testid="chrome-trace-task">
              <th scope="row">{{ task.index }}</th>
              <td>{{ task.pid }}</td>
              <td>{{ task.tid }}</td>
              <td>{{ task.ts }}</td>
              <td>{{ task.dur }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </template>

    <template v-if="result.issues.length">
      <h3 id="chrome-trace-issues">{{ t("chromeTrace.issues") }}</h3>
      <p v-if="result.issues.length < result.issueCount" class="hint">
        {{ t("chromeTrace.issuePreview", { shown: result.issues.length, total: result.issueCount }) }}
      </p>
      <div class="table-scroll">
        <table class="data-table trace-table" aria-labelledby="chrome-trace-issues">
          <thead>
            <tr>
              <th scope="col">{{ t("chromeTrace.event") }}</th>
              <th scope="col">{{ t("chromeTrace.reason") }}</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="issue in result.issues" :key="issue.index" data-testid="chrome-trace-issue">
              <th scope="row">{{ issue.index }}</th>
              <td>{{ t(`chromeTrace.${issue.reason}`) }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </template>
  </section>
</template>

<style scoped>
.trace-panel {
  display: grid;
  gap: 0.75rem;
}
.trace-file {
  max-width: 100%;
  min-width: 0;
}
.trace-file::file-selector-button {
  margin-inline-end: 0.75rem;
  padding: 0.45rem 0.65rem;
  border: 1px solid var(--border);
  border-radius: 0.4rem;
  background: var(--muted);
  color: var(--foreground);
}
.trace-file:focus-visible {
  outline: 2px solid var(--ring);
  outline-offset: 2px;
}
.trace-task-scroll:focus-visible {
  outline: 2px solid var(--ring);
  outline-offset: 2px;
}
.trace-task-table tbody :is(th, td) {
  white-space: nowrap;
}
.trace-table :is(th, td) {
  white-space: normal;
  overflow-wrap: anywhere;
}
</style>
