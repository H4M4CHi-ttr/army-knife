<script setup vapor lang="ts">
import { computed, ref } from "vue";
import { Button } from "@/components/ui/button";
import EmptyResult from "@/components/EmptyResult.vue";
import { useAppI18n } from "@/i18n/useAppI18n";
import { exceedsPgBindBytes, inspectPgBind, PG_BIND_SAMPLE, PG_BIND_SAMPLE_COUNT } from "@/lib/tools/pg-bind";

const { t } = useAppI18n();
const sql = ref("");
const count = ref("");
const rejected = ref(false);
const result = computed(() => {
  if (rejected.value) return "size";
  if (!sql.value.trim()) return null;
  return inspectPgBind(sql.value, count.value);
});
const error = computed(() => typeof result.value === "string" ? result.value : null);
const report = computed(() => typeof result.value === "object" ? result.value : null);

function replace(nextSql: string, nextCount: string) {
  rejected.value = false;
  sql.value = nextSql;
  count.value = nextCount;
}

function editSql(event: Event) {
  const field = event.currentTarget as HTMLTextAreaElement;
  if (exceedsPgBindBytes(field.value)) {
    field.value = sql.value;
    rejected.value = true;
    return;
  }
  rejected.value = false;
  sql.value = field.value;
}

function pasteSql(event: ClipboardEvent) {
  const pasted = event.clipboardData?.getData("text/plain");
  if (!pasted) return;
  const { value, selectionStart, selectionEnd } = event.currentTarget as HTMLTextAreaElement;
  // Check raw bytes before the textarea normalizes pasted line endings.
  if (exceedsPgBindBytes(pasted) ||
      exceedsPgBindBytes(value.slice(0, selectionStart) + pasted + value.slice(selectionEnd))) {
    event.preventDefault();
    rejected.value = true;
  }
}
</script>

<template>
  <div class="tool-panel">
    <div class="tool-toolbar">
      <div class="toolbar-label">{{ t("labels.input") }}</div>
      <div class="control-row">
        <Button variant="outline" size="sm" data-testid="pg-bind-sample" @click="replace(PG_BIND_SAMPLE, PG_BIND_SAMPLE_COUNT)">{{ t("actions.sample") }}</Button>
        <Button variant="ghost" size="sm" @click="replace('', '')">{{ t("actions.clear") }}</Button>
      </div>
    </div>
    <div class="code-field">
      <label class="field-label" for="pg-bind-input">{{ t("pgBind.sql") }}</label>
      <textarea
        id="pg-bind-input"
        :value="sql"
        rows="5"
        class="code-editor w-full border-input focus-visible:border-ring focus-visible:ring-ring/50 outline-none focus-visible:ring-3"
        spellcheck="false"
        autocapitalize="off"
        autocomplete="off"
        autocorrect="off"
        :aria-invalid="Boolean(error && error !== 'count')"
        :aria-describedby="'pg-bind-scope pg-bind-limits' + (error && error !== 'count' ? ' pg-bind-error' : '')"
        @input="editSql"
        @paste="pasteSql"
        @dragover.prevent
        @drop.prevent
      />
    </div>
    <div class="grid justify-items-start gap-1">
      <label class="field-label" for="pg-bind-count">{{ t("pgBind.suppliedCount") }}</label>
      <input
        id="pg-bind-count"
        v-model="count"
        class="h-9 w-24 rounded-md border border-input bg-background px-3 font-mono focus-visible:border-ring focus-visible:ring-ring/50 outline-none focus-visible:ring-3"
        type="text"
        inputmode="numeric"
        autocomplete="off"
        :aria-invalid="error === 'count'"
        :aria-describedby="'pg-bind-count-hint' + (error === 'count' ? ' pg-bind-error' : '')"
      />
      <p id="pg-bind-count-hint" class="hint">{{ t("tool.pg-bind.hint") }}</p>
    </div>
    <p id="pg-bind-scope" class="hint">{{ t("pgBind.scope") }}</p>
    <p id="pg-bind-limits" class="hint">{{ t("pgBind.limits") }}</p>
  </div>

  <p v-if="error" id="pg-bind-error" class="error-panel" role="alert">{{ t("pgBind." + error) }}</p>
  <p class="sr-only" role="status" aria-atomic="true">{{ report ? t("pgBind.total", { count: report.order.length }) : "" }}</p>
  <section v-if="report" class="result-panel" data-testid="pg-bind-result">
    <h2>{{ t("pgBind.total", { count: report.order.length }) }}</h2>
    <template v-if="report.order.length">
      <h3>{{ t("pgBind.order") }}</h3>
      <p class="wrap-break-word font-mono" data-testid="pg-bind-order">{{ report.order.map(position => "$" + position).join(", ") }}</p>
    </template>
    <table v-if="report.rows.length" class="w-full text-start">
      <caption class="sr-only">{{ t("pgBind.positions") }}</caption>
      <thead>
        <tr class="text-start">
          <th class="text-start" scope="col">{{ t("pgBind.positionHeading") }}</th>
          <th class="text-start" scope="col">{{ t("pgBind.occurrences") }}</th>
          <th class="text-start" scope="col">{{ t("pgBind.status") }}</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="row in report.rows" :key="row.position" class="border-t border-border" data-testid="pg-bind-row">
          <th class="py-1 text-start font-mono" scope="row">${{ row.position }}</th>
          <td>{{ row.occurrences }}</td>
          <td>{{ t(!row.supplied ? "pgBind.missing" : row.occurrences === 0 ? "pgBind.unused" : "pgBind.supplied") }}</td>
        </tr>
      </tbody>
    </table>
  </section>
  <EmptyResult v-else-if="!error" />
</template>
