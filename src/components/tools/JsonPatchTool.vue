<script setup vapor lang="ts">
import { computed, ref, shallowRef } from "vue";
import ApplyControl from "@/components/ApplyControl.vue";
import CodeInput from "@/components/CodeInput.vue";
import EmptyResult from "@/components/EmptyResult.vue";
import OutputActions from "@/components/OutputActions.vue";
import { Button } from "@/components/ui/button";
import { useToolExecution } from "@/composables/useToolExecution";
import { useAppI18n } from "@/i18n/useAppI18n";
import { runInspectorWorker } from "@/lib/tools/inspector-worker";
import { isInstantJsonPatch, JSON_PATCH_LIMITS, previewJsonPatch, type JsonPatchInput } from "@/lib/tools/json-patch";
import { JSON_PATCH_SAMPLE, JSON_PATCH_TARGET_SAMPLE } from "@/lib/tools/json-patch-sample";

const { t } = useAppI18n();
const fields = ["target", "patch"] as const;
type Field = (typeof fields)[number];
const blank: JsonPatchInput = { target: "", patch: "" };
const sample: JsonPatchInput = { target: JSON_PATCH_TARGET_SAMPLE, patch: JSON_PATCH_SAMPLE };
const source = shallowRef({ input: blank, rejected: { target: false, patch: false } });
const revision = ref(0);
const rejected = computed(() => fields.some(field => source.value.rejected[field]));
const instant = computed(() => isInstantJsonPatch(source.value.input));
const { result, error, control, apply, cancel, setAuto } = useToolExecution({
  source,
  canRun: () => fields.every(field => source.value.input[field] !== "") && !rejected.value,
  mode: () => instant.value ? "instant" : "deferred",
  execute: signal => {
    const input = source.value.input;
    return instant.value
      ? previewJsonPatch(input.target, input.patch)
      : runInspectorWorker({ kind: "json-patch", input }, signal).then(reply => reply.data);
  },
});
const applyState = computed(() => result.value && result.value.status !== "success"
  ? { ...control.value, status: "error" as const }
  : control.value,
);

function edit(field: Field, text: string) {
  source.value = {
    // Raw paste limits are checked before normalizing line endings for the textarea.
    input: { ...source.value.input, [field]: text.replace(/\r\n?/g, "\n") },
    rejected: { ...source.value.rejected, [field]: false },
  };
}

function reject(field: Field) {
  source.value = { ...source.value, rejected: { ...source.value.rejected, [field]: true } };
}

function replace(input: JsonPatchInput) {
  revision.value++;
  source.value = { input, rejected: { target: false, patch: false } };
}

function show(value: string | null): string {
  return value === null ? t("jsonPatch.unspecified") : JSON.stringify(value);
}
</script>

<template>
  <div class="tool-panel">
    <div class="tool-toolbar">
      <div class="toolbar-label">{{ t("labels.input") }}</div>
      <div class="control-row">
        <Button variant="outline" size="sm" data-testid="json-patch-sample" @click="replace(sample)">{{ t("actions.sample") }}</Button>
        <Button variant="ghost" size="sm" data-testid="json-patch-clear" @click="replace(blank)">{{ t("actions.clear") }}</Button>
      </div>
    </div>
    <div class="patch-inputs" @drop.capture.stop.prevent>
      <div v-for="field in fields" :key="field" class="min-w-0">
        <CodeInput
          :key="revision"
          :input-id="'json-patch-' + field"
          :model-value="source.input[field]"
          :label="t('jsonPatch.' + field)"
          :placeholder="sample[field]"
          :rows="9"
          :max-bytes="JSON_PATCH_LIMITS.inputBytes"
          :file="false"
          preserve-carriage-returns
          @update:model-value="edit(field, $event)"
          @rejected="reject(field)"
        />
      </div>
    </div>
    <div class="run-bar">
      <p class="hint">{{ t("tool.json-patch.hint") }}</p>
      <ApplyControl :state="applyState" @apply="apply" @cancel="cancel" @auto="setAuto" />
      <Button v-if="control.pending" variant="outline" size="sm" data-testid="json-patch-cancel" @click="cancel">{{ t("actions.cancel") }}</Button>
    </div>
  </div>
  <p class="notice patch-rules">{{ t("jsonPatch.rules") }}</p>
  <p class="hint">{{ t("jsonPatch.precision") }} {{ t("jsonPatch.limits") }}</p>
  <p class="hint">{{ t("jsonPatch.scope") }}</p>
  <p v-if="rejected" class="notice" role="status">{{ t("jsonPatch.rejected") }}</p>
  <p v-else-if="error" class="error-panel" role="alert">{{ t("errors." + error) }}</p>
  <p v-else-if="result?.status === 'input-error'" class="error-panel" role="alert">
    {{ t("jsonPatch.inputFailure", { field: t("jsonPatch." + result.field) }) }} {{ t("errors." + result.code) }}
  </p>

  <section v-if="result && result.status !== 'input-error'" class="result-panel" data-testid="json-patch-result">
    <h2>{{ t("jsonPatch.trace") }}</h2>
    <p v-if="result.status === 'success'" role="status" class="hint">{{ t("jsonPatch.success", { total: result.total }) }}</p>
    <div v-else class="error-panel" role="alert" data-testid="json-patch-failure">
      <p>{{ t("jsonPatch.failure", { index: result.failure.index }) }} {{ t("errors." + result.failure.code) }}</p>
      <dl class="patch-failure-details">
        <dt>{{ t("jsonPatch.failedOperation") }}</dt><dd><code><bdi>{{ show(result.failure.op) }}</bdi></code></dd>
        <dt>{{ t("jsonPatch.failedPath") }}</dt><dd><code><bdi>{{ show(result.failure.path) }}</bdi></code></dd>
      </dl>
    </div>
    <ol v-if="result.rows.length" class="patch-trace">
      <li v-for="row in result.rows" :key="row.index" data-testid="json-patch-row">
        <code><bdi>{{ show(row.op) }}</bdi> <bdi>{{ show(row.path) }}</bdi></code>
      </li>
    </ol>
    <p v-if="result.rows.length < result.applied" class="notice" data-testid="json-patch-truncated">
      {{ t("jsonPatch.truncated", { shown: result.rows.length, applied: result.applied }) }}
    </p>
    <div v-if="result.status === 'success'">
      <div class="result-header">
        <h3>{{ t("jsonPatch.output") }}</h3>
        <OutputActions :text="result.json" filename="army-knife-patched.json" type="application/json;charset=utf-8" />
      </div>
      <pre class="patch-output" data-testid="json-patch-json" tabindex="0" role="region" :aria-label="t('jsonPatch.output')"><code>{{ result.json }}</code></pre>
    </div>
  </section>
  <EmptyResult v-else />
</template>

<style scoped>
.patch-inputs { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 1rem; }
.patch-rules { margin-top: 1rem; }
.patch-output { white-space: pre-wrap; overflow-wrap: anywhere; max-height: 24rem; overflow: auto; padding: .75rem; }
.patch-trace { list-style: decimal; padding-inline-start: 2rem; margin-block: .75rem; overflow-wrap: anywhere; }
.patch-failure-details { display: grid; grid-template-columns: max-content minmax(0, 1fr); gap: .25rem .75rem; margin-top: .5rem; overflow-wrap: anywhere; }
@media (max-width: 700px) { .patch-inputs { grid-template-columns: minmax(0, 1fr); } }
</style>
