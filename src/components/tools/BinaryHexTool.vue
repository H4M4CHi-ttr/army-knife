<script setup vapor lang="ts">
import { computed, nextTick, ref, shallowRef } from "vue";
import ApplyControl from "@/components/ApplyControl.vue";
import CodeInput from "@/components/CodeInput.vue";
import OutputActions from "@/components/OutputActions.vue";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToolExecution } from "@/composables/useToolExecution";
import { useAppI18n } from "@/i18n/useAppI18n";
import {
  BINARY_HEX_LIMITS, calculateBinaryPage, decodeBinaryPreview, escapeBinaryControls,
  findBinaryPattern, formatBinaryDump, formatBinaryOffset, parseBinaryHex, parseBinaryOffset,
  prepareBinarySearch, readBinarySlice, sliceBinary, type BinarySearch, type BinarySource,
} from "@/lib/tools/binary-hex";
import { BINARY_HEX_SAMPLE } from "@/lib/tools/binary-hex-sample";
import { ToolError } from "@/lib/tools/errors";
import { runInspectorWorker } from "@/lib/tools/inspector-worker";

interface Source {
  data: BinarySource;
  size: number;
  name?: string;
}
interface PageRequest {
  source: Source;
  offset: number;
}
interface SearchDraft {
  source: Source | null;
  hex: string;
  offset: string;
  length: string;
  rejected: boolean;
}

const { t } = useAppI18n();
const picker = ref<HTMLInputElement>();
const pageHeading = ref<HTMLElement>();
const hexText = ref("");
const editorRevision = ref(0);
const sourceRevision = ref(0);
const sourceError = ref("");
const pageRequest = shallowRef<PageRequest | null>(null);
const source = computed(() => pageRequest.value?.source ?? null);
const pageRange = computed(() => pageRequest.value
  ? calculateBinaryPage(pageRequest.value.source.size, pageRequest.value.offset) : null);
const jump = ref("0");
const jumpError = ref("");
const searchDraft = shallowRef<SearchDraft>({ source: null, hex: "", offset: "0", length: "0", rejected: false });
// Reserve one extra character so a native paste at the cap is always invalid.
const offsetFieldLimit = BINARY_HEX_LIMITS.offsetCharacters + 1;

const { result: page, error: readError, busy: reading } = useToolExecution({
  source: pageRequest,
  canRun: () => pageRequest.value !== null,
  mode: "instant",
  execute: () => {
    const request = pageRequest.value!;
    const range = calculateBinaryPage(request.source.size, request.offset);
    const buffer = readBinarySlice(sliceBinary(request.source.data, range), range.end - range.start);
    const format = (bytes: Uint8Array) => ({
      dump: formatBinaryDump(bytes, range.start),
      preview: decodeBinaryPreview(bytes),
    });
    return buffer instanceof Promise ? buffer.then(format) : format(buffer);
  },
});

const searchValidation = computed<{ input?: BinarySearch; error?: string }>(() => {
  const draft = searchDraft.value;
  if (!draft.source || !draft.source.size) return {};
  if (draft.rejected) return {};
  if (!draft.hex) return {};
  try {
    return { input: prepareBinarySearch(draft.source.size, draft.hex, draft.offset, draft.length) };
  } catch (error) {
    return { error: failureCode(error) };
  }
});
const { result: matches, error: searchError, control, apply, cancel, setAuto } = useToolExecution({
  source: searchDraft,
  canRun: () => Boolean(searchValidation.value.input),
  mode: () => {
    const range = searchValidation.value.input?.range;
    return range && range.end - range.start <= BINARY_HEX_LIMITS.instantSearchBytes ? "instant" : "deferred";
  },
  execute: signal => {
    const { pattern, range } = searchValidation.value.input!;
    const length = range.end - range.start;
    const window = sliceBinary(searchDraft.value.source!.data, range);
    if (length > BINARY_HEX_LIMITS.instantSearchBytes) {
      return runInspectorWorker({ kind: "binary-hex", input: { window, pattern, start: range.start, length } }, signal)
        .then(reply => reply.data);
    }
    const buffer = readBinarySlice(window, length);
    return buffer instanceof Promise
      ? buffer.then(bytes => findBinaryPattern(bytes, pattern, range.start))
      : findBinaryPattern(buffer, pattern, range.start);
  },
});

function failureCode(error: unknown): string {
  return error instanceof ToolError ? error.code : "INTERNAL_ERROR";
}

function replaceSource(next: Source | null) {
  sourceRevision.value++;
  jump.value = "0";
  jumpError.value = "";
  searchDraft.value = {
    source: next, hex: "", offset: "0",
    length: String(Math.min(BINARY_HEX_LIMITS.pageBytes, next?.size ?? 0)),
    rejected: false,
  };
  pageRequest.value = next ? { source: next, offset: 0 } : null;
}

function editHex(text: string) {
  hexText.value = text;
  sourceError.value = "";
  try {
    const data = parseBinaryHex(text);
    replaceSource(text ? { data, size: data.byteLength } : null);
  } catch (error) {
    sourceError.value = failureCode(error);
    replaceSource(null);
  }
}

