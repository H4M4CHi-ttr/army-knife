import type { ToolId } from "./catalog.ts";
import { languageNames, type Locale } from "./locales.ts";
import type { GuideLabels, ToolGuide } from "./guide-schema.ts";
import { coreGuideLabels, coreToolGuides } from "./core-tool-guides.ts";
import { guideLabelsDe, toolGuidesDe } from "./guides/de.ts";
import { guideLabelsEs, toolGuidesEs } from "./guides/es.ts";
import { guideLabelsFr, toolGuidesFr } from "./guides/fr.ts";
import { guideLabelsId, toolGuidesId } from "./guides/id.ts";
import { guideLabelsPtBR, toolGuidesPtBR } from "./guides/pt-BR.ts";
import { guideLabelsVi, toolGuidesVi } from "./guides/vi.ts";

export { languageNames };
export type { GuideLabels, ToolGuide };

export const guideLabels = {
  ...coreGuideLabels,
  es: guideLabelsEs,
  fr: guideLabelsFr,
  de: guideLabelsDe,
  "pt-BR": guideLabelsPtBR,
  id: guideLabelsId,
  vi: guideLabelsVi,
} satisfies Record<Locale, GuideLabels>;

const addedGuides = {
  es: toolGuidesEs,
  fr: toolGuidesFr,
  de: toolGuidesDe,
  "pt-BR": toolGuidesPtBR,
  id: toolGuidesId,
  vi: toolGuidesVi,
} as const;

// The catalog owns tool identity; both tool and locale coverage are checked by TypeScript.
// Examples are synthetic and shared across translations, never taken from user input.
export const toolGuides = Object.fromEntries(
  (Object.keys(coreToolGuides) as ToolId[]).map((id) => [
    id,
    {
      ...coreToolGuides[id],
      es: addedGuides.es[id],
      fr: addedGuides.fr[id],
      de: addedGuides.de[id],
      "pt-BR": addedGuides["pt-BR"][id],
      id: addedGuides.id[id],
      vi: addedGuides.vi[id],
    },
  ]),
) as unknown as Record<ToolId, Record<Locale, ToolGuide>>;
