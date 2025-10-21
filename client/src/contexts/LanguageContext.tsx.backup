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
    nav_home: 'Accueil',
    nav_what_we_do: 'Ce Que Nous Faisons',
    nav_how_it_works: 'Comment Ça Marche',
    nav_about: 'À Propos',
    nav_contact: 'Contact',
    what_we_do: 'Ce Que Nous Faisons',
    how_it_works_title: 'Comment Ça Marche',
    how_it_works_intro: 'De la première consultation au lancement de votre diffusion en direct, nous vous guidons à chaque étape du processus.',
    step1_title: 'Consultation Initiale',
    step1_description: 'Nous commençons par comprendre vos besoins, votre public et vos objectifs. Notre équipe évalue votre espace, votre capacité technique et votre vision de contenu pour concevoir la solution parfaite.',
    step2_title: 'Conception Du Système',
    step2_description: 'Nous créons un système de production personnalisé adapté à votre lieu et à votre budget. De la configuration à 2 caméras de démarrage aux studios multi-caméras 4K complets, nous équilibrons qualité et coût.',
    step3_title: 'Installation Et Formation',
    step3_description: 'Notre équipe installe tout l\'équipement, configure les logiciels et forme votre personnel. Même les équipes bénévoles apprennent à produire du contenu de qualité diffusion en quelques heures.',
    step4_title: 'Développement De Contenu',
    step4_description: 'Nos producteurs créatifs vous aident à concevoir des formats d\'émissions, à créer des conducteurs et à développer une identité éditoriale. Nous transformons les événements en émissions récurrentes engageantes.',
    step5_title: 'Lancement Et Croissance',
    step5_description: 'Nous activons la distribution, la monétisation et les outils d\'engagement du public. Vous commencez à diffuser, à atteindre de nouveaux publics et à générer des revenus tout en recevant un soutien et des analyses continus.',
    about_title: 'À Propos De LilaMaya',
    about_mission_title: 'Notre Mission',
    about_mission_description: 'LilaMaya permet aux espaces culturels et aux organisations communautaires de devenir leurs propres diffuseurs. Nous fournissons des systèmes de production multi-caméras clés en main, un développement de contenu créatif et des outils de monétisation qui transforment les événements locaux en expériences mondiales.',
    about_vision_title: 'Notre Vision',
    about_vision_description: 'Nous imaginons un monde où chaque organisation culturelle, quelle que soit sa taille, peut diffuser du contenu de qualité professionnelle, atteindre des publics mondiaux et générer des revenus durables. La technologie de diffusion ne devrait pas être un obstacle, mais un catalyseur de croissance communautaire.',
    about_story_title: 'Notre Histoire',
    about_story_description: 'Fondée par des professionnels de la production et des technologues passionnés par la démocratisation de la diffusion en direct, LilaMaya comble le fossé entre la production professionnelle et l\'accessibilité communautaire. Nous croyons que chaque voix mérite d\'être entendue et que chaque communauté a des histoires qui méritent d\'être partagées.',
    about_values_title: 'Nos Valeurs',
    value1_title: 'Accessibilité',
    value1_description: 'Rendre la production de qualité diffusion accessible aux organisations de toutes tailles et budgets.',
    value2_title: 'Autonomisation',
    value2_description: 'Former les équipes à produire leur propre contenu et à contrôler leur récit.',
    value3_title: 'Innovation',
    value3_description: 'Intégrer en permanence les dernières technologies pour garder nos clients en avance.',
    value4_title: 'Communauté',
    value4_description: 'Construire des connexions durables entre les créateurs de contenu et leurs publics.',
    contact_title: 'Contactez-Nous',
    contact_intro: 'Prêt à transformer votre espace en un studio de diffusion? Contactez-nous pour une consultation.',
    contact_info_title: 'Informations De Contact',
    contact_form_title: 'Envoyez-Nous Un Message',
    contact_name_label: 'Nom',
    contact_email_label: 'Email',
    contact_phone_label: 'Téléphone',
    contact_address_label: 'Adresse',
    contact_organization_label: 'Organisation',
    contact_message_label: 'Message',
    contact_submit_button: 'Envoyer Le Message',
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
    nav_home: 'Home',
    nav_what_we_do: 'What We Do',
    nav_how_it_works: 'How It Works',
    nav_about: 'About Us',
    nav_contact: 'Contact Us',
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
    how_it_works_title: 'How It Works',
    how_it_works_intro: 'From first consultation to live broadcast launch, we guide you through every step of the process.',
    step1_title: 'Initial Consultation',
    step1_description: 'We start by understanding your needs, audience, and goals. Our team assesses your space, technical capacity, and content vision to design the perfect solution.',
    step2_title: 'System Design',
    step2_description: 'We create a custom production system tailored to your venue and budget. From starter 2-camera setups to full 4K multi-camera studios, we balance quality and cost.',
    step3_title: 'Installation & Training',
    step3_description: 'Our team installs all equipment, configures software, and trains your staff. Even volunteer teams learn to produce broadcast-quality content within hours.',
    step4_title: 'Content Development',
    step4_description: 'Our creative producers help you design show formats, create rundowns, and develop an editorial identity. We transform events into engaging recurring shows.',
    step5_title: 'Launch & Growth',
    step5_description: 'We activate distribution, monetisation, and audience engagement tools. You start broadcasting, reaching new audiences, and generating revenue while receiving ongoing support and analytics.',
    about_title: 'About LilaMaya',
    about_mission_title: 'Our Mission',
    about_mission_description: 'LilaMaya empowers cultural spaces and community organizations to become their own broadcasters. We provide turnkey multi-camera production systems, creative content development, and monetization tools that transform local events into global experiences.',
    about_vision_title: 'Our Vision',
    about_vision_description: 'We envision a world where every cultural organization, regardless of size, can broadcast professional-quality content, reach global audiences, and generate sustainable revenue. Broadcasting technology should not be a barrier, but a catalyst for community growth.',
    about_story_title: 'Our Story',
    about_story_description: 'Founded by production professionals and technologists passionate about democratizing live streaming, LilaMaya bridges the gap between professional production and community accessibility. We believe every voice deserves to be heard and every community has stories worth sharing.',
    about_values_title: 'Our Values',
    value1_title: 'Accessibility',
    value1_description: 'Making broadcast-quality production accessible to organizations of all sizes and budgets.',
    value2_title: 'Empowerment',
    value2_description: 'Training teams to produce their own content and control their narrative.',
    value3_title: 'Innovation',
    value3_description: 'Continuously integrating the latest technologies to keep our clients ahead.',
    value4_title: 'Community',
    value4_description: 'Building lasting connections between content creators and their audiences.',
    contact_title: 'Contact Us',
    contact_intro: 'Ready to transform your space into a broadcast studio? Get in touch for a consultation.',
    contact_info_title: 'Contact Information',
    contact_form_title: 'Send Us A Message',
    contact_name_label: 'Name',
    contact_email_label: 'Email',
    contact_phone_label: 'Phone',
    contact_address_label: 'Address',
    contact_organization_label: 'Organization',
    contact_message_label: 'Message',
    contact_submit_button: 'Send Message',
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

