import React, { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'fr' | 'en';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const translations = {
  fr: {
    hero_title: 'LilaMaya',
    hero_subtitle: 'Votre espace vers le monde',
    hero_tagline: 'De la caméra à la communauté : création, connexion et monétisation — le tout dans un seul écosystème.',
    hero_description: 'Un studio communautaire, un espace d\'apprentissage, un canal de diffusion et un aimant à financement.',
    switch_language: 'English',
  },
  en: {
    hero_title: 'LilaMaya',
    hero_subtitle: 'Your space to the world',
    hero_tagline: 'From camera to community: creation, connection, and monetisation — all in one ecosystem.',
    hero_description: 'A community studio, a learning space, a broadcast outlet, and a funding magnet.',
    switch_language: 'Français',
  },
};

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('fr');

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations.fr] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}

