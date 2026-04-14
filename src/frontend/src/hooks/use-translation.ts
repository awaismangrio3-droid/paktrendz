import { en } from "../locales/en";
import type { TranslationKey } from "../locales/en";
import { ur } from "../locales/ur";
import { useLangStore } from "../store";

const translations = { en, ur };

export function useTranslation() {
  const language = useLangStore((s) => s.language);
  const setLanguage = useLangStore((s) => s.setLanguage);

  function t(
    key: TranslationKey,
    vars?: Record<string, string | number>,
  ): string {
    const map = translations[language] ?? translations.en;
    let text = map[key] ?? en[key] ?? key;
    if (vars) {
      for (const [k, v] of Object.entries(vars)) {
        text = text.replace(`{${k}}`, String(v));
      }
    }
    return text;
  }

  return { t, language, setLanguage };
}
