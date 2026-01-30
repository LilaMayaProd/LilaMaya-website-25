import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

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

// Function to detect language from geo-location
const detectLanguageFromGeo = async (): Promise<string | undefined> => {
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 3000);
    
    const response = await fetch('https://ipapi.co/json/', { 
      signal: controller.signal 
    });
    
    clearTimeout(timeoutId);
    
    if (response.ok) {
      const data = await response.json();
      const countryCode = data.country_code;
      console.log('Detected country:', countryCode);
      
      if (countryCode && countryToLanguage[countryCode]) {
        const detectedLang = countryToLanguage[countryCode];
        console.log('Detected language from geo:', detectedLang);
        return detectedLang;
      }
    }
  } catch (error) {
    console.log('Geo-location detection failed:', error);
  }
  return undefined;
};

// Initialize i18n with geo-detection
const initI18n = async () => {
  let initialLanguage: string | undefined;
  
  // Check if user has previously selected a language
  const storedLanguage = localStorage.getItem('i18nextLng');
  
  if (storedLanguage && supportedLanguages.includes(storedLanguage)) {
    // Use stored language preference
    initialLanguage = storedLanguage;
    console.log('Using stored language:', initialLanguage);
  } else {
    // Try geo-location detection for new visitors
    initialLanguage = await detectLanguageFromGeo();
    
    if (initialLanguage) {
      // Store the detected language
      localStorage.setItem('i18nextLng', initialLanguage);
      console.log('Set language from geo-detection:', initialLanguage);
    }
  }

  await i18n
    .use(LanguageDetector)
    .use(initReactI18next)
    .init({
      debug: false,
      fallbackLng: 'en',
      lng: initialLanguage || 'en',
      supportedLngs: supportedLanguages,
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
    
  console.log('i18n initialized with language:', i18n.language);
};

// Initialize immediately
initI18n();

export default i18n;