function rejectHex() {
  sourceError.value = "";
  replaceSource(null);
}

function replaceHex(text: string) {
  editorRevision.value++;
  editHex(text);
}

function selectFile(event: Event) {
  const field = event.target as HTMLInputElement;
  const file = field.files?.[0];
  field.value = "";
  if (!file) return;
  editorRevision.value++;
  hexText.value = "";
  sourceError.value = "";
  if (file.size > BINARY_HEX_LIMITS.fileBytes) {
    sourceError.value = "BINARY_HEX_FILE_LIMIT";
    replaceSource(null);
    return;
  }
  replaceSource({ data: file, size: file.size, name: escapeBinaryControls(file.name) });
}

function showPage(offset: number) {
  if (!source.value) return;
  jumpError.value = "";
  jump.value = String(offset);
  if (pageRequest.value?.offset !== offset || readError.value) pageRequest.value = { source: source.value, offset };
}

function jumpToInput() {
  if (!source.value) return;
  try {
    const offset = parseBinaryOffset(jump.value);
    calculateBinaryPage(source.value.size, offset);
    showPage(offset);
  } catch (error) {
    jumpError.value = failureCode(error);
  }
}

function jumpToMatch(offset: number) {
  showPage(offset);
  void nextTick(() => pageHeading.value?.focus());
}

function updateJump(value: string | number) {
  jump.value = String(value).slice(0, offsetFieldLimit);
  jumpError.value = "";
}

function editSearch(field: "hex" | "offset" | "length", value: string | number) {
  searchDraft.value = {
    ...searchDraft.value,
    [field]: field === "hex" ? String(value) : String(value).slice(0, offsetFieldLimit),
    rejected: field === "hex" ? false : searchDraft.value.rejected,
  };
}
</script>

