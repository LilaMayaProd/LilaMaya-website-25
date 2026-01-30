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

// Country to language mapping for geo-location based detection
const countryToLanguage: Record<string, string> = {
  // English speaking countries
  'GB': 'en', 'US': 'en', 'AU': 'en', 'NZ': 'en', 'IE': 'en', 'CA': 'en',
  // French speaking countries
  'FR': 'fr', 'BE': 'fr', 'CH': 'fr', 'LU': 'fr', 'MC': 'fr',
  // German speaking countries
  'DE': 'de', 'AT': 'de',
  // Spanish speaking countries
  'ES': 'es', 'MX': 'es', 'AR': 'es', 'CO': 'es', 'CL': 'es', 'PE': 'es',
  // Portuguese speaking countries
  'PT': 'pt', 'BR': 'pt',
  // Italian speaking countries
  'IT': 'it',
  // Polish speaking countries
  'PL': 'pl',
  // Turkish speaking countries
  'TR': 'tr',
  // Arabic speaking countries
  'SA': 'ar', 'AE': 'ar', 'EG': 'ar', 'MA': 'ar', 'DZ': 'ar', 'TN': 'ar', 'JO': 'ar', 'LB': 'ar', 'KW': 'ar', 'QA': 'ar', 'BH': 'ar', 'OM': 'ar', 'IQ': 'ar', 'SY': 'ar', 'LY': 'ar', 'SD': 'ar', 'YE': 'ar',
  // Chinese speaking countries
  'CN': 'zh', 'TW': 'zh', 'HK': 'zh', 'SG': 'zh',
  // Dutch speaking countries
  'NL': 'nl',
};

// Custom geo-location detector
const geoLocationDetector = {
  name: 'geoLocation',
  lookup: async (): Promise<string | undefined> => {
    try {
      // Use a free IP geolocation API
      const response = await fetch('https://ipapi.co/json/', { 
        signal: AbortSignal.timeout(3000) 
      });
      if (response.ok) {
        const data = await response.json();
        const countryCode = data.country_code;
        if (countryCode && countryToLanguage[countryCode]) {
          return countryToLanguage[countryCode];
        }
      }
    } catch (error) {
      console.log('Geo-location detection failed, using fallback');
    }
    return undefined;
  },
  cacheUserLanguage: (lng: string) => {
    localStorage.setItem('i18nextLng', lng);
  },
};

// Initialize geo-detection and then i18n
const initI18n = async () => {
  let detectedLanguage: string | undefined;
  
  // Try geo-location first if no language is stored
  const storedLanguage = localStorage.getItem('i18nextLng');
  if (!storedLanguage) {
    try {
      const response = await fetch('https://ipapi.co/json/', { 
        signal: AbortSignal.timeout(3000) 
      });
      if (response.ok) {
        const data = await response.json();
        const countryCode = data.country_code;
        if (countryCode && countryToLanguage[countryCode]) {
          detectedLanguage = countryToLanguage[countryCode];
        }
      }
    } catch (error) {
      console.log('Geo-location detection failed, using browser language');
    }
  }

  await i18n
    .use(LanguageDetector)
    .use(initReactI18next)
    .init({
      debug: false,
      fallbackLng: 'en',
      lng: detectedLanguage, // Use geo-detected language if available
      interpolation: {
        escapeValue: false, 
      },
      detection: {
        order: ['localStorage', 'navigator', 'htmlTag'],
        caches: ['localStorage'],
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
};

// Initialize immediately
initI18n();

export default i18n;
