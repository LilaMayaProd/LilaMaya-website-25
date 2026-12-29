import i18n from "i18next";
import { initReactI18next } from "react-i18next";

import en from "./locales/en/translation.json";
import fr from "./locales/fr/translation.json";
import de from "./locales/de/translation.json";

export const SUPPORTED_LANGUAGES = ["en", "fr", "de"] as const;
export type SupportedLanguage = (typeof SUPPORTED_LANGUAGES)[number];

const STORAGE_KEY = "lilamaya_lang";

function isSupportedLanguage(lang: string | null | undefined): lang is SupportedLanguage {
  return Boolean(lang && (SUPPORTED_LANGUAGES as readonly string[]).includes(lang));
}

function detectInitialLanguage(): SupportedLanguage {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (isSupportedLanguage(saved)) {
      return saved;
    }
  } catch {
    // localStorage unavailable (private browsing / restricted context)
  }

  if (typeof navigator !== "undefined") {
    const candidates =
      navigator.languages && navigator.languages.length > 0
        ? navigator.languages
        : [navigator.language];

    for (const locale of candidates) {
      const base = locale?.toLowerCase().split("-")[0];
      if (isSupportedLanguage(base)) {
        return base;
      }
    }
  }

  return "en";
}

function syncDocumentLanguage(lang: string) {
  if (typeof document !== "undefined") {
    document.documentElement.lang = lang;
    document.documentElement.dir = "ltr";
  }
}

const initialLanguage = detectInitialLanguage();

i18n.use(initReactI18next).init({
  debug: false,
  lng: initialLanguage,
  fallbackLng: "en",
  supportedLngs: [...SUPPORTED_LANGUAGES],
  interpolation: {
    escapeValue: false,
  },
  resources: {
    en: { translation: en },
    fr: { translation: fr },
    de: { translation: de },
  },
});

syncDocumentLanguage(initialLanguage);

i18n.on("languageChanged", (lng) => {
  syncDocumentLanguage(lng);
  try {
    if (isSupportedLanguage(lng)) {
      localStorage.setItem(STORAGE_KEY, lng);
    }
  } catch {
    // ignore storage write failures
  }
});

export function setLanguage(lng: SupportedLanguage) {
  return i18n.changeLanguage(lng);
}

export default i18n;