<template>
  <div class="tool-panel binary-panel" @drop.capture.stop.prevent>
    <div class="tool-toolbar">
      <div class="toolbar-label">{{ t("labels.input") }}</div>
      <div class="control-row">
        <Button variant="outline" size="sm" data-testid="binary-hex-sample" @click="replaceHex(BINARY_HEX_SAMPLE)">{{ t("actions.sample") }}</Button>
        <Button variant="ghost" size="sm" @click="replaceHex('')">{{ t("actions.clear") }}</Button>
      </div>
    </div>
    <p class="hint">{{ t("tool.binary-hex.hint") }}</p>
    <div class="binary-file">
      <Button variant="outline" size="sm" @click="picker?.click()">{{ t("binaryHex.openFile") }}</Button>
      <input id="binary-hex-file" ref="picker" type="file" hidden :aria-label="t('binaryHex.openFile')" @change="selectFile" />
      <span v-if="source?.name !== undefined" class="hint binary-filename" data-testid="binary-hex-filename">
        <bdi>{{ source.name }}</bdi> · {{ source.size }} B
      </span>
    </div>
    <CodeInput
      :key="editorRevision"
      input-id="binary-hex-input"
      :model-value="hexText"
      :label="t('binaryHex.hex')"
      :input-hint="t('binaryHex.sourceLimit')"
      :rows="3"
      :max-bytes="BINARY_HEX_LIMITS.hexCharacters"
      :file="false"
      @update:model-value="editHex"
      @rejected="rejectHex"
    />
  </div>

  <p v-if="sourceError" class="error-panel" role="alert">{{ t("errors." + sourceError) }}</p>

  <section v-if="source && pageRange" class="result-panel binary-panel" aria-labelledby="binary-page-title">
    <div class="result-header">
      <h2 id="binary-page-title" ref="pageHeading" tabindex="-1">{{ t("binaryHex.page") }}</h2>
      <OutputActions v-if="page?.dump" :text="page.dump" copy-only />
    </div>
    <form class="binary-navigation" @submit.prevent="jumpToInput">
      <label class="field-label" for="binary-hex-jump">{{ t("binaryHex.jump") }}</label>
      <div class="control-row">
        <Input
          id="binary-hex-jump" class="binary-offset" :model-value="jump" :maxlength="offsetFieldLimit"
          autocomplete="off" spellcheck="false" autocapitalize="off"
          :aria-invalid="Boolean(jumpError)" aria-describedby="binary-offset-hint"
          @update:model-value="updateJump"
        />
        <Button type="submit" size="sm">{{ t("binaryHex.go") }}</Button>
      </div>
      <p id="binary-offset-hint" class="hint">{{ t("binaryHex.offsetHint") }}</p>
    </form>
    <p v-if="jumpError" class="error-panel" role="alert">{{ t("errors." + jumpError) }}</p>
    <div class="binary-page-bar">
      <p class="hint" role="status" data-testid="binary-hex-span">{{ t("binaryHex.span", { ...pageRange, size: source.size }) }}</p>
      <div class="control-row">
        <Button variant="outline" size="sm" :disabled="pageRange.start === 0" @click="showPage(Math.max(0, pageRange.start - BINARY_HEX_LIMITS.pageBytes))">{{ t("binaryHex.previous") }}</Button>
        <Button variant="outline" size="sm" :disabled="pageRange.end === source.size" @click="showPage(pageRange.end)">{{ t("binaryHex.next") }}</Button>
      </div>
    </div>
    <p v-if="readError" class="error-panel" role="alert">{{ t("errors." + readError) }}</p>
    <p v-else-if="reading" class="hint" role="status">{{ t("binaryHex.reading") }}</p>
    <template v-else-if="page">
      <template v-if="page.dump">
        <h3 id="binary-dump-label" class="field-label">{{ t("binaryHex.dump") }}</h3>
        <pre class="code-output binary-dump" tabindex="0" role="region" aria-labelledby="binary-dump-label" data-testid="binary-hex-dump">{{ page.dump }}</pre>
        <h3 class="field-label">{{ t("binaryHex.utf8") }}</h3>
        <pre class="code-output binary-utf8" data-testid="binary-hex-utf8"><bdi>{{ page.preview }}</bdi></pre>
        <p class="hint">{{ t("binaryHex.utf8Hint") }}</p>
      </template>
      <p v-else class="notice" role="status" data-testid="binary-hex-empty">{{ t(source.size ? "binaryHex.eof" : "binaryHex.empty") }}</p>
    </template>
  </section>

  <section v-if="source && source.size" class="result-panel binary-panel" aria-labelledby="binary-search-title" @drop.capture.stop.prevent>
    <div class="result-header">
      <h2 id="binary-search-title">{{ t("binaryHex.search") }}</h2>
    </div>
    <p class="hint" id="binary-search-hint">{{ t("binaryHex.searchHint") }}</p>
    <CodeInput
      :key="sourceRevision"
      input-id="binary-hex-pattern"
      :model-value="searchDraft.hex"
      :label="t('binaryHex.pattern')"
      :input-hint="t('binaryHex.patternHint')"
      :rows="2"
      :max-bytes="BINARY_HEX_LIMITS.patternCharacters"
      :file="false"
      @update:model-value="editSearch('hex', $event)"
      @rejected="searchDraft = { ...searchDraft, rejected: true }"
    />
    <div class="binary-search-range">
      <div>
        <label class="field-label" for="binary-hex-search-offset">{{ t("binaryHex.searchStart") }}</label>
        <Input id="binary-hex-search-offset" :model-value="searchDraft.offset" :maxlength="offsetFieldLimit" autocomplete="off" spellcheck="false"
          aria-describedby="binary-search-hint" @update:model-value="editSearch('offset', $event)" />
      </div>
      <div>
        <label class="field-label" for="binary-hex-search-length">{{ t("binaryHex.searchLength") }}</label>
        <Input id="binary-hex-search-length" :model-value="searchDraft.length" :maxlength="offsetFieldLimit" autocomplete="off" spellcheck="false"
          aria-describedby="binary-search-hint" @update:model-value="editSearch('length', $event)" />
      </div>
    </div>
    <div class="binary-apply">
      <ApplyControl :state="control" @apply="apply" @cancel="cancel" @auto="setAuto" />
      <Button v-if="control.pending" variant="outline" size="sm" data-testid="binary-hex-cancel" @click="cancel">{{ t("actions.cancel") }}</Button>
    </div>
    <p v-if="control.mode === 'instant' && control.busy" class="hint" role="status">{{ t("binaryHex.reading") }}</p>
    <p v-if="searchValidation.error || searchError" class="error-panel" role="alert">{{ t("errors." + (searchValidation.error || searchError)) }}</p>
    <div v-if="matches" data-testid="binary-hex-matches">
      <p class="hint" role="status">{{ t("binaryHex.matches", { total: matches.total, shown: matches.offsets.length }) }}</p>
      <ul v-if="matches.offsets.length" class="binary-matches">
        <li v-for="offset in matches.offsets" :key="offset">
          <Button variant="outline" size="sm" class="font-mono" data-testid="binary-hex-match"
            :aria-label="t('binaryHex.matchJump', { offset: formatBinaryOffset(offset) })" @click="jumpToMatch(offset)">
            {{ formatBinaryOffset(offset) }}
          </Button>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.binary-panel { display: grid; gap: .75rem; min-width: 0; }
.binary-panel .result-header, .binary-panel .error-panel, .binary-panel .notice { margin-block: 0; }
.binary-panel :deep(.code-editor) { min-height: 0; }
.binary-file, .binary-page-bar, .binary-apply { display: flex; flex-wrap: wrap; align-items: center; gap: .5rem .75rem; }
.binary-filename { min-width: 0; overflow-wrap: anywhere; }
.binary-page-bar { justify-content: space-between; }
.binary-apply { justify-content: flex-end; }
.binary-navigation, .binary-search-range > div { display: grid; gap: .3rem; }
.binary-offset { width: min(14rem, 100%); }
.binary-dump { max-height: 21rem; white-space: pre; overflow-wrap: normal; }
.binary-utf8 { margin: 0; unicode-bidi: isolate; }
.binary-search-range { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: .75rem; }
.binary-matches { display: flex; flex-wrap: wrap; gap: .4rem; margin-top: .6rem; }
@media (max-width: 460px) {
  .binary-search-range { grid-template-columns: minmax(0, 1fr); }
}
</style>
