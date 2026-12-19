import { reactive, watch } from "vue";
import { isToolId, tools, type ToolId } from "./catalog";

import { LOCALES, type Locale } from "./locales.ts";
export { CORE_LOCALES, ADDED_LOCALES, LOCALES, type CoreLocale, type Locale } from "./locales.ts";
export type Theme = "system" | "light" | "dark";
export type SearchMode = "lexical" | "classifier" | "hybrid";
export const STORAGE_KEY = "army-knife:preferences:v1";
export interface Preferences {
  version: 1;
  locale: Locale;
  theme: Theme;
  enabledTools: ToolId[];
  favorites: ToolId[];
  knownTools: ToolId[];
  autoApply: boolean;
  searchMode: SearchMode;
}

// The first release did not record which tools were available. Remember that
// catalog so new complementary tools appear without re-enabling an old choice.
const INITIAL_TOOLS = [
  "csv",
  "logs",
  "sets",
  "cidr",
  "unicode",
  "json-diff",
  "json-format",
  "contrast",
];

export function detectLocale(languages: readonly string[] = []): Locale {
  for (const language of languages) {
    let parsed: Intl.Locale;
    try {
      parsed = new Intl.Locale(language);
    } catch {
      continue;
    }
    const tag = parsed.baseName.toLowerCase();
    const exact = LOCALES.find((locale) => locale.toLowerCase() === tag);
    if (exact) return exact;
    const primary = parsed.language;
    if (primary === "zh") {
      // An explicit script takes precedence over region (for example zh-Hans-HK).
      if (parsed.script === "Hant") return "zh-TW";
      if (parsed.script === "Hans") return "zh-CN";
      return ["TW", "HK", "MO"].includes(parsed.region ?? "") ? "zh-TW" : "zh-CN";
    }
    // Brazilian Portuguese is the current Portuguese translation, including bare pt.
    if (primary === "pt") return "pt-BR";
    const generic = LOCALES.find((locale) => locale === primary);
    if (generic) return generic;
  }
  return "en";
}

export function defaultPreferences(locale: Locale = "en"): Preferences {
  return {
    version: 1,
    locale,
    theme: "system",
    enabledTools: tools.filter((tool) => !tool.devtoys).map((tool) => tool.id),
    favorites: [],
    knownTools: tools.map((tool) => tool.id),
    autoApply: true,
    searchMode: "lexical",
  };
}

export function parsePreferences(raw: string | null, locale: Locale): Preferences {
  const defaults = defaultPreferences(locale);
  if (!raw) return defaults;
  try {
    const value: unknown = JSON.parse(raw);
    if (!value || typeof value !== "object" || Array.isArray(value)) return defaults;
    const record = value as Record<string, unknown>;
    if (record.version !== 1) return defaults;
    const ids = (input: unknown, fallback: ToolId[]): ToolId[] =>
      Array.isArray(input) ? [...new Set(input.filter(isToolId))] : fallback;
    const known = new Set(
      Array.isArray(record.knownTools) ? record.knownTools.filter(isToolId) : INITIAL_TOOLS,
    );
    const enabled = ids(record.enabledTools, defaults.enabledTools);
    const allOff = Array.isArray(record.enabledTools) && record.enabledTools.length === 0;
    const additions = allOff
      ? []
      : tools.filter((tool) => !known.has(tool.id) && !tool.devtoys).map((tool) => tool.id);
    return {
      version: 1,
      locale: LOCALES.includes(record.locale as Locale)
        ? (record.locale as Locale)
        : defaults.locale,
      theme: ["system", "light", "dark"].includes(record.theme as string)
        ? (record.theme as Theme)
        : "system",
      enabledTools: [...new Set([...enabled, ...additions])],
      favorites: ids(record.favorites, []),
      knownTools: defaults.knownTools,
      autoApply: typeof record.autoApply === "boolean" ? record.autoApply : true,
      searchMode: ["lexical", "classifier", "hybrid"].includes(record.searchMode as string)
        ? (record.searchMode as SearchMode)
        : "lexical",
    };
  } catch {
    return defaults;
  }
}

export function createPreferences(
  storage?: Pick<Storage, "getItem" | "setItem">,
  languages: readonly string[] = [],
) {
  const locale = detectLocale(languages);
  let raw: string | null = null;
  const status = reactive({ available: Boolean(storage) });
  try {
    raw = storage?.getItem(STORAGE_KEY) ?? null;
  } catch {
    status.available = false;
  }
  const preferences = reactive(parsePreferences(raw, locale));
  let refreshing = false;
  const stop = watch(
    preferences,
    () => {
      if (refreshing) return;
      // Construct an allowlist rather than serializing arbitrary reactive state.
      const safe: Preferences = {
        version: 1,
        locale: preferences.locale,
        theme: preferences.theme,
        enabledTools: preferences.enabledTools.filter(isToolId),
        favorites: preferences.favorites.filter(isToolId),
        knownTools: tools.map((tool) => tool.id),
        autoApply: preferences.autoApply,
        searchMode: preferences.searchMode,
      };
      try {
        if (storage) {
          storage.setItem(STORAGE_KEY, JSON.stringify(safe));
          status.available = true;
        }
      } catch {
        status.available = false;
      }
    },
    { deep: true, flush: "sync" },
  );
  function refreshFromStorage(): boolean {
    if (!storage) return false;
    let stored: string | null;
    try {
      stored = storage.getItem(STORAGE_KEY);
      status.available = true;
    } catch {
      status.available = false;
      return false;
    }
    // A missing record or inaccessible storage must not discard preferences
    // that were kept in memory while this document was suspended.
    if (!stored) return false;
    const latest = parsePreferences(stored, preferences.locale);
    refreshing = true;
    try {
      Object.assign(preferences, latest);
    } finally {
      refreshing = false;
    }
    return true;
  }
  return {
    preferences,
    status,
    stop,
    refreshFromStorage,
    reset: () => Object.assign(preferences, defaultPreferences(locale)),
  };
}

let storage: Storage | undefined;
try {
  storage = globalThis.localStorage;
} catch {
  /* Storage can be disabled by browser policy. */
}
export const settings = createPreferences(storage, globalThis.navigator?.languages ?? []);
