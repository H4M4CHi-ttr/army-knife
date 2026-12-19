import type { Locale } from "../lib/locales.ts";
import { coreMessages } from "./core-messages.ts";
import type { LocaleMessages } from "./message-schema.ts";
import { messagesDe } from "./locales/de.ts";
import { messagesEs } from "./locales/es.ts";
import { messagesFr } from "./locales/fr.ts";
import { messagesId } from "./locales/id.ts";
import { messagesPtBR } from "./locales/pt-BR.ts";
import { messagesVi } from "./locales/vi.ts";

export const messages = {
  ...coreMessages,
  es: messagesEs,
  fr: messagesFr,
  de: messagesDe,
  "pt-BR": messagesPtBR,
  id: messagesId,
  vi: messagesVi,
} satisfies Record<Locale, LocaleMessages>;
