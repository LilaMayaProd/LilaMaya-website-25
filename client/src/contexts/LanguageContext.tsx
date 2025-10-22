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
    nav_production: 'Production',
    nav_programming: 'Programmation',
    nav_engagement: 'Engagement',
    nav_revenue: 'Revenus',
    nav_growth: 'Croissance',
    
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
    
    // Production page
    production_hero_title: 'De n importe quelle scène au monde — en quelques clics',
    production_hero_subtitle: 'LilaMaya équipe les salles, associations culturelles et théâtres avec le même impact visuel autrefois réservé aux diffuseurs nationaux — mais conçu pour fonctionner avec le plus petit budget possible et un personnel minimal.',
    production_hero_description: 'Notre approche commence par ce que vous avez déjà. Nous optimisons les projecteurs, systèmes d éclairage, systèmes audio et ordinateurs existants, en les intégrant dans une architecture multicaméra flexible qui évolue d une seule caméra à une configuration de studio entièrement automatisée.',
    
    production_capabilities_title: 'Puissance Technique et de Production',
    production_cap1_title: 'Systèmes de Caméras Intelligents',
    production_cap1_desc: 'Caméras PTZ compactes et 4K offrant une profondeur cinématographique sans perturber votre salle',
    production_cap2_title: 'Production à Distance',
    production_cap2_desc: 'Sortie de qualité diffusion avec pratiquement zéro technicien sur site',
    production_cap3_title: 'Préréglages Automatisés',
    production_cap3_desc: 'Mises en page de caméra et transitions préchargées — votre spectacle peut pratiquement se dérouler tout seul',
    production_cap4_title: 'Accès Multilingue',
    production_cap4_desc: 'Sous-titres et doublage automatiques pour atteindre de nouveaux publics à travers les régions',
    production_cap5_title: 'Contrôle Cloud Sécurisé',
    production_cap5_desc: 'Identifiant dédié avec superpositions de marque et préréglages stockés dans le cloud',
    production_cap6_title: 'Qualité Diffusion',
    production_cap6_desc: 'Contenu de qualité TV vers votre site web, canaux sociaux ou réseaux OTT',
    
    production_section1_title: 'Systèmes de Caméras Intelligents et Modulaires',
    production_section1_p1: 'Nous utilisons des caméras compactes et montables — y compris des unités PTZ (pan-tilt-zoom) et 4K à distance — qui offrent une profondeur cinématographique sans perturber la salle. Ces caméras peuvent être fixées aux plafonds, murs ou structures, permettant des mouvements fluides, des angles dynamiques et une commutation automatique des caméras. Tout est contrôlé via une interface logicielle intuitive unique, offrant même aux petites équipes des visuels de qualité professionnelle.',
    production_section1_p2: 'Chaque installation est adaptée à l acoustique, l éclairage et l architecture de votre espace — garantissant que chaque performance soit exceptionnelle visuellement et auditivement, qu il s agisse d un concert de chambre, d une pièce communautaire ou d un atelier interactif.',
    
    production_section2_title: 'Production à Distance et Assistée',
    production_section2_p1: 'Toutes les organisations n ont pas une équipe technique — et c est exactement pourquoi LilaMaya a été conçu pour le fonctionnement à distance. Notre réseau de producteurs peut se connecter à votre système, surveiller vos flux, changer de caméra, équilibrer l audio et gérer les superpositions depuis n importe où dans le monde. Votre personnel peut se concentrer sur l art, tandis que nous gérons la diffusion.',
    production_section2_p2: 'Pour les productions autogérées, les préréglages automatisés gèrent les transitions et les signaux de caméra — votre spectacle peut pratiquement se dérouler tout seul.',
    production_section2_p3: 'Le résultat : une sortie de qualité diffusion avec pratiquement zéro technicien sur site.',
    
    production_section3_title: 'Sous-titres, Doublage et Accessibilité',
    production_section3_p1: 'L écosystème de LilaMaya comprend des outils optionnels de sous-titrage et de doublage multilingues. Nous pouvons générer automatiquement des sous-titres ou enregistrer des traductions en voix off, permettant à vos performances et contenus éducatifs d atteindre de nouveaux publics et institutions partenaires à travers les régions et les langues. Cela élargit non seulement votre portée mais renforce l éligibilité aux financements d échange culturel et d inclusion.',
    
    production_section4_title: 'Préréglages Personnalisés et Accès Cloud Sécurisé',
    production_section4_p1: 'Chaque salle partenaire reçoit un identifiant dédié et un panneau de contrôle personnalisé, conçu pour la simplicité et la sécurité. Chaque spectacle est préchargé avec des superpositions de marque, des mises en page de caméra et des préréglages d éclairage — tous stockés dans le cloud. Pour diffuser en direct, votre équipe se connecte simplement, sélectionne le préréglage et clique sur diffuser.',
    production_section4_p2: 'En moins d une minute, votre salle transmet du contenu de qualité TV vers votre site web, vos canaux sociaux ou vos réseaux OTT — de manière transparente, fiable et sans barrières techniques.',
    
    production_cta_title: 'Prêt à transformer votre salle en studio de diffusion ?',
    production_cta_description: 'Découvrez comment LilaMaya peut équiper votre espace avec une puissance de production professionnelle — sans la complexité ni le coût.',
    
    // CTA section
    cta_headline: 'Prêt à transformer votre espace en studio de diffusion ?',
    cta_description: 'Contactez-nous pour découvrir comment votre organisation peut obtenir un contrôle et une flexibilité inégalés grâce à votre propre système de production dédié.',
    cta_button: 'Contactez-Nous',
    
    // Programming page
    programming_hero_title: 'Nous gérons la diffusion pour que les artistes puissent se concentrer sur l art',
    programming_hero_subtitle: 'Chaque grande performance commence par une intention créative — pas par des câbles, de l encodage ou des horaires.',
    programming_hero_description: 'LilaMaya existe pour que les salles, artistes, curateurs et associations culturelles puissent se concentrer sur leur métier et leurs publics, tandis que nous gérons le monde complexe de la narration numérique qui donne vie à ces performances. Nous agissons comme une extension numérique de votre salle : une équipe créative et technique qui soutient votre mission de connecter, inspirer et inviter les gens à revenir dans votre communauté réelle grâce à une présence en ligne engageante.',
    
    programming_capabilities_title: 'Développement Créatif et Programmation',
    programming_cap1_title: 'Séries Récurrentes',
    programming_cap1_desc: 'Créez des émissions qui reflètent votre identité et construisent l anticipation du public',
    programming_cap2_title: 'Collaboration Artistique',
    programming_cap2_desc: 'Présentez le travail des artistes avec cohérence visuelle et narrative professionnelle',
    programming_cap3_title: 'Formats Interactifs',
    programming_cap3_desc: 'Concevez des diffusions en direct où les publics numériques et en personne jouent ensemble',
    programming_cap4_title: 'Contenu Éducatif',
    programming_cap4_desc: 'Transformez des événements ponctuels en ressources culturelles durables',
    programming_cap5_title: 'Incubateur Communautaire',
    programming_cap5_desc: 'Autonomisez les créateurs locaux avec formation et mentorat',
    programming_cap6_title: 'Fidélité du Public',
    programming_cap6_desc: 'Construisez continuité, anticipation et engagement profond du public',
    
    programming_section1_title: 'Une Scène Numérique Qui Élargit Votre Portée',
    programming_section1_p1: 'LilaMaya ne remplace pas la scène physique — elle l étend. Nos producteurs créatifs travaillent aux côtés de votre équipe pour concevoir des diffusions qui complètent vos programmes existants, aidant à traduire les expériences en direct en expériences numériques qui voyagent plus loin et durent plus longtemps. Chaque diffusion devient à la fois un événement et une invitation — atteignant de nouveaux spectateurs, suscitant la curiosité et guidant les publics vers votre salle, vos expositions et vos festivals.',
    
    programming_section2_title: 'Structure Créative Pour Chaque Idée',
    programming_section2_p1: 'Des petites associations culturelles aux théâtres professionnels, LilaMaya peut fournir à ses partenaires un soutien en Programmation et Développement Créatif — garantissant que chaque diffusion soit intentionnelle, soignée et axée sur le public. Nous vous aidons à :',
    programming_section2_bullet1: 'Façonner des séries récurrentes qui reflètent votre identité — des focus communautaires et showcases d artistes aux débats locaux et saisons thématiques.',
    programming_section2_bullet2: 'Collaborer avec des artistes et artisans invités pour présenter leur travail avec cohérence visuelle et cohérence narrative professionnelles.',
    programming_section2_bullet3: 'Concevoir des formats de diffusion en direct interactifs où les publics numériques et en personne jouent ensemble — votant, discutant, suggérant, créant en temps réel.',
    programming_section2_bullet4: 'Développer des mini-documentaires, ateliers et diffusions éducatives qui transforment des événements ponctuels en ressources culturelles durables.',
    programming_section2_p2: 'Le résultat n est pas seulement du contenu — c est un programme culturel vivant qui construit continuité, anticipation et fidélité profonde du public.',
    
    programming_section3_title: 'Du Concept à l Écran : Le Flux Créatif LilaMaya',
    programming_section3_intro: 'Notre processus transforme l inspiration en expérience :',
    programming_flow_step1_title: 'Session Concept',
    programming_flow_step1_desc: 'Nous nous asseyons avec votre équipe pour comprendre vos objectifs artistiques et votre public.',
    programming_flow_step2_title: 'Développement Format et Script',
    programming_flow_step2_desc: 'Nous transformons des idées brutes en structures d émission claires et reproductibles avec planification de segments et rythme.',
    programming_flow_step3_title: 'Préparation des Talents',
    programming_flow_step3_desc: 'Nous formons les présentateurs, artistes et intervenants pour la performance devant caméra et l interaction avec le public numérique.',
    programming_flow_step4_title: 'Branding Visuel',
    programming_flow_step4_desc: 'Nous concevons des graphiques, bandeaux et transitions pour créer un look signature qui reflète le caractère de votre organisation.',
    programming_flow_step5_title: 'Exécution de la Diffusion',
    programming_flow_step5_desc: 'LilaMaya gère ou assiste votre production en direct, garantissant que chaque signal, transition et moment atterrit parfaitement.',
    programming_section3_conclusion: 'Nous appelons cela la curation par la collaboration — un partenariat qui garde l esprit créatif au centre de chaque diffusion.',
    
    programming_section4_title: 'Autonomiser les Communautés à Raconter Leurs Propres Histoires',
    programming_section4_p1: 'Notre Incubateur de Programmation amène les créateurs locaux, les jeunes et les membres de la communauté dans le processus de production. Nous co-développons de nouvelles idées d émissions, fournissons une formation et mentorons les voix émergentes — garantissant que le réseau grandit organiquement à partir des communautés qu il représente. Cela crée un modèle circulaire de créativité : les histoires locales alimentent la visibilité nationale, qui à son tour ramène ressources et reconnaissance à la communauté.',
    
    programming_cta_title: 'Prêt à transformer vos événements en programmes récurrents ?',
    programming_cta_description: 'Découvrez comment LilaMaya peut donner vie à votre vision créative avec un soutien professionnel de bout en bout.',
  },
  en: {
    // Navigation
    nav_home: 'Home',
    nav_what_we_do: 'What We Do',
    nav_how_it_works: 'How It Works',
    nav_about: 'About',
    nav_contact: 'Contact',
    nav_production: 'Production',
    nav_programming: 'Programming',
    nav_engagement: 'Engagement',
    nav_revenue: 'Revenue',
    nav_growth: 'Growth',
    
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
    
    // Production page
    production_hero_title: 'From any stage to the world — in just a few clicks',
    production_hero_subtitle: 'LilaMaya equips venues, cultural associations, and theatres with the same visual impact once reserved for national broadcasters — but designed to work with the smallest possible budget and minimal staff.',
    production_hero_description: 'Our approach begins with what you already have. We optimise existing projectors, lighting, sound systems, and computers, integrating them into a flexible multicam architecture that scales from a single camera to a fully automated studio setup.',
    
    production_capabilities_title: 'Core Technical & Production Power',
    production_cap1_title: 'Smart Camera Systems',
    production_cap1_desc: 'Compact PTZ and 4K cameras delivering cinematic depth without disrupting your venue',
    production_cap2_title: 'Remote Production',
    production_cap2_desc: 'Broadcast-quality output with close to zero on-site technicians',
    production_cap3_title: 'Automated Presets',
    production_cap3_desc: 'Pre-loaded camera layouts and transitions — your show can practically run itself',
    production_cap4_title: 'Multi-language Access',
    production_cap4_desc: 'Automatic subtitles and dubbing to reach new audiences across regions',
    production_cap5_title: 'Secure Cloud Control',
    production_cap5_desc: 'Dedicated login with branded overlays and presets stored in the cloud',
    production_cap6_title: 'Broadcast Quality',
    production_cap6_desc: 'TV-quality content to your website, social channels, or OTT networks',
    
    production_section1_title: 'Smart, Modular Camera Systems',
    production_section1_p1: 'We use compact, mountable cameras — including PTZ (pan–tilt–zoom) and 4K remote units — that deliver cinematic depth without disrupting the venue. These cameras can be fixed to ceilings, walls, or trusses, allowing for smooth motion, dynamic angles, and automated camera switching. Everything is controlled through a single intuitive software interface, giving even small teams professional-grade visuals.',
    production_section1_p2: 'Each installation is tailored to the acoustics, lighting, and architecture of your space — ensuring every performance looks and sounds exceptional, whether it’s a chamber concert, community play, or interactive workshop.',
    
    production_section2_title: 'Remote & Assisted Production',
    production_section2_p1: 'Not every organisation has a technical team — and that’s exactly why LilaMaya was designed for remote operation. Our network of producers can log into your system, monitor your feeds, switch cameras, balance audio, and manage overlays from anywhere in the world. Your staff can focus on the art, while we handle the broadcast.',
    production_section2_p2: 'For self-managed productions, automated presets manage transitions and camera cues — your show can practically run itself.',
    production_section2_p3: 'The result: broadcast-quality output with close to zero on-site technicians.',
    
    production_section3_title: 'Subtitles, Dubbing & Accessibility',
    production_section3_p1: 'LilaMaya’s ecosystem includes optional multi-language subtitling and dubbing tools. We can automatically generate subtitles or record voice-over translations, allowing your performances and educational content to reach new audiences and partner institutions across regions and languages. This not only widens your reach but strengthens eligibility for cultural exchange and inclusion funding.',
    
    production_section4_title: 'Custom Presets & Secure Cloud Access',
    production_section4_p1: 'Every partner venue receives a dedicated login and personalised control panel, designed for simplicity and security. Each show comes pre-loaded with branded overlays, camera layouts, and lighting presets — all stored in the cloud. To go live, your team simply logs in, selects the preset, and click broadcast.',
    production_section4_p2: 'In under a minute, your venue is transmitting TV-quality content to your website, social channels, or OTT networks — seamlessly, reliably, and without technical barriers.',
    
    production_cta_title: 'Ready to transform your venue into a broadcast studio?',
    production_cta_description: 'Discover how LilaMaya can equip your space with professional production power — without the complexity or cost.',
    
    // CTA section
    cta_headline: 'Ready to transform your space into a broadcast studio?',
    cta_description: 'Reach out to learn how your organization can gain unparalleled control and flexibility through your own dedicated production system.',
    cta_button: 'Contact Us',
    
    // Programming page
    programming_hero_title: 'We handle the broadcast so artists can focus on the art',
    programming_hero_subtitle: 'Every great performance begins with creative intention — not with cables, encoding, or schedules.',
    programming_hero_description: 'LilaMaya exists so that venues, artists, curators, and cultural associations can concentrate on their craft and audiences, while we manage the complex world of digital storytelling that brings those performances to life. We act as a digital extension of your venue: a creative and technical team that supports your mission to connect, inspire, and invite people back into your real-world community through engaging online presence.',
    
    programming_capabilities_title: 'Creative Programming & Development',
    programming_cap1_title: 'Recurring Series',
    programming_cap1_desc: 'Create shows that reflect your identity and build audience anticipation',
    programming_cap2_title: 'Artistic Collaboration',
    programming_cap2_desc: 'Present artists\' work with professional visual and storytelling consistency',
    programming_cap3_title: 'Interactive Formats',
    programming_cap3_desc: 'Design live-streams where digital and in-person audiences play together',
    programming_cap4_title: 'Educational Content',
    programming_cap4_desc: 'Turn one-time events into lasting cultural resources',
    programming_cap5_title: 'Community Incubator',
    programming_cap5_desc: 'Empower local creators with training and mentorship',
    programming_cap6_title: 'Audience Loyalty',
    programming_cap6_desc: 'Build continuity, anticipation, and deeper audience engagement',
    
    programming_section1_title: 'A Digital Stage That Expands Your Reach',
    programming_section1_p1: 'LilaMaya doesn\'t replace the physical stage — it extends it. Our creative producers work alongside your team to design broadcasts that complement your existing programs, helping to translate live experiences into digital ones that travel further and last longer. Each stream becomes both an event and an invitation — reaching new viewers, sparking curiosity, and guiding audiences back to your venue, exhibitions, and festivals.',
    
    programming_section2_title: 'Creative Structure for Every Idea',
    programming_section2_p1: 'From small cultural associations to professional theatres, LilaMaya can provide its partners Creative Programming & Development support — ensuring every broadcast feels intentional, polished, and audience-driven. We help you:',
    programming_section2_bullet1: 'Shape recurring series that reflect your identity — from community spotlights and artist showcases to local debates and thematic seasons.',
    programming_section2_bullet2: 'Collaborate with visiting performers and artisans to present their work with professional visual consistency and storytelling coherence.',
    programming_section2_bullet3: 'Design interactive live-stream formats where digital and in-person audiences play together — voting, chatting, suggesting, creating in real time.',
    programming_section2_bullet4: 'Develop mini-documentaries, workshops, and educational streams that turn one-time events into lasting cultural resources.',
    programming_section2_p2: 'The result is not just content — it\'s a living cultural program that builds continuity, anticipation, and deeper audience loyalty.',
    
    programming_section3_title: 'From Concept to Screen: The LilaMaya Creative Flow',
    programming_section3_intro: 'Our process transforms inspiration into experience:',
    programming_flow_step1_title: 'Concept Session',
    programming_flow_step1_desc: 'We sit with your team to understand your artistic goals and audience.',
    programming_flow_step2_title: 'Format & Script Development',
    programming_flow_step2_desc: 'We turn raw ideas into clear, repeatable show structures with segment planning and pacing.',
    programming_flow_step3_title: 'Talent Preparation',
    programming_flow_step3_desc: 'We train hosts, artists, and speakers for on-camera performance and digital audience interaction.',
    programming_flow_step4_title: 'Visual Branding',
    programming_flow_step4_desc: 'We design graphics, lower-thirds, and transitions to create a signature look that reflects your organisation\'s character.',
    programming_flow_step5_title: 'Broadcast Execution',
    programming_flow_step5_desc: 'LilaMaya runs or assists your live production, ensuring every cue, transition, and moment lands perfectly.',
    programming_section3_conclusion: 'We call this curation through collaboration — a partnership that keeps the creative spirit at the centre of every broadcast.',
    
    programming_section4_title: 'Empowering Communities to Tell Their Own Stories',
    programming_section4_p1: 'Our Programming Incubator brings local creators, youth, and community members into the production process. We co-develop new show ideas, provide training, and mentor emerging voices — ensuring the network grows organically from the communities it represents. This creates a circular model of creativity: local stories feed into national visibility, which in turn brings resources and recognition back to the community.',
    
    programming_cta_title: 'Ready to transform your events into recurring programs?',
    programming_cta_description: 'Discover how LilaMaya can bring your creative vision to life with end-to-end professional support.',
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
