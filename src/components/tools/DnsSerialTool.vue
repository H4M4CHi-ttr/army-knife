<script setup vapor lang="ts">
import { computed, ref } from "vue";
import { Button } from "@/components/ui/button";
import EmptyResult from "@/components/EmptyResult.vue";
import { useAppI18n } from "@/i18n/useAppI18n";
import { compareSerial, parseSerial, serialDigits, serialSample } from "@/lib/tools/dns-serial";

const { t } = useAppI18n();
const fields = ["current", "candidate"] as const;
type Field = typeof fields[number];
const input = ref({ current: "", candidate: "" });
const rejected = ref({ current: false, candidate: false });
const errors = computed(() => fields.filter(field => rejected.value[field] ||
  (input.value[field] !== "" && parseSerial(input.value[field]) === null)));
const result = computed(() => compareSerial(input.value.current, input.value.candidate));

function reset(sample: boolean) {
  input.value = sample ? { ...serialSample } : { current: "", candidate: "" };
  rejected.value = { current: false, candidate: false };
}

function update(field: Field, event: Event) {
  const editor = event.target as HTMLInputElement;
  rejected.value[field] = editor.value.length > serialDigits;
  if (rejected.value[field]) editor.value = "";
  input.value[field] = editor.value;
}

function paste(field: Field, event: ClipboardEvent) {
  const text = event.clipboardData?.getData("text/plain");
  // Native single-line inputs silently concatenate pasted lines.
  if (text && (text.length > serialDigits || /[\r\n]/u.test(text))) {
    event.preventDefault();
    input.value[field] = "";
    rejected.value[field] = true;
  }
}
</script>

<template>
  <div class="tool-panel">
    <div class="tool-toolbar">
      <div class="toolbar-label">{{ t("labels.input") }}</div>
      <div class="control-row">
        <Button variant="outline" size="sm" data-testid="dns-serial-sample" @click="reset(true)">{{ t("actions.sample") }}</Button>
        <Button variant="ghost" size="sm" data-testid="dns-serial-clear" @click="reset(false)">{{ t("actions.clear") }}</Button>
      </div>
    </div>
    <div class="grid gap-3 sm:grid-cols-2">
      <label v-for="field in fields" :key="field" class="grid min-w-0 gap-1">
        <span class="field-label">{{ t("dnsSerial." + field) }}</span>
        <input :id="field === 'current' ? 'dns-serial-input' : 'dns-serial-candidate'" class="native-select w-full min-w-0 font-mono"
          type="text" inputmode="numeric" autocomplete="off" :spellcheck="false" :value="input[field]"
          :placeholder="serialSample[field]" :aria-invalid="errors.includes(field)" aria-describedby="dns-serial-format"
          @input="update(field, $event)" @paste="paste(field, $event)" @drop.prevent />
      </label>
    </div>
    <p class="hint mt-2" id="dns-serial-format">{{ t("dnsSerial.format") }}</p>
  </div>
  <p v-if="errors.length" class="error-panel" role="alert">{{ errors.map(field => t("dnsSerial." + field)).join(" / ") }} — {{ t("dnsSerial.format") }}</p>
  <section v-else-if="result" class="result-panel" data-testid="dns-serial-result" role="status" aria-atomic="true">
    <h2 class="text-lg font-semibold">{{ t("dnsSerial." + result.order) }}</h2>
    <dl class="my-3 grid gap-3 sm:grid-cols-2">
      <div>
        <dt class="hint">{{ t("dnsSerial.distance") }}</dt>
        <dd class="font-mono text-lg" data-testid="dns-serial-distance">{{ result.distance }}</dd>
      </div>
      <div>
        <dt class="hint">{{ t("dnsSerial.ranges") }}</dt>
        <dd v-for="[lo, hi] in result.ranges" :key="lo" class="font-mono">{{ lo === hi ? lo : lo + " – " + hi }}</dd>
      </div>
    </dl>
    <p class="hint">{{ t("tool.dns-serial.hint") }}</p>
  </section>
  <EmptyResult v-else />
</template>
