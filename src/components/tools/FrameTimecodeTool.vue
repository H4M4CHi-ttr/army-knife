<script setup vapor lang="ts">
import { computed, ref } from "vue";
import { Button } from "@/components/ui/button";
import EmptyResult from "@/components/EmptyResult.vue";
import OutputActions from "@/components/OutputActions.vue";
import { useAppI18n } from "@/i18n/useAppI18n";
import { convertFrame, FRAME_SAMPLE, MAX_POSITION_LENGTH, rates, type Rate } from "@/lib/tools/frame-timecode";

const { t } = useAppI18n();
const rate = ref<Rate>("24");
const options = Object.keys(rates);
const position = ref("");
const rejected = ref(false);
const mode = computed(() => rates[rate.value]);
const pattern = computed(() => mode.value.skip ? "HH:MM:SS;FF" : "HH:MM:SS:FF");
const conversion = computed(() => position.value ? convertFrame(position.value, rate.value) : null);
const result = computed(() => conversion.value?.kind === "result" ? conversion.value : null);
const error = computed(() => {
  const kind = rejected.value ? "format" : conversion.value?.kind;
  if (!kind || kind === "result") return "";
  return t("frame." + kind, { pattern: pattern.value, max: mode.value.nominal - 1, first: "0" + mode.value.skip });
});
const fromTimecode = computed(() => position.value.includes(":"));
const output = computed(() => {
  if (!result.value) return "";
  return fromTimecode.value ? String(result.value.frame) : result.value.timecode;
});

function edit(value: string) {
  rejected.value = value.length > MAX_POSITION_LENGTH;
  position.value = rejected.value ? "" : value;
}

function update(event: Event) {
  const input = event.target as HTMLInputElement;
  edit(input.value);
  if (rejected.value) input.value = "";
}

// A single-line field would silently concatenate two pasted frame numbers.
function paste(event: ClipboardEvent) {
  const text = event.clipboardData?.getData("text/plain");
  if (text && (text.length > MAX_POSITION_LENGTH || /[\r\n]/u.test(text))) {
    event.preventDefault();
    position.value = "";
    rejected.value = true;
  }
}

function step(offset: number) {
  if (!result.value) return;
  const next = convertFrame(String(result.value.frame + offset), rate.value);
  if (next.kind === "result") edit(fromTimecode.value ? next.timecode : String(next.frame));
}

function sample() {
  rate.value = FRAME_SAMPLE.rate;
  edit(FRAME_SAMPLE.input);
}
</script>

<template>
  <div class="tool-panel">
    <div class="tool-toolbar">
      <div class="toolbar-label">{{ t("labels.input") }}</div>
      <div class="control-row">
        <Button variant="outline" size="sm" data-testid="frame-sample" @click="sample">{{ t("actions.sample") }}</Button>
        <Button variant="ghost" size="sm" data-testid="frame-clear" @click="edit('')">{{ t("actions.clear") }}</Button>
      </div>
    </div>
    <div class="grid gap-3 sm:grid-cols-2">
      <label class="grid min-w-0 gap-1">
        <span class="field-label">{{ t("frame.rate") }}</span>
        <select id="frame-rate" v-model="rate" class="native-select">
          <option v-for="option in options" :key="option" :value="option">{{ option }}</option>
        </select>
      </label>
      <label class="grid min-w-0 gap-1">
        <span class="field-label">{{ t("frame.position") }}</span>
        <input id="frame-timecode-input" class="native-select font-mono" type="text" autocomplete="off"
          :spellcheck="false" :value="position" :placeholder="pattern" :aria-invalid="!!error"
          :aria-describedby="error ? 'frame-format frame-error' : 'frame-format'"
          @input="update" @paste="paste" @drop.prevent />
      </label>
    </div>
    <p class="hint mt-2" id="frame-format">{{ t("frame.format", { pattern }) }}</p>
    <p v-if="mode.skip" class="hint">{{ t("frame.df", { first: "0" + mode.skip }) }}</p>
  </div>
  <p v-if="error" id="frame-error" class="error-panel" role="alert">{{ error }}</p>
  <section v-if="result" class="result-panel" data-testid="frame-result">
    <div class="result-header">
      <h2>{{ t(fromTimecode ? "frame.index" : "frame.timecode") }}</h2>
      <OutputActions :text="output" copy-only />
    </div>
    <div role="status" aria-atomic="true">
      <p class="font-mono text-2xl font-semibold" data-testid="frame-output">{{ output }}</p>
      <dl class="my-3 grid gap-3 text-sm sm:grid-cols-3">
        <div>
          <dt class="hint">{{ t("frame.ordinal") }}</dt>
          <dd class="font-mono" data-testid="frame-ordinal">{{ result.frame + 1 }}</dd>
        </div>
        <div>
          <dt class="hint">{{ t("frame.elapsed") }}</dt>
          <dd class="font-mono" data-testid="frame-elapsed">{{ result.elapsed }}</dd>
        </div>
        <div>
          <dt class="hint">{{ t("frame.exact") }}</dt>
          <dd class="font-mono">{{ mode.denominator === 1 ? mode.numerator : mode.numerator + "/" + mode.denominator }} fps</dd>
        </div>
      </dl>
    </div>
    <div class="control-row">
      <Button variant="outline" size="sm" data-testid="frame-previous" :disabled="result.frame === 0" @click="step(-1)">{{ t("frame.previous") }}</Button>
      <Button variant="outline" size="sm" data-testid="frame-next" :disabled="result.frame === result.last" @click="step(1)">{{ t("frame.next") }}</Button>
    </div>
    <p class="hint mt-3">{{ t("tool.frame-timecode.hint") }}</p>
  </section>
  <EmptyResult v-else-if="!error" />
</template>
