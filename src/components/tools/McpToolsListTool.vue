<script setup vapor lang="ts">
import { computed, reactive } from "vue";
import { MCP_TOOLS_LIST_SAMPLES } from "@/lib/tools/mcp-tools-list-sample";
import { Button } from "@/components/ui/button";
import EmptyResult from "@/components/EmptyResult.vue";
import { useAppI18n } from "@/i18n/useAppI18n";
import {
  compareMcpToolsLists,
  exceedsMcpToolsListBytes,
  formatMcpName,
  inspectMcpToolsList,
} from "@/lib/tools/mcp-tools-list";

const { t } = useAppI18n();
type Field = { text: string; rejected: boolean };
const records = reactive<(Field & { id: string; label: string })[]>([
  { id: "a", label: "recordA", text: "", rejected: false },
  { id: "b", label: "recordB", text: "", rejected: false },
]);

const panels = computed(() => records.map(field => ({
  ...field,
  result: field.rejected
    ? { error: "INPUT_TOO_LARGE" } as const
    : field.text.trim() ? inspectMcpToolsList(field.text) : null,
})));
const comparison = computed(() => {
  const a = panels.value[0]?.result;
  const b = panels.value[1]?.result;
  return a && "record" in a && b && "record" in b ? compareMcpToolsLists(a.record, b.record) : null;
});

function replace(sample: boolean) {
  records.forEach((field, index) => {
    field.text = sample ? (MCP_TOOLS_LIST_SAMPLES[index] ?? "") : "";
    field.rejected = false;
  });
}

function edit(event: Event, field: Field) {
  const editor = event.currentTarget as HTMLTextAreaElement;
  if (exceedsMcpToolsListBytes(editor.value)) {
    editor.value = field.text;
    field.rejected = true;
    return;
  }
  field.text = editor.value;
  field.rejected = false;
}

function paste(event: ClipboardEvent, field: Field) {
  const pasted = event.clipboardData?.getData("text/plain");
  if (!pasted) return;
  const { value, selectionStart, selectionEnd } = event.currentTarget as HTMLTextAreaElement;
  // Reject oversized raw input before the textarea normalizes line endings.
  if (exceedsMcpToolsListBytes(pasted) ||
      exceedsMcpToolsListBytes(value.slice(0, selectionStart) + pasted + value.slice(selectionEnd))) {
    event.preventDefault();
    field.rejected = true;
  }
}

function formatArguments(names: string[]): string {
  return names.map(formatMcpName).join(", ");
}
</script>

<template>
  <div class="tool-panel">
    <div class="tool-toolbar">
      <div class="toolbar-label">{{ t("labels.input") }}</div>
      <div class="control-row">
        <Button variant="outline" size="sm" data-testid="mcp-tools-list-sample" @click="replace(true)">{{ t("actions.sample") }}</Button>
        <Button variant="ghost" size="sm" @click="replace(false)">{{ t("actions.clear") }}</Button>
      </div>
    </div>
    <div class="grid min-w-0 gap-4 lg:grid-cols-2">
      <div v-for="(panel, index) in panels" :key="panel.id" class="code-field min-w-0">
        <label class="field-label" :for="'mcp-tools-list-' + panel.id">{{ t("mcpToolsList." + panel.label) }}</label>
        <textarea
          :id="'mcp-tools-list-' + panel.id"
          :value="panel.text"
          rows="8"
          class="code-editor w-full border-input focus-visible:border-ring focus-visible:ring-ring/50 outline-none focus-visible:ring-3"
          spellcheck="false"
          autocapitalize="off"
          autocomplete="off"
          autocorrect="off"
          :aria-invalid="Boolean(panel.result && 'error' in panel.result)"
          :aria-describedby="'mcp-tools-list-limits mcp-tools-list-scope' + (panel.result && 'error' in panel.result ? ' mcp-tools-list-error-' + panel.id : '')"
          @input="edit($event, records[index]!)"
          @paste="paste($event, records[index]!)"
          @dragover.prevent
          @drop.prevent
        />
        <p v-if="panel.result && 'error' in panel.result" :id="'mcp-tools-list-error-' + panel.id" class="error-panel" role="alert">
          {{ t("mcpToolsList." + panel.result.error, { row: "row" in panel.result ? panel.result.row : "" }) }}
        </p>
      </div>
    </div>
    <p class="hint">{{ t("tool.mcp-tools-list.hint") }}</p>
    <p id="mcp-tools-list-scope" class="hint">{{ t("mcpToolsList.scope") }}</p>
    <p id="mcp-tools-list-limits" class="hint">{{ t("mcpToolsList.limits") }}</p>
  </div>

  <section v-if="comparison" class="result-panel" data-testid="mcp-tools-list-comparison">
    <h2>{{ t("mcpToolsList.comparison") }}</h2>
    <p class="hint">{{ t("mcpToolsList.coverage") }}</p>
    <p v-if="!comparison.length">{{ t("mcpToolsList.noTools") }}</p>
    <ul v-else class="grid gap-2">
      <li v-for="row in comparison" :key="row.name" class="grid min-w-0 gap-1 border-t border-border py-2" data-testid="mcp-tools-list-comparison-row">
        <code class="wrap-anywhere" dir="auto">{{ formatMcpName(row.name) }}</code>
        <p v-if="row.status !== 'matched'" class="hint">{{ t("mcpToolsList." + row.status) }}</p>
        <template v-else>
          <p v-if="!row.onlyA.length && !row.onlyB.length" class="hint">{{ t("mcpToolsList.same") }}</p>
          <p v-if="row.onlyA.length" class="text-sm">
            {{ t("mcpToolsList.onlyA") }} <code class="wrap-anywhere" dir="auto">{{ formatArguments(row.onlyA) }}</code>
          </p>
          <p v-if="row.onlyB.length" class="text-sm">
            {{ t("mcpToolsList.onlyB") }} <code class="wrap-anywhere" dir="auto">{{ formatArguments(row.onlyB) }}</code>
          </p>
        </template>
      </li>
    </ul>
  </section>

  <template v-for="panel in panels" :key="panel.id">
    <section v-if="panel.result && 'record' in panel.result" class="result-panel" :data-testid="'mcp-tools-list-record-' + panel.id">
      <h2>{{ t("mcpToolsList." + panel.label) }}</h2>
      <p role="status">{{ t("mcpToolsList.observed", { count: panel.result.record.tools.length }) }}</p>
      <p v-if="panel.result.record.hasNextPage" class="hint" data-testid="mcp-tools-list-pagination">{{ t("mcpToolsList.pagination") }}</p>
      <ul v-if="panel.result.record.tools.length" class="grid gap-2">
        <li v-for="tool in panel.result.record.tools" :key="tool.name" class="grid min-w-0 gap-1 border-t border-border py-2">
          <code class="wrap-anywhere" dir="auto">{{ formatMcpName(tool.name) }}</code>
          <p v-if="tool.required?.length" class="text-sm">
            {{ t("mcpToolsList.declared") }} <code class="wrap-anywhere" dir="auto">{{ formatArguments(tool.required) }}</code>
          </p>
          <p v-else class="hint">{{ t(tool.required ? "mcpToolsList.emptyRequired" : "mcpToolsList.omittedRequired") }}</p>
        </li>
      </ul>
    </section>
  </template>

  <EmptyResult v-if="panels.every(panel => !panel.result)" />
</template>
