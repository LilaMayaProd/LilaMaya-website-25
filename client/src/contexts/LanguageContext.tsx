import React, { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'fr' | 'en';

interface Translations {
  [key: string]: string;
}

const translations: Record<Language, Translations> = {
  fr: {
    // Navigation
    nav_home: 'Accueil',
    nav_what_we_do: 'Ce Que Nous Faisons',
    nav_how_it_works: 'Comment Ça Marche',
    nav_about: 'À Propos',
    nav_contact: 'Contact',
    
    // Hero section
    hero_title: 'LilaMaya',
    hero_subtitle: 'Votre Espace Vers Le Monde',
    hero_description: 'De la caméra à la communauté : création, connexion et monétisation — le tout dans un seul écosystème.',
    hero_tagline: 'Un studio communautaire, un espace d apprentissage, un canal de diffusion et un aimant à financement.',
    
    // Transformation section
    transformation_headline: 'Passez en direct en quelques jours, pas en mois',
    transformation_description: 'Les systèmes de production multi-caméras ont traditionnellement nécessité des mois de planification et d investissements massifs. LilaMaya change la donne en donnant aux organisations culturelles la possibilité d acquérir des systèmes de production complets, des capacités dédiées, ou les deux — en quelques semaines seulement.',
    
    // Capabilities section
    capabilities_headline: 'Conçu Pour Transformer Les Espaces En Studios',
    
    capability1_title: 'Passez en direct en quelques jours, pas en mois',
    capability1_description: 'Des kits de production évolutifs et prêts à l emploi — des systèmes de démarrage à 2 caméras aux studios multi-caméras 4K complets. Préconfiguré et facile à utiliser, permettant même aux équipes bénévoles de produire du contenu de qualité diffusion instantanément.',
    
    capability2_title: 'Transformez les événements en revenus récurrents',
    capability2_description: 'Nous aidons les organisations à concevoir, scénariser et formater leur contenu : performances interactives, talk-shows, portraits d artistes, débats communautaires et festivals numériques. Nos producteurs créatifs vous accompagnent pour créer une identité éditoriale durable.',
    
    capability3_title: 'De la scène locale aux écrans mondiaux',
    capability3_description: 'Grâce à notre réseau de partenaires, le contenu est distribué sur le web, le mobile et la télévision connectée. Nous activons les outils de monétisation — insertion publicitaire, placements de sponsors, paiement à la séance et abonnements — transformant l expression culturelle en source de revenus viable.',
    
    capability4_title: 'Créez des communautés engagées qui restent',
    capability4_description: 'Nous intégrons des outils interactifs — chat, sondages, Q&R, dédicaces numériques — et aidons les clients à fidéliser grâce aux newsletters, niveaux d adhésion et vitrines communautaires. Les audiences évoluent de spectateurs passifs en supporters actifs, contributeurs et donateurs.',
    
    capability5_title: 'Sachez ce qui fonctionne, développez ce qui se vend',
    capability5_description: 'Notre tableau de bord unifié suit le comportement du public, les modèles d engagement, les performances publicitaires et la croissance des abonnements. Nous traduisons ces données en informations exploitables : quels formats fonctionnent, quels artistes attirent les spectateurs et quand le public s engage le plus.',
    
    // CTA section
    cta_headline: 'Prêt à transformer votre espace en studio de diffusion ?',
    cta_description: 'Contactez-nous pour découvrir comment votre organisation peut obtenir un contrôle et une flexibilité inégalés grâce à votre propre système de production dédié.',
    cta_button: 'Contactez-Nous',
  },
  en: {
    // Navigation
    nav_home: 'Home',
    nav_what_we_do: 'What We Do',
    nav_how_it_works: 'How It Works',
    nav_about: 'About',
    nav_contact: 'Contact',
    
    // Hero section
    hero_title: 'LilaMaya',
    hero_subtitle: 'Your Space To The World',
    hero_description: 'From camera to community: creation, connection, and monetisation — all in one ecosystem.',
    hero_tagline: 'A community studio, a learning space, a broadcast outlet, and a funding magnet.',
    
    // Transformation section
    transformation_headline: 'Go live in days, not months',
    transformation_description: 'Multi-camera production systems have traditionally taken months of planning and massive investment. LilaMaya is changing that by giving cultural organizations the chance to acquire complete production systems, dedicated capacity, or both — in as little as weeks.',
    
    // Capabilities section
    capabilities_headline: 'Designed To Transform Spaces Into Studios',
    
    capability1_title: 'Go live in days, not months',
    capability1_description: 'Scalable, plug-and-play production kits — from simple 2-camera starter systems to full 4K multi-camera studios. Pre-configured and easy to use, enabling even volunteer teams to produce broadcast-quality content instantly.',
    
    capability2_title: 'Turn events into recurring revenue',
    capability2_description: 'We help organizations design, script, and format their content: interactive performances, talk shows, artist spotlights, community debates, and digital festivals. Our creative producers assist with creating a sustainable editorial identity.',
    
    capability3_title: 'From local stage to global screens',
    capability3_description: 'Through our partnership network, content is distributed across web, mobile, and connected TV. We activate monetisation tools — ad-insertion, sponsorship placements, pay-per-view, and subscriptions — turning cultural expression into a viable revenue source.',
    
    capability4_title: 'Build engaged communities that stay',
    capability4_description: 'We integrate interactive tools — chat, polls, Q&A, digital shoutouts — and help clients build loyalty through newsletters, membership tiers, and community showcases. Audiences evolve from passive viewers into active supporters, contributors, and donors.',
    
    capability5_title: 'Know what works, scale what sells',
    capability5_description: 'Our unified dashboard tracks audience behaviour, engagement patterns, ad performance, and subscription growth. We translate this data into actionable insight: what formats work, which artists attract viewers, and when audiences engage most.',
    
    // CTA section
    cta_headline: 'Ready to transform your space into a broadcast studio?',
    cta_description: 'Reach out to learn how your organization can gain unparalleled control and flexibility through your own dedicated production system.',
    cta_button: 'Contact Us',
  },
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('fr');

  const t = (key: string): string => {
    return translations[language][key] || key;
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
