import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import en from './locales/en/translation.json';
import fr from './locales/fr/translation.json';
import de from './locales/de/translation.json';
import nl from './locales/nl/translation.json';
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
  // Dutch speaking countries
  'NL': 'nl',
  // Spanish speaking countries
  'ES': 'es', 'MX': 'es', 'AR': 'es', 'CO': 'es', 'CL': 'es', 'PE': 'es', 'VE': 'es', 'EC': 'es', 'GT': 'es', 'CU': 'es', 'BO': 'es', 'DO': 'es', 'HN': 'es', 'PY': 'es', 'SV': 'es', 'NI': 'es', 'CR': 'es', 'PA': 'es', 'UY': 'es',
  // Portuguese speaking countries
  'PT': 'pt', 'BR': 'pt', 'AO': 'pt', 'MZ': 'pt',
  // Italian speaking countries
  'IT': 'it', 'SM': 'it', 'VA': 'it',
  // Polish speaking countries
  'PL': 'pl',
  // Turkish speaking countries
  'TR': 'tr', 'CY': 'tr',
  // Arabic speaking countries
  'SA': 'ar', 'AE': 'ar', 'EG': 'ar', 'MA': 'ar', 'DZ': 'ar', 'TN': 'ar', 'JO': 'ar', 'LB': 'ar', 'KW': 'ar', 'QA': 'ar', 'BH': 'ar', 'OM': 'ar', 'IQ': 'ar', 'SY': 'ar', 'LY': 'ar', 'SD': 'ar', 'YE': 'ar', 'PS': 'ar',
  // Chinese speaking countries
  'CN': 'zh', 'TW': 'zh', 'HK': 'zh', 'MO': 'zh',
};

// Supported languages list
const supportedLanguages = ['en', 'fr', 'de', 'nl', 'pt', 'es', 'it', 'pl', 'tr', 'ar', 'zh'];

// Determine initial language synchronously from localStorage or browser
const getInitialLanguage = (): string => {
  // 1. Check localStorage for a previously stored preference
  try {
    const stored = localStorage.getItem('i18nextLng');
    if (stored && supportedLanguages.includes(stored)) {
      return stored;
    }
  } catch (e) {
    // localStorage not available
  }

  // 2. Check browser language
  const browserLang = navigator.language?.split('-')[0];
  if (browserLang && supportedLanguages.includes(browserLang)) {
    return browserLang;
  }

  // 3. Default to English
  return 'en';
};

// Initialize i18n synchronously so it's ready before first render
i18n
  .use(initReactI18next)
  .init({
    debug: false,
    fallbackLng: 'en',
    lng: getInitialLanguage(),
    supportedLngs: supportedLanguages,
    interpolation: {
      escapeValue: false,
    },
    resources: {
      en: { translation: en },
      fr: { translation: fr },
      de: { translation: de },
      nl: { translation: nl },
      pt: { translation: pt },
      es: { translation: es },
      it: { translation: it },
      pl: { translation: pl },
      tr: { translation: tr },
      ar: { translation: ar },
      zh: { translation: zh },
    },
  });

// After synchronous init, try geo-detection in the background for new visitors
// This only runs if no language preference was previously stored
const runGeoDetection = async () => {
  try {
    const stored = localStorage.getItem('i18nextLng');
    // Only run geo-detection if no stored preference exists
    if (stored && supportedLanguages.includes(stored)) {
      return;
    }

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 4000);

    // Try multiple geo-detection services for reliability
    let countryCode: string | undefined;

    try {
      const response = await fetch('https://ipapi.co/json/', { signal: controller.signal });
      clearTimeout(timeoutId);
      if (response.ok) {
        const data = await response.json();
        countryCode = data.country_code;
      }
    } catch {
      // Try fallback service
      try {
        const controller2 = new AbortController();
        const timeoutId2 = setTimeout(() => controller2.abort(), 4000);
        const response2 = await fetch('https://ip2c.org/self', { signal: controller2.signal });
        clearTimeout(timeoutId2);
        if (response2.ok) {
          const text = await response2.text();
          // ip2c returns format: 1;CC;CCC;Country Name
          const parts = text.split(';');
          if (parts[0] === '1' && parts[1]) {
            countryCode = parts[1];
          }
        }
      } catch {
        console.log('All geo-detection services failed');
      }
    }

    if (countryCode && countryToLanguage[countryCode]) {
      const detectedLang = countryToLanguage[countryCode];
      console.log('Geo-detected language:', detectedLang, 'from country:', countryCode);

      // Only change if different from current and user hasn't manually selected
      if (detectedLang !== i18n.language) {
        i18n.changeLanguage(detectedLang);
        localStorage.setItem('i18nextLng', detectedLang);
      }
    }
  } catch (error) {
    console.log('Geo-location detection error:', error);
  }
};

// Run geo-detection after a short delay to not block initial render
setTimeout(runGeoDetection, 500);

export default i18n;
