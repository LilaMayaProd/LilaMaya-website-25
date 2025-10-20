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
    hero_subtitle: 'Votre Espace Vers Le Monde',
    hero_tagline: 'De la caméra à la communauté : création, connexion et monétisation — le tout dans un seul écosystème.',
    hero_description: 'Un studio communautaire, un espace d\'apprentissage, un canal de diffusion et un aimant à financement.',
    switch_language: 'English',
    what_we_do: 'Ce Que Nous Faisons',
    service1_title: 'Systèmes De Production Multi-Caméras Clés En Main',
    service1_subtitle: 'Transformer chaque espace culturel en son propre diffuseur.',
    service1_description: 'Nous fournissons des kits de production évolutifs et prêts à l\'emploi — des systèmes de démarrage à 2 caméras aux studios multi-caméras 4K complets — avec logiciels préconfigurés et faciles à utiliser, audio professionnel, graphiques de marque et gestion à distance. Chaque installation est adaptée à la taille et à la capacité technique du lieu, permettant même aux équipes bénévoles de produire du contenu de qualité diffusion instantanément.',
    service2_title: 'Développement De Programmes Créatifs Et Coaching',
    service2_subtitle: 'Transformer les événements en émissions récurrentes engageantes.',
    service2_description: 'Nous aidons les organisations à concevoir, scénariser et formater leur contenu : performances interactives, talk-shows, portraits d\'artistes, débats communautaires et festivals numériques. Nos producteurs créatifs assistent avec les conducteurs, la formation des animateurs et la narration, garantissant que chaque diffusion fidélise le public. Résultat : une identité éditoriale durable, pas seulement des streams ponctuels.',
    service3_title: 'Distribution, Monétisation Et Croissance D\'Audience Fluides',
    service3_subtitle: 'De la scène locale aux écrans mondiaux.',
    service3_description: 'Grâce à notre réseau de partenaires, le contenu est distribué sur le web, mobile et TV connectée. Nous activons des outils de monétisation — insertion publicitaire, placements de sponsors, paiement à la séance et abonnements — transformant l\'expression culturelle en source de revenus viable. Vos performances atteignent de nouveaux publics et génèrent des revenus mesurables.',
    service4_title: 'Engagement Du Public Et Activation Communautaire',
    service4_subtitle: 'Construire des communautés culturelles participatives et axées sur les données.',
    service4_description: 'Nous intégrons des outils interactifs — chat, sondages, Q&R, mentions numériques — et aidons les clients à fidéliser grâce aux newsletters, niveaux d\'adhésion et vitrines communautaires. Les publics évoluent de spectateurs passifs en supporters actifs, contributeurs et donateurs. Cela renforce l\'impact local et la découvrabilité mondiale.',
    service5_title: 'Analyses De Données Et Intelligence De Croissance Stratégique',
    service5_subtitle: 'Transformer l\'analytique en stratégie culturelle.',
    service5_description: 'Notre tableau de bord unifié suit le comportement du public, les modèles d\'engagement, les performances publicitaires et la croissance des abonnements. Nous traduisons ces données en informations exploitables : quels formats fonctionnent, quels artistes attirent les spectateurs et quand le public s\'engage le plus. Les organisations culturelles gagnent en clarté, les sponsors voient la valeur et les financeurs obtiennent des mesures tangibles de portée et d\'inclusion.',
  },
  en: {
    hero_title: 'LilaMaya',
    hero_subtitle: 'Your Space To The World',
    hero_tagline: 'From camera to community: creation, connection, and monetisation — all in one ecosystem.',
    hero_description: 'A community studio, a learning space, a broadcast outlet, and a funding magnet.',
    switch_language: 'Français',
    what_we_do: 'What We Do',
    service1_title: 'Turnkey Multi-Camera Production Systems',
    service1_subtitle: 'Empowering every cultural space to become its own broadcaster.',
    service1_description: 'We provide scalable, plug-and-play production kits — from simple 2-camera starter systems to full 4K multi-camera studios — pre-configured and easy to use software, professional audio, branded graphics, and remote management. Each installation is tailored to the venue\'s size and technical capacity, enabling even volunteer teams to produce broadcast-quality content instantly.',
    service2_title: 'Creative Program Development & Coaching',
    service2_subtitle: 'Transforming events into engaging recurring shows.',
    service2_description: 'We help organisations design, script, and format their content: interactive performances, talk shows, artist spotlights, community debates, and digital festivals. Our creative producers assist with rundowns, host training, and storytelling, ensuring every broadcast keeps audiences returning. Result: a sustainable editorial identity, not just one-off streams.',
    service3_title: 'Seamless Distribution, Monetisation & Audience Growth',
    service3_subtitle: 'From local stage to global screens.',
    service3_description: 'Through our partnership network, content is distributed across web, mobile, and connected TV. We activate monetisation tools — ad-insertion, sponsorship placements, pay-per-view, and subscriptions — turning cultural expression into a viable revenue source. Your performances reach new audiences and generate measurable income.',
    service4_title: 'Audience Engagement & Community Activation',
    service4_subtitle: 'Building participatory, data-driven cultural communities.',
    service4_description: 'We integrate interactive tools — chat, polls, Q&A, digital shoutouts — and help clients build loyalty through newsletters, membership tiers, and community showcases. Audiences evolve from passive viewers into active supporters, contributors, and donors. This strengthens local impact and global discoverability.',
    service5_title: 'Data Insights & Strategic Growth Intelligence',
    service5_subtitle: 'Turning analytics into cultural strategy.',
    service5_description: 'Our unified dashboard tracks audience behaviour, engagement patterns, ad performance, and subscription growth. We translate this data into actionable insight: what formats work, which artists attract viewers, and when audiences engage most. Cultural organisations gain clarity, sponsors see value, and funders get tangible metrics of reach and inclusion.',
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

