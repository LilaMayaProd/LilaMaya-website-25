import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

import en from './locales/en/translation.json';
import fr from './locales/fr/translation.json';
import de from './locales/de/translation.json';
import pt from './locales/pt/translation.json';
import es from './locales/es/translation.json';
import it from './locales/it/translation.json';
import pl from './locales/pl/translation.json';
import tr from './locales/tr/translation.json';
import ar from './locales/ar/translation.json';
import zh from './locales/zh/translation.json';

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    debug: true,
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false, 
    },
    resources: {
      en: { translation: en },
      fr: { translation: fr },
      de: { translation: de },
      pt: { translation: pt },
      es: { translation: es },
      it: { translation: it },
      pl: { translation: pl },
      tr: { translation: tr },
      ar: { translation: ar },
      zh: { translation: zh },
    },
  });

export default i18n;
