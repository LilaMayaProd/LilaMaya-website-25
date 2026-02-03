import React, { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'fr' | 'en';

interface Translations {
  [key: string]: string;
}

const translations: Record<Language, Translations> = {
  fr: {
    // Navigation
    nav_home: `Accueil`,
    nav_what_we_do: `Ce Que Nous Faisons`,
    nav_how_it_works: `Comment Ça Marche`,
    nav_about: `À Propos`,
    nav_contact: `Contact`,
    nav_production: `Production`,
    nav_programming: `Programmation`,
    nav_engagement: `Engagement`,
    nav_revenue: `Revenus`,
    nav_growth: `Croissance`,
    
    // Hero section
    hero_title: `LilaMaya`,
    hero_subtitle: `Votre Espace Vers Le Monde`,
    hero_description: `Des lieux sans limites, des communautés mondiales : création, connexion et monétisation — le tout dans un seul écosystème.`,
    hero_tagline: `Étendez votre organisation au-delà de ses murs grâce à des événements en direct interactifs qui attirent plus de visiteurs à votre porte.`,
    
    // Transformation section
    transformation_headline: `Touchez des publics mondiaux. Développez votre impact local.`,
    transformation_description: `Avec une production multi-caméras clé en main et des outils intuitifs, nous vous aidons à toucher de nouveaux publics. Grâce à des événements en direct interactifs, nous attirons de nouveaux visiteurs dans votre lieu et aidons votre espace culturel à prospérer en ligne et en personne.`,
    
    // Capabilities section
    capabilities_headline: `Conçu Pour Transformer Les Espaces En Studios`,
    
    capability1_title: `Passez en direct en quelques jours, pas en mois`,
    capability1_description: `Des kits de production évolutifs et prêts à l'emploi — des systèmes de démarrage à 2 caméras aux studios multi-caméras 4K complets. Préconfiguré et facile à utiliser, permettant même aux équipes bénévoles de produire du contenu de qualité diffusion instantanément.`,
    
    capability2_title: `Transformez les événements en revenus récurrents`,
    capability2_description: `Nous aidons les organisations à concevoir, scénariser et formater leur contenu : performances interactives, talk-shows, portraits d'artistes, débats communautaires et festivals numériques. Nos producteurs créatifs vous accompagnent pour créer une identité éditoriale durable.`,
    
    capability3_title: `De la scène locale aux écrans mondiaux`,
    capability3_description: `Grâce à notre réseau de partenaires, le contenu est distribué sur le web, le mobile et la télévision connectée. Nous activons les outils de monétisation — insertion publicitaire, placements de sponsors, paiement à la séance et abonnements — transformant l'expression culturelle en source de revenus viable.`,
    
    capability4_title: `Créez des communautés engagées qui restent`,
    capability4_description: `Nous intégrons des outils interactifs — chat, sondages, Q&R, dédicaces numériques — et aidons les clients à fidéliser grâce aux newsletters, niveaux d'adhésion et vitrines communautaires. Les audiences évoluent de spectateurs passifs en supporters actifs, contributeurs et donateurs.`,
    
    capability5_title: `Sachez ce qui fonctionne, développez ce qui se vend`,
    capability5_description: `Notre tableau de bord unifié fournit des informations sur le comportement du public, les modèles d\'engagement, les performances publicitaires et la croissance des abonnements. Nous traduisons ces données en informations exploitables : quels formats fonctionnent, quels artistes attirent les spectateurs et quand le public s\'engage le plus.`,
    
    // Production page
    production_hero_title: `Un clic pour amener votre scène au monde`,
    production_hero_subtitle: `LilaMaya équipe les salles, associations culturelles et théâtres avec le même impact visuel autrefois réservé aux diffuseurs nationaux — mais conçu pour fonctionner avec le plus petit budget possible et un personnel minimal.`,
        production_hero_description: `Améliorez, ne reconstruisez pas. Nous évaluons votre technologie actuelle et la transformons en un système multi-caméras évolutif qui peut passer d\'une seule caméra à un studio automatisé complet.`,
    
    production_capabilities_title: `Puissance Technique et de Production`,
    production_cap1_title: `Systèmes de Caméras Intelligents`,
    production_cap1_desc: `Caméras PTZ compactes et 4K offrant une profondeur cinématographique sans perturber votre salle`,
    production_cap2_title: `Production à Distance`,
    production_cap2_desc: `Sortie de qualité diffusion avec pratiquement zéro technicien sur site`,
    production_cap3_title: `Préréglages Automatisés`,
    production_cap3_desc: `Mises en page de caméra et transitions préchargées — votre spectacle peut pratiquement se dérouler tout seul`,
    production_cap4_title: `Accès Multilingue`,
    production_cap4_desc: `Sous-titres et doublage automatiques pour atteindre de nouveaux publics à travers les régions`,
    production_cap5_title: `Contrôle Cloud Sécurisé`,
    production_cap5_desc: `Identifiant dédié avec superpositions de marque et préréglages stockés dans le cloud`,
    production_cap6_title: `Qualité Diffusion`,
    production_cap6_desc: `Contenu de qualité TV vers votre site web, canaux sociaux ou réseaux OTT`,
    
    production_section1_title: `Systèmes de Caméras Intelligents et Modulaires`,
    production_section1_p1: `Nous utilisons des caméras compactes et montables — y compris des unités PTZ (pan-tilt-zoom) et 4K à distance — qui offrent une profondeur cinématographique sans perturber la salle. Ces caméras peuvent être fixées aux plafonds, murs ou structures, permettant des mouvements fluides, des angles dynamiques et une commutation automatique des caméras. Tout est contrôlé via une interface logicielle intuitive unique, offrant même aux petites équipes des visuels de qualité professionnelle.`,
    production_section1_p2: `Chaque installation est adaptée à l\'acoustique, l\'\u00e9clairage et l\'architecture de votre espace — garantissant que chaque performance soit exceptionnelle visuellement et auditivement, qu\'il s\'agisse d\'un concert de chambre, d\'une pièce communautaire ou d\'un atelier interactif.`,
    
    production_section2_title: `Production à distance et assistée`,
    production_section2_p1: `Toutes les organisations n\'ont pas une équipe technique, c\'est exactement pourquoi LilaMaya est conçu pour le fonctionnement à distance. Notre réseau de producteurs peut se connecter à votre système depuis n\'importe où, surveiller vos flux, changer de caméra, équilibrer l\'audio et gérer les superpositions. Votre équipe peut se concentrer sur la performance pendant que nous nous occupons de la diffusion.`,
    production_section2_p2: `Si vous préférez gérer les choses vous-même, les préréglages automatisés gèrent les signaux de caméra et les transitions. Votre spectacle peut presque se dérouler tout seul.`,
    production_section2_p3: `Le résultat est une production de qualité diffusion avec peu ou pas de personnel technique sur site requis.`,
    
    production_section3_title: `Sous-titres, Doublage et Accessibilité`,
    production_section3_p1: `L\'\u00e9cosystème de LilaMaya comprend des outils optionnels de sous-titrage et de doublage multilingues. Nous pouvons générer automatiquement des sous-titres ou enregistrer des traductions en voix off, permettant à vos performances et contenus éducatifs d\'atteindre de nouveaux publics et institutions partenaires à travers les régions et les langues. Cela élargit non seulement votre portée mais renforce l\'\u00e9ligibilité aux financements d\'\u00e9change culturel et d\'inclusion.`,
    
    production_section4_title: `Préréglages Personnalisés et Accès Cloud Sécurisé`,
    production_section4_p1: `Chaque salle partenaire reçoit un identifiant dédié et un panneau de contrôle personnalisé, conçu pour la simplicité et la sécurité. Chaque spectacle est préchargé avec des superpositions de marque, des mises en page de caméra et des préréglages d\'\u00e9clairage — tous stockés dans le cloud. Pour diffuser en direct, votre équipe se connecte simplement, sélectionne le préréglage et clique sur diffuser.`,
    production_section4_p2: `En moins d\'une minute, votre salle transmet du contenu de qualité TV vers votre site web, vos canaux sociaux ou vos réseaux OTT — de manière transparente, fiable et sans barrières techniques.`,
    
    production_cta_title: `Prêt à transformer votre salle en studio de diffusion ?`,
    production_cta_description: `Découvrez comment LilaMaya peut équiper votre espace avec une puissance de production professionnelle — sans la complexité ni le coût.`,
    
    // CTA section
    cta_headline: `Prêt à ouvrir votre espace au monde ?`,
    cta_description: `Contactez-nous pour découvrir comment votre organisation peut obtenir un contrôle et une flexibilité inégalés grâce à votre propre système de production dédié.`,
    cta_button: `Contactez-Nous`,
    
    // Programming page
    programming_hero_title: `Nous gérons la diffusion pour que les artistes puissent se concentrer sur l\'art`,
    programming_hero_subtitle: `Chaque grande performance commence par une intention créative — pas par des câbles, de l\'encodage ou des horaires.`,
    programming_hero_description: `LilaMaya existe pour que les salles, artistes, curateurs et associations culturelles puissent se concentrer sur leur métier et leurs publics, tandis que nous gérons le monde complexe de la narration numérique qui donne vie à ces performances. Nous agissons comme une extension numérique de votre salle : une équipe créative et technique qui soutient votre mission de connecter, inspirer et inviter les gens à revenir dans votre communauté réelle grâce à une présence en ligne engageante.`,
    
    programming_capabilities_title: `Développement Créatif et Programmation`,
    programming_cap1_title: `Séries Récurrentes`,
    programming_cap1_desc: `Créez des émissions qui reflètent votre identité et construisent l'anticipation du public`,
    programming_cap2_title: `Collaboration Artistique`,
    programming_cap2_desc: `Présentez le travail des artistes avec cohérence visuelle et narrative professionnelle`,
    programming_cap3_title: `Formats Interactifs`,
    programming_cap3_desc: `Concevez des diffusions en direct où les publics numériques et en personne jouent ensemble`,
    programming_cap4_title: `Contenu Éducatif`,
    programming_cap4_desc: `Transformez des événements ponctuels en ressources culturelles durables`,
    programming_cap5_title: `Incubateur Communautaire`,
    programming_cap5_desc: `Autonomisez les créateurs locaux avec formation et mentorat`,
    programming_cap6_title: `Fidélité du Public`,
    programming_cap6_desc: `Construisez continuité, anticipation et engagement profond du public`,
    
    programming_section1_title: `Une Scène Numérique Qui Élargit Votre Portée`,
    programming_section1_p1: `LilaMaya ne remplace pas la scène physique — elle l'étend. Nos producteurs créatifs travaillent aux côtés de votre équipe pour concevoir des diffusions qui complètent vos programmes existants, aidant à traduire les expériences en direct en expériences numériques qui voyagent plus loin et durent plus longtemps. Chaque diffusion devient à la fois un événement et une invitation — atteignant de nouveaux spectateurs, suscitant la curiosité et guidant les publics vers votre salle, vos expositions et vos festivals.`,
    
    programming_section2_title: `Structure Créative Pour Chaque Idée`,
    programming_section2_p1: `Des petites associations culturelles aux théâtres professionnels, LilaMaya peut fournir à ses partenaires un soutien en Programmation et Développement Créatif — garantissant que chaque diffusion soit intentionnelle, soignée et axée sur le public. Nous vous aidons à :`,
    programming_section2_bullet1: `Façonner des séries récurrentes qui reflètent votre identité — des focus communautaires et showcases d'artistes aux débats locaux et saisons thématiques.`,
    programming_section2_bullet2: `Collaborer avec des artistes et artisans invités pour présenter leur travail avec cohérence visuelle et cohérence narrative professionnelles.`,
    programming_section2_bullet3: `Concevoir des formats de diffusion en direct interactifs où les publics numériques et en personne jouent ensemble — votant, discutant, suggérant, créant en temps réel.`,
    programming_section2_bullet4: `Développer des mini-documentaires, ateliers et diffusions éducatives qui transforment des événements ponctuels en ressources culturelles durables.`,
    programming_section2_p2: `Le résultat n'est pas seulement du contenu — c'est un programme culturel vivant qui construit continuité, anticipation et fidélité profonde du public.`,
    
    programming_section3_title: `Du Concept à l Écran : Le Flux Créatif LilaMaya`,
    programming_section3_intro: `Notre processus transforme l'inspiration en expérience :`,
    programming_flow_step1_title: `Session Concept`,
    programming_flow_step1_desc: `Nous nous asseyons avec votre équipe pour comprendre vos objectifs artistiques et votre public.`,
    programming_flow_step2_title: `Développement Format et Script`,
    programming_flow_step2_desc: `Nous transformons des idées brutes en structures d'émission claires et reproductibles avec planification de segments et rythme.`,
    programming_flow_step3_title: `Préparation des Talents`,
    programming_flow_step3_desc: `Nous formons les présentateurs, artistes et intervenants pour la performance devant caméra et l'interaction avec le public numérique.`,
    programming_flow_step4_title: `Branding Visuel`,
    programming_flow_step4_desc: `Nous concevons des graphiques, bandeaux et transitions pour créer un look signature qui reflète le caractère de votre organisation.`,
    programming_flow_step5_title: `Exécution de la Diffusion`,
    programming_flow_step5_desc: `LilaMaya gère ou assiste votre production en direct, garantissant que chaque signal, transition et moment atterrit parfaitement.`,
    programming_section3_conclusion: `Nous appelons cela la curation par la collaboration — un partenariat qui garde l\'esprit créatif au centre de chaque diffusion.`,
    
    programming_section4_title: `Autonomiser les Communautés à Raconter Leurs Propres Histoires`,
    programming_section4_p1: `Notre Incubateur de Programmation amène les créateurs locaux, les jeunes et les membres de la communauté dans le processus de production. Nous co-développons de nouvelles idées d\'\u00e9missions, fournissons une formation et mentorons les voix émergentes — garantissant que le réseau grandit organiquement à partir des communautés qu\'il représente. Cela crée un modèle circulaire de créativité : les histoires locales alimentent la visibilité nationale, qui à son tour ramène ressources et reconnaissance à la communauté.`,
    
    programming_cta_title: `Prêt à transformer vos événements en programmes récurrents ?`,
    programming_cta_description: `Découvrez comment LilaMaya peut donner vie à votre vision créative avec un soutien professionnel de bout en bout.`,
    
    // Engagement page
    engagement_hero_title: `D\'une seule scène à un monde connecté`,
    engagement_hero_subtitle: `Chaque performance, exposition ou événement communautaire mérite un public qui va au-delà des murs d\'une salle.`,
    engagement_hero_description: `LilaMaya transforme la culture locale en expérience mondiale — aidant les communautés à partager leur créativité à travers les écrans, les continents et les générations. Notre mission est d\'aider les petites salles et associations à étendre leur portée, renforcer leur identité et attirer plus de personnes — en ligne et en personne — dans leur orbite.`,
    
    engagement_capabilities_title: `Engagement Communautaire et Croissance`,
    engagement_cap1_title: `Portée Mondiale`,
    engagement_cap1_desc: `Diffusez vers le web, mobile, TV connectée et plateformes sociales simultanément`,
    engagement_cap2_title: `Audiences Interactives`,
    engagement_cap2_desc: `Chat en direct, sondages et Q&A transforment les spectateurs en participants`,
    engagement_cap3_title: `Communauté Vivante`,
    engagement_cap3_desc: `Construisez un réseau de supporters, fans et mécènes qui se soucient de votre histoire`,
    engagement_cap4_title: `Focus Artistes`,
    engagement_cap4_desc: `Célébrez les créateurs locaux avec une exposition de qualité professionnelle`,
    engagement_cap5_title: `Archive Culturelle`,
    engagement_cap5_desc: `Construisez une bibliothèque numérique consultable de performances et expositions`,
    engagement_cap6_title: `Impact Communautaire`,
    engagement_cap6_desc: `Diffusez des initiatives locales pour renforcer les relations avec sponsors et financeurs`,
    
    engagement_section1_title: `Histoires Locales avec Portée Mondiale`,
    engagement_section1_p1: `Votre prochaine performance pourrait être vue non seulement par les gens de votre ville, mais aussi par des familles à l'étranger, des touristes planifiant leur prochain voyage, ou d'anciens résidents se reconnectant de loin.`,
    engagement_section1_p2: `L écosystème de diffusion de LilaMaya amène les scènes locales aux publics mondiaux — sans avoir besoin de réseaux de télévision nationaux ou d'infrastructure complexe. Votre contenu peut être :`,
    engagement_section1_bullet1: `Diffusé en direct sur votre site web et canaux sociaux`,
    engagement_section1_bullet2: `Distribué sur les plateformes CTV (TV Connectée) — le même espace où les publics regardent déjà Netflix, Amazon ou YouTube`,
    engagement_section1_bullet3: `Publié sous forme de clips courts pour Instagram, TikTok ou Facebook`,
    engagement_section1_bullet4: `Multi-diffusé vers plusieurs destinations à la fois`,
    engagement_section1_bullet5: `Ou intégré directement dans votre propre site en tant que lecteur personnalisé marqué pour votre salle`,
    engagement_section1_conclusion: `Chaque performance devient une carte de visite numérique — une passerelle pour la découverte et la connexion.`,
    
    engagement_section2_title: `Audiences Interactives, Communautés Vivantes`,
    engagement_section2_p1: `Avec LilaMaya, les spectateurs ne regardent pas seulement — ils participent. Les outils intégrés de chat en direct, sondages et Q&A du public transforment vos diffusions en expériences interactives et communautaires.`,
    engagement_section2_p2: `Les spectateurs peuvent réagir en temps réel, voter pour des rappels, ou envoyer des applaudissements virtuels — et ces interactions construisent un sentiment d'appartenance qui transcende la distance physique.`,
    engagement_section2_p3: `Au fil du temps, votre public numérique devient une extension de votre communauté locale : un réseau de supporters, fans et mécènes qui se soucient de votre histoire.`,
    
    engagement_section3_title: `Mettre en Lumière les Artistes et Artisans en Coulisses`,
    engagement_section3_p1: `Chaque ville, région ou association culturelle a ses propres héros créatifs — les peintres, danseurs, musiciens et artisans qui maintiennent la culture locale vivante. À travers des segments réguliers "Artiste de la Semaine" et "Focus Communautaire", LilaMaya aide les partenaires à célébrer ces voix, en leur offrant une exposition de qualité professionnelle et en donnant aux publics de nouvelles façons de se connecter avec les personnes derrière l'art.`,
    engagement_section3_p2: `Ces caractéristiques récurrentes enrichissent votre programmation et démontrent l'inclusion culturelle, rendant votre organisation plus visible aux sponsors et financeurs.`,
    
    engagement_section4_title: `Mettre en Valeur les Projets et Initiatives Communautaires`,
    engagement_section4_p1: `La culture n existe pas en isolation — elle reflète la vie d'une communauté. C'est pourquoi nous soutenons les partenaires dans la diffusion d'initiatives locales : projets de durabilité, programmes éducatifs, efforts de préservation du patrimoine et campagnes d'inclusion sociale.`,
    engagement_section4_p2: `Chaque diffusion renforce votre image publique et construit des relations plus fortes avec les municipalités, conseils régionaux et sponsors qui veulent soutenir l'impact culturel.`,
    engagement_section4_p3: `Quand une communauté se voit à l'écran, la fierté et la participation grandissent.`,
    
    engagement_section5_title: `Préserver le Présent pour l Avenir`,
    engagement_section5_p1: `Chaque partenaire LilaMaya construit automatiquement une archive culturelle numérique — une bibliothèque organisée et consultable de performances, conférences et expositions. Ces archives deviennent des outils inestimables pour les chercheurs, éducateurs et organismes de financement, tout en préservant l histoire de votre organisation pour les générations futures.`,
    engagement_section5_p2: `Elles transforment les moments en direct d'aujourd hui en patrimoine de demain.`,
    
    engagement_cta_title: `Prêt à transformer votre communauté locale en réseau mondial ?`,
    engagement_cta_description: `Découvrez comment LilaMaya peut amplifier votre portée et approfondir l'engagement du public.`,
    
    // Revenue page
    revenue_hero_title: `Transformer la passion culturelle en revenus durables`,
    revenue_hero_subtitle: `Pour la plupart des organisations culturelles, l'économie numérique ressemble à un labyrinthe.`,
    revenue_hero_description: `Réseaux publicitaires, abonnements, tableaux de bord, niveaux de parrainage, CPM, SSP, il y a beaucoup à naviguer. LilaMaya dégage ce chemin. Nous gérons la complexité de la monétisation pour que vous puissiez vous concentrer sur votre activité, votre public et votre communauté.`,
    revenue_hero_mission: `Notre mission est simple : garantir que chaque diffusion, chaque clip et chaque performance fonctionne pour vous — pas seulement artistiquement, mais économiquement.`,
    
    revenue_capabilities_title: `Flux de Revenus Multiples`,
    revenue_cap1_title: `Streaming Financé par la Publicité`,
    revenue_cap1_desc: `Revenus passifs automatiques via des placements publicitaires intégrés`,
    revenue_cap2_title: `Parrainages Locaux`,
    revenue_cap2_desc: `Partenariats personnalisés qui renforcent les liens communautaires`,
    revenue_cap3_title: `Événements Payants`,
    revenue_cap3_desc: `Pay-per-view et abonnements mensuels pour contenus exclusifs`,
    revenue_cap4_title: `Co-Productions`,
    revenue_cap4_desc: `Partagez les droits de streaming et les profits avec les partenaires`,
    revenue_cap5_title: `Subventions et Financement`,
    revenue_cap5_desc: `Données et rapports pour renforcer les demandes de financement`,
    revenue_cap6_title: `Merchandising`,
    revenue_cap6_desc: `Ventes directes aux fans intégrées dans les streams en direct`,
    
    revenue_section1_title: `Faire Gagner Votre Contenu Pour Vous`,
    revenue_section1_p1: `LilaMaya transforme la programmation culturelle en flux de revenus vivant. Grâce à notre plateforme et nos partenariats, votre contenu peut générer des revenus chaque fois qu\'il est visionné, partagé ou rejoué sur les réseaux sociaux, votre site web ou la TV connectée.`,
    revenue_section1_p2: `Nous nous occupons de l\'aspect commercial en arrière-plan : gestion publicitaire, paiements et informations sur le public. Vous recevez des rapports clairs, des résultats prévisibles et une compréhension plus approfondie de qui est votre public, afin de pouvoir établir des liens plus solides avec lui.`,
    
    revenue_section2_title: `Streaming Financé par la Publicité (AVOD)`,
    revenue_section2_p1: `Tout comme les grands réseaux en ligne, vos diffusions peuvent comporter de courts placements publicitaires avant, pendant ou après l'émission. Ceux-ci sont appelés pre-rolls, mid-rolls et post-rolls, et ils sont insérés automatiquement — vous n avez rien à faire.`,
    revenue_section2_p2: `Chaque fois qu un spectateur regarde une publicité, vous gagnez des frais modestes. Sur des centaines ou des milliers de vues, cela devient un revenu passif — des revenus stables qui continuent de couler longtemps après l'événement en direct.`,
    revenue_section2_p3: `LilaMaya connecte vos streams à des réseaux publicitaires de confiance, garantissant que tout le contenu reste pertinent et approprié pour les publics culturels.`,
    revenue_section2_p4: `Vous recevrez des rapports de performance transparents montrant les vues, le taux de remplissage publicitaire et les gains totaux — pas de jargon, juste des chiffres clairs.`,
    
    revenue_section3_title: `Parrainages et Partenariats Locaux`,
    revenue_section3_p1: `Les organisations communautaires prospèrent grâce aux relations — et les sponsors veulent de la visibilité dans des espaces significatifs. Nous vous aidons à concevoir des opportunités de parrainage personnalisées qui semblent naturelles dans votre programmation :`,
    revenue_section3_bullet1: `Mentions en milieu d'émission`,
    revenue_section3_bullet2: `Logos à l'écran`,
    revenue_section3_bullet3: `Génériques d'ouverture "Présenté par..."`,
    revenue_section3_bullet4: `Segments de marque liés aux missions culturelles ou éducatives`,
    revenue_section3_p2: `Les entreprises locales obtiennent une exposition authentique, tandis que votre organisation construit un soutien stable et récurrent.`,
    revenue_section3_p3: `Chaque partenariat renforce les liens entre votre mission culturelle et votre économie régionale.`,
    
    revenue_section4_title: `Événements Payants et Abonnements`,
    revenue_section4_p1: `Tous les streams n ont pas besoin d'être gratuits. Avec LilaMaya, vous pouvez facilement configurer un accès pay-per-view pour des concerts spéciaux, des ateliers ou des premières — ou offrir des abonnements mensuels incluant un visionnage sans publicité et du contenu exclusif.`,
    revenue_section4_p2: `Ces modèles créent des revenus récurrents prévisibles qui complètent les subventions et les ventes de billets, fournissant une base fiable pour la programmation et le personnel.`,
    revenue_section4_p3: `Les spectateurs sont heureux de contribuer lorsqu ils voient leur argent soutenir la créativité et la communauté.`,
    
    revenue_section5_title: `Co-Productions et Droits Partagés`,
    revenue_section5_p1: `Les partenariats sont puissants — surtout lorsque tout le monde en bénéficie. Nous vous aidons à négocier des arrangements de co-production avec des festivals, des institutions culturelles et des artistes invités.`,
    revenue_section5_p2: `En partageant les droits de streaming et VOD, vous pouvez prolonger la durée de vie de vos événements tout en partageant les profits équitablement.`,
    revenue_section5_p3: `Ces collaborations élargissent votre catalogue, attirent des sponsors et créent plus d'opportunités pour que vos artistes locaux soient vus au-delà de leurs frontières.`,
    
    revenue_section6_title: `Subventions, Inclusion et Financement RSE`,
    revenue_section6_p1: `L accès numérique, l'inclusion et la formation créative sont désormais des critères de financement clés en Europe. Avec le modèle de LilaMaya, votre salle peut démontrer un impact mesurable : accès accru, participation communautaire et données d'audience.`,
    revenue_section6_p2: `Cela vous rend plus compétitif pour le financement public et privé — des conseils des arts nationaux aux programmes de l UE comme Europe Créative ou FEDER.`,
    revenue_section6_p3: `Nous fournissons des conseils, des rapports de données et des modèles pour aider à intégrer la programmation numérique dans vos propositions de subventions et RSE, augmentant vos chances de succès.`,
    
    revenue_section7_title: `Merchandising et Ventes Directes aux Fans`,
    revenue_section7_p1: `Nous facilitons la vente directe via votre stream. Les spectateurs peuvent acheter de l'artisanat local, des livres, de la musique ou des marchandises de marque en un seul clic pendant vos événements en direct.`,
    revenue_section7_p2: `Ces intégrations transforment les spectateurs en mécènes et fournissent des retours immédiats et traçables pour les artistes et artisans.`,
    revenue_section7_p3: `Vous pouvez même diffuser des mentions dans le stream ou des moments produits annoncés par l hôte — simple, engageant et authentique à votre contenu.`,
    
    revenue_section8_title: `Simplifier la Chaîne de Revenus Numériques`,
    revenue_section8_p1: `Le monde de la publicité et de la distribution en ligne fonctionne sur un réseau de plateformes, DSP (Demand-Side Platforms), SSP (Supply-Side Platforms) et modèles de tarification basés sur le CPM. Vous n\'avez pas à vous en soucier.`,
    revenue_section8_p2: `LilaMaya gère ces relations pour vous et s\'assure que votre contenu est placé dans les bons environnements pour la visibilité et les revenus.`,
    revenue_section8_p3: `Nous mesurons les performances en termes simples et significatifs : combien de personnes ont regardé, comment votre contenu a performé et combien de revenus il a générés. Chaque cycle se termine par un résumé clair et facile à lire.`,
    revenue_section8_conclusion: `Pas de tableaux de bord déroutants. Pas de frais cachés. Juste de la transparence et de la croissance.`,
    
    revenue_cta_title: `Prêt à transformer votre contenu culturel en revenus durables ?`,
    revenue_cta_description: `Découvrez comment LilaMaya peut débloquer de nouvelles sources de revenus pour votre organisation.`,
    
    // Growth page
    growth_hero_title: `D\'une scène à un réseau culturel partagé`,
    growth_hero_subtitle: `Lorsqu\'une salle locale, une association culturelle ou une organisation rejoint LilaMaya, elle ne commence pas seulement à diffuser — elle devient partie d\'une communauté connectée et collaborative.`,
    growth_hero_description: `Chaque diffusion renforce la visibilité de l\'artiste, de l\'organisation et de la ville qu\'elle représente. Ensemble, ils forment un nouveau réseau culturel : un circuit vivant de créativité qui traverse les frontières, les langues et les générations.`,
    growth_hero_mission: `Nous existons pour faire de chaque événement culturel une partie de quelque chose de plus grand, quelque chose qui peut être vu, partagé et valorisé bien au-delà de la salle où il se déroule.`,
    
    growth_capabilities_title: `Croissance et Visibilité du Réseau`,
    growth_cap1_title: `Promotion Croisée`,
    growth_cap1_desc: `Partagez la visibilité avec d'autres organisations partenaires à travers le réseau`,
    growth_cap2_title: `Ambassadeurs Artistiques`,
    growth_cap2_desc: `Les artistes invités deviennent des ambassadeurs de votre salle`,
    growth_cap3_title: `Contenu Éducatif`,
    growth_cap3_desc: `Créez des bibliothèques de replay de masterclasses et ateliers`,
    growth_cap4_title: `Analyses et Données`,
    growth_cap4_desc: `Rapports visuels clairs pour sponsors et organismes de financement`,
    growth_cap5_title: `Développement des Compétences`,
    growth_cap5_desc: `Formation pratique en streaming et production pour votre équipe`,
    growth_cap6_title: `Échange Transfrontalier`,
    growth_cap6_desc: `Co-diffusions internationales et programmation bilingue`,
    
    growth_section1_title: `Visibilité Partagée Grâce à la Promotion Croisée`,
    growth_section1_p1: `La culture devient plus forte lorsqu elle est partagée. Grâce au système de programmation partagée de LilaMaya, les organisations partenaires peuvent promouvoir mutuellement leurs événements.`,
    growth_section1_p2: `Un concert à Porto apparaît aux côtés d'une représentation théâtrale à Lyon ; une lecture de poésie à Bruxelles peut présenter un film de danse de Lisbonne.`,
    growth_section1_p3: `Cette rotation d'événements en vedette augmente la visibilité et l'audience pour tous, transformant ce qui était autrefois des organisations isolées en un réseau mutuellement renforçant — et multipliant le bassin d'audience pour les parrainages et les revenus publicitaires.`,
    
    growth_section2_title: `Chaque Artiste Invité Devient un Ambassadeur`,
    growth_section2_p1: `Lorsque des artistes invités se produisent dans votre salle, ils repartent non seulement avec des applaudissements mais avec des enregistrements de haute qualité de leur performance.`,
    growth_section2_p2: `Ils les partagent sur leurs propres plateformes — en identifiant votre salle, votre ville, votre festival — créant une boucle de marketing gratuit et organique. Chaque artiste devient un ambassadeur de votre organisation, attirant l'attention, les visiteurs et les collaborateurs potentiels du monde entier.`,
    
    growth_section3_title: `Valeur Éducative Qui Dure Au-Delà de l Événement`,
    growth_section3_p1: `Les performances s'estompent — la connaissance perdure. LilaMaya aide les partenaires à créer des bibliothèques de replay d'ateliers, de masterclasses et de discussions en coulisses.`,
    growth_section3_p2: `Ces packages éducatifs peuvent être monétisés via un accès par abonnement ou concédés sous licence aux écoles locales, conservatoires et universités. C'est un moyen de prolonger la durée de vie de votre programmation culturelle — et d'établir votre organisation comme un centre d'apprentissage continu et de développement professionnel.`,
    
    growth_section4_title: `Couverture de Festivals et Événements : Diffuser la Culture à Grande Échelle`,
    growth_section4_p1: `Lorsque des festivals régionaux et des organisations culturelles rejoignent le réseau, LilaMaya fournit une couverture multi-caméras, du streaming et de la distribution — les positionnant comme mini-diffuseurs au sein de leurs communautés.`,
    growth_section4_p2: `Chaque festival gagne sa propre scène numérique tout en contribuant du contenu au réseau plus large — ouvrant des possibilités de droits de distribution, de ventes de replay et de visibilité internationale.`,
    
    growth_section5_title: `Analyses Qui Racontent Votre Histoire`,
    growth_section5_p1: `Dans le paysage moderne du financement, les données équivalent à la crédibilité. LilaMaya fournit à chaque partenaire des rapports clairs et visuels détaillant la portée de l'audience, les niveaux d'engagement, le temps de visionnage, les revenus publicitaires et les répartitions géographiques.`,
    growth_section5_p2: `Ces informations sont inestimables pour les sponsors, les municipalités et les conseils des arts qui veulent voir un impact mesurable. Vous saurez qui regarde, d'où, et comment votre contenu performe — en chiffres réels qui renforcent votre prochaine proposition de financement.`,
    
    growth_section6_title: `Construire l Indépendance Culturelle Grâce aux Compétences`,
    growth_section6_p1: `Chaque partenaire LilaMaya acquiert des compétences pratiques en médias numériques. Nous formons le personnel et les bénévoles aux bases du streaming, aux techniques de production et à la planification de contenu — créant une autosuffisance à long terme et une confiance créative.`,
    growth_section6_p2: `Avec le temps, votre équipe devient non seulement une salle, mais un producteur culturel compétent en médias, capable de maintenir des opérations numériques de manière indépendante.`,
    
    growth_section7_title: `Distribution Partagée et Chaînes FAST Culturelles`,
    growth_section7_p1: `Le meilleur de la programmation de votre réseau ne disparaît pas après sa diffusion — il est organisé en chaînes FAST thématiques (TV gratuite financée par la publicité) et en vitrines en ligne.`,
    growth_section7_p2: `Ces chaînes attirent l'attention régionale et nationale sur les talents locaux et agrègent des chiffres d'audience suffisamment importants pour attirer des sponsors nationaux et des partenaires culturels. Pour le public, cela ressemble à une chaîne culturelle 24/7 ; pour les partenaires, c'est un projecteur qui continue de briller.`,
    
    growth_section8_title: `Échange Culturel Transfrontalier`,
    growth_section8_p1: `La culture ne connaît pas de frontières — et notre réseau non plus. LilaMaya facilite les co-diffusions entre salles partenaires dans différents pays, encourageant la programmation bilingue et la collaboration interculturelle.`,
    growth_section8_p2: `Ces initiatives sont éligibles pour Europe Créative et le financement transnational, tout en élargissant les audiences linguistiquement et géographiquement.`,
    growth_section8_p3: `Imaginez une soirée jazz franco-portugaise, ou un festival de courts métrages belge diffusé depuis Paris — ces connexions transforment la créativité régionale en échange continental.`,
    
    growth_section9_title: `Durabilité et Impact Communautaire`,
    growth_section9_p1: `Les événements hybrides — en partie en personne, en partie numériques — réduisent considérablement les émissions de voyage tout en augmentant l'accessibilité. LilaMaya aide les partenaires à mesurer et signaler leur empreinte environnementale, facilitant l'alignement avec les mandats de durabilité et les objectifs RSE municipaux.`,
    growth_section9_p2: `Le résultat est un modèle culturel moderne : inclusif, durable et tourné vers l'avenir.`,
    growth_section9_p3: `En même temps, une visibilité croissante apporte des avantages concrets — plus de visiteurs, plus de reconnaissance et des économies locales plus fortes. Le streaming culturel stimule le tourisme, l hôtellerie et les marchés artisanaux, renvoyant de la valeur à la communauté qui vous soutient.`,
    
    growth_cta_title: `Prêt à rejoindre un réseau culturel en croissance ?`,
    growth_cta_description: `Découvrez comment LilaMaya peut amplifier votre visibilité et connecter votre organisation à une communauté mondiale.`,
    
    // How It Works page
    how_hero_title: `Du Premier Contact à la Première Diffusion`,
    how_hero_subtitle: `LilaMaya a été conçu pour rendre le chemin de la première conversation à votre premier live stream simple, guidé et sans stress.`,
    how_hero_description: `Chaque étape est soutenue par notre équipe afin que tout le monde puisse se sentir en confiance pour passer en direct.`,
    
    how_step1_title: `Découverte et Consultation`,
    how_step1_desc: `Nous commençons par comprendre vos objectifs, votre espace et votre public lors d'un appel de consultation amical.`,
    how_step2_title: `Revue du Site et Plan d Installation`,
    how_step2_desc: `Nous effectuons une revue simple sur site ou à distance pour comprendre l'acoustique, l'éclairage et la connectivité Internet.`,
    how_step3_title: `Installation et Intégration du Système`,
    how_step3_desc: `Nos techniciens installent et configurent votre système — incluant caméras PTZ ou 4K, microphones et logiciel de contrôle.`,
    how_step4_title: `Accès et Formation`,
    how_step4_desc: `Chaque organisation reçoit un accès sécurisé au Portail LilaMaya — une plateforme simple et intuitive pour démarrer les diffusions.`,
    how_step5_title: `Passage en Direct`,
    how_step5_desc: `Votre première diffusion est assistée par un producteur LilaMaya pour garantir que tout se déroule parfaitement.`,
    how_step6_title: `Support Technique Continu`,
    how_step6_desc: `Nous fournissons une maintenance à distance, des mises à jour et un dépannage — rapidement et sans perturbation.`,
    how_step7_title: `Support Créatif et de Programmation (Optionnel)`,
    how_step7_desc: `Notre équipe créative peut aider avec de nouvelles idées d'émissions, la planification de contenu et la formation des animateurs.`,
    how_step8_title: `Revues de Revenus et de Performance`,
    how_step8_desc: `Nous nous réunissons périodiquement pour examiner vos données de performance et résultats de revenus.`,
    how_step9_title: `Intégration Communautaire et Réseau`,
    how_step9_desc: `Vos événements peuvent être mis en vedette sur des chaînes culturelles partagées et promus de manière croisée avec des organisations partenaires.`,
    how_step10_title: `Croissance Continue et Support à Long Terme`,
    how_step10_desc: `Au fil du temps, votre équipe développe les compétences pour gérer des productions complètes de manière indépendante.`,
    
    how_expect: `Ce à quoi vous pouvez vous attendre :`,
    
    how_detail1_title: `1. Découverte et Consultation`,
    how_detail1_p1: `Nous commençons par un appel de consultation amical où vous nous parlez de votre salle, de votre programmation et de votre communauté.`,
    how_detail1_p2: `Nous traduisons vos ambitions créatives en un plan numérique réaliste et évolutif qui correspond à votre budget et à votre niveau de confort technique.`,
    how_detail1_bullet1: `Un aperçu clair de la façon dont le streaming pourrait fonctionner pour votre organisation`,
    how_detail1_bullet2: `Discussion honnête sur l'équipement ou le soutien que vous pourriez déjà avoir`,
    how_detail1_bullet3: `Un aperçu personnalisé des prochaines étapes`,
    how_detail1_bullet4: `Pas de jargon. Pas de pression. Juste de la clarté sur la façon de rendre votre travail visible au monde.`,
    
    how_detail2_title: `2. Revue du Site et Plan d Installation`,
    how_detail2_p1: `Nous effectuons une revue simple sur site ou à distance pour comprendre l'acoustique, l'éclairage et la connectivité Internet.`,
    how_detail2_p2: `À partir de là, nous préparons un plan d'installation concis montrant ce qui sera installé, comment cela s'intègre dans votre espace existant et à quoi ressemble le calendrier.`,
    how_detail2_bullet1: `Recommandations pour le placement idéal des caméras et la configuration audio`,
    how_detail2_bullet2: `Suggestions pour optimiser votre équipement actuel`,
    how_detail2_bullet3: `Un calendrier proposé pour l'installation et la formation`,
    
    how_detail3_title: `3. Installation et Intégration du Système`,
    how_detail3_p1: `Nos techniciens installent et configurent votre système — incluant généralement des caméras PTZ ou 4K, des microphones et un logiciel de contrôle.`,
    how_detail3_p2: `Dans la mesure du possible, nous réutilisons et améliorons ce que vous possédez déjà.`,
    how_detail3_p3: `Chaque configuration est testée en direct pour garantir un fonctionnement fluide dès le premier jour.`,
    how_detail3_bullet1: `Installation professionnelle adaptée à votre espace`,
    how_detail3_bullet2: `Éclairage prédéfini, angles de caméra et modèles graphiques`,
    how_detail3_bullet3: `Une démonstration rapide en personne avant notre départ`,
    how_detail3_bullet4: `En quelques jours, votre salle est prête à passer en direct avec la qualité d'un studio professionnel.`,
    
    how_ongoing_title: `Support Continu et Croissance`,
    how_ongoing_p1: `Après votre première diffusion, nous restons à vos côtés. De la maintenance technique aux revues créatives, de l'intégration réseau aux rapports de performance — LilaMaya est votre partenaire à long terme.`,
    how_ongoing_p2: `Au fil du temps, votre équipe gagne en confiance, en capacité et en indépendance, tout en ayant toujours accès à notre soutien créatif et technique. Vous construisez des audiences, renforcez les partenariats locaux et créez un héritage numérique permanent pour la culture de votre ville.`,
    
    how_cta_title: `Prêt à commencer votre parcours de diffusion ?`,
    how_cta_description: `Contactez-nous pour découvrir comment votre organisation peut obtenir une consultation et un plan d'installation personnalisés.`,
    
    // About page
    about_hero_title: `À Propos De LilaMaya`,
    about_hero_subtitle: `Raviver un internet de plus en plus mort. Récupérer la technologie pour la culture, la créativité et la connexion humaine.`,
    about_hero_p1: `LilaMaya est né d\'une conviction simple : qu\'internet était destiné à rapprocher les gens, pas à les éloigner.`,
    about_hero_p2: `Nous venons du monde du spectacle vivant et des arts communautaires, et nous avons vu ce qui manquait — un moyen pour la culture locale de voyager au-delà des frontières, des langues et des fuseaux horaires sans perdre son humanité. Notre objectif est de ramener la technologie à son but originel : connecter les gens, partager des histoires et susciter des rencontres dans la vie réelle.`,
    
    about_what_title: `Ce Que Nous Faisons`,
    about_what_p1: `LilaMaya aide les salles, associations culturelles et organisations à utiliser les outils numériques pour amplifier ce qu\'elles font déjà de mieux — créer des expériences partagées.`,
    about_what_p2: `Nous concevons des systèmes de diffusion en direct et des formats créatifs qui rendent les performances, ateliers et événements communautaires visibles à travers le monde tout en ramenant les publics dans les espaces physiques.`,
    about_what_p3: `Chaque diffusion devient à la fois un rassemblement en ligne et une invitation — une porte ouverte pour découvrir les artistes, festivals et vie culturelle d\'une ville. En même temps, nous aidons les organisations à générer des revenus durables à partir de leurs diffusions, garantissant que la culture puisse prospérer non seulement artistiquement, mais aussi économiquement.`,
    
    about_why_title: `Pourquoi Nous Existons`,
    about_why_p1: `Internet était autrefois un lieu de découverte — plein d\'expérimentation, d\'art et d\'émerveillement partagé. Avec le temps, il est devenu fragmenté, hyper-commercialisé et de plus en plus déconnecté des personnes qui créent la vraie culture.`,
    about_why_p2: `LilaMaya existe pour raviver cet esprit de connexion — pour nous rappeler que les outils numériques peuvent unir plutôt que diviser, que la diffusion en direct peut être intime plutôt qu\'impersonnelle, et que la technologie peut servir l\'art au lieu de l\'inverse.`,
    
    about_philosophy_title: `Notre Philosophie`,
    about_philosophy_1_title: `La culture d\'abord.`,
    about_philosophy_1_desc: `La technologie doit amplifier la créativité humaine, pas la remplacer.`,
    about_philosophy_2_title: `L\'interactivité compte.`,
    about_philosophy_2_desc: `Même à distance, les publics peuvent participer, pas seulement regarder.`,
    about_philosophy_3_title: `Racines locales, portée mondiale.`,
    about_philosophy_3_desc: `Chaque diffusion doit célébrer d\'où elle vient — tout en ouvrant des portes vers le monde.`,
    about_philosophy_4_title: `Juste valeur pour la créativité.`,
    about_philosophy_4_desc: `Les artistes, salles et travailleurs culturels méritent de gagner leur vie de leur travail.`,
    about_philosophy_5_title: `Numérique avec un but.`,
    about_philosophy_5_desc: `Chaque diffusion doit donner envie aux gens de se rencontrer, de partager et de vivre l\'art ensemble à nouveau — dans la vie réelle.`,
    
    about_vision_title: `Notre Vision`,
    about_vision_p1: `Nous imaginons un paysage numérique qui se sent à nouveau vivant —`,
    about_vision_p2: `où un concert à Lisbonne peut inspirer un spectateur à Tokyo, où un musée à Marseille peut accueillir une conversation avec des artistes à São Paulo, et où les publics se sentent connectés, curieux et partie de quelque chose de plus grand.`,
    about_vision_p3: `LilaMaya n\'essaie pas de rendre internet plus grand — nous essayons de le rendre plus humain.`,
    about_vision_p4: `Nous croyons que la culture nous connecte.`,
    about_vision_p5: `Notre mission est de s\'assurer que cette connexion ne s\'estompe jamais — en ligne ou hors ligne.`,
    
    about_careers_title: `Carrières et Collaboration`,
    about_careers_p1: `LilaMaya est un réseau croissant de producteurs, technologues, artistes et bâtisseurs de communautés travaillant ensemble pour réimaginer ce que le spectacle vivant et la culture numérique peuvent être.`,
    about_careers_p2: `Nous recherchons toujours des personnes qui partagent nos valeurs — des personnes qui croient que la technologie doit servir la créativité, que la culture appartient à tous et que la connexion compte toujours.`,
    about_careers_p3: `Si vous êtes passionné par l\'art, la diffusion, le design ou l\'innovation culturelle, contactez-nous — il y a toujours de la place sur notre scène.`,
    about_careers_button: `Travaillez Avec Nous`,
    
    // Contact page
    contact_hero_title: `Contactez-Nous`,
    contact_hero_subtitle: `Parlons-En`,
    contact_hero_description: `Que vous soyez une salle, une association culturelle ou une organisation intéressée par la diffusion en direct, nous sommes là pour vous aider. Contactez-nous pour découvrir comment LilaMaya peut transformer votre espace en un studio de diffusion.`,
    
    contact_form_title: `Envoyez-Nous Un Message`,
    contact_name_label: `Nom`,
    contact_email_label: `Email`,
    contact_organization_label: `Organisation (Optionnel)`,
    contact_message_label: `Message`,
    contact_captcha_label: `Vérification`,
    contact_captcha_error: `Réponse CAPTCHA incorrecte. Veuillez réessayer.`,
    contact_submit_button: `Envoyer Le Message`,
    contact_success: `Merci ! Votre message a été envoyé avec succès. Nous vous répondrons bientôt.`,
    
    contact_info_title: `Où Vous Pouvez Nous Trouver`,
    contact_info_subtitle: `Parlons-en`,
    
    contact_response_title: `Temps De Réponse`,
    contact_response_description: `Nous nous efforçons de répondre à toutes les demandes dans les 48 heures. Pour les demandes urgentes, veuillez l'indiquer dans votre message.`,
    contact_schedule_title: `Planifiez Une Découverte`,
    contact_schedule_description: `Réservez un créneau pour découvrir comment LilaMaya peut transformer votre espace en un studio de diffusion.`,
    contact_or_message: `Ou Envoyez-Nous Un Message`,
    
    // Legal page
    legal_title: `Mentions Légales`,
    legal_publisher_title: `Propriétaire et Directeur de la Publication`,
    legal_owner_name: `Daniel Garlington`,
    legal_owner_description: `Créateur du projet LilaMaya (en phase de pré-immatriculation)`,
    legal_email: `Email : info@lilamaya.org`,
    legal_address: `Adresse postale disponible sur demande auprès de l’hébergeur.`,
    legal_hosting_title: `Hébergeur`,
    legal_hosting_name: `Vercel Inc.`,
    legal_hosting_address: `440 N Barranca Ave #4133, Covina, CA 91723, USA`,
    legal_initiative_note: `LilaMaya est une initiative culturelle et médiatique numérique indépendante basée en France, actuellement en phase de pré-immatriculation.`,
    legal_intellectual_title: `Propriété Intellectuelle`,
    legal_intellectual_content: `L\'ensemble du contenu de ce site (textes, images, vidéos, logos) est la propriété exclusive de LilaMaya. Toute reproduction, distribution ou utilisation sans autorisation préalable est strictement interdite.`,
    legal_data_title: `Données Personnelles`,
    legal_data_content: `Les informations collectées via le formulaire de contact sont utilisées uniquement pour répondre à vos demandes. Conformément au RGPD, vous disposez d\'un droit d\'accès, de rectification et de suppression de vos données. Pour exercer ces droits, contactez-nous à info@lilamaya.org.`,
    
    // Footer
    footer_tagline: `Paris`,
    footer_copyright: `© 2025 LilaMaya Productions`,
    footer_legal_notice: `Mentions Légales`,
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
    hero_description: 'Boundless venues, global communities: creation, connection, and monetisation — all in one ecosystem.',
    hero_tagline: 'Extend your organisation beyond its walls with interactive live events that bring more people through your front door.',
    
    // Transformation section
    transformation_headline: 'Reach global audiences. Grow your local impact.',
    transformation_description: 'With turnkey multi-camera production and intuitive tools, we help you connect to new audiences. Through interactive live events, we bring fresh visitors to your venue and help your cultural space thrive online and in person.',
    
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
    capability5_description: 'Our unified dashboard provides insights into audience behaviour, engagement patterns, ad performance, and subscription growth. We translate this data into actionable insight: what formats work, which artists attract viewers, and when audiences engage most.',
    
    // Production page
    production_hero_title: 'One click to take your stage to the world',
    production_hero_subtitle: 'LilaMaya equips venues, cultural associations, and theatres with the same visual impact once reserved for national broadcasters — but designed to work with the smallest possible budget and minimal staff.',
    production_hero_description: 'Upgrade, don\'t rebuild. We assess your current tech and turn it into a scalable multi-camera system that can evolve from a single camera to a complete automated studio.',
    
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
    
    production_section2_title: 'Remote and Assisted Production',    production_section2_p1: 'Not every organisation has a technical team, which is exactly why LilaMaya is built for remote operation. Our network of producers can log into your system from anywhere, monitor your feeds, switch cameras, balance audio, and manage overlays. Your team can focus on the performance while we take care of the broadcast.',
    production_section2_p2: 'If you prefer to run things yourself, automated presets handle camera cues and transitions. Your show can almost run on its own.',
    production_section2_p3: 'The result is broadcast-quality production with little to no on-site technical staff required.',
    
    production_section3_title: 'Subtitles, Dubbing & Accessibility',
    production_section3_p1: 'LilaMaya’s ecosystem includes optional multi-language subtitling and dubbing tools. We can automatically generate subtitles or record voice-over translations, allowing your performances and educational content to reach new audiences and partner institutions across regions and languages. This not only widens your reach but strengthens eligibility for cultural exchange and inclusion funding.',
    
    production_section4_title: 'Custom Presets & Secure Cloud Access',
    production_section4_p1: 'Every partner venue receives a dedicated login and personalised control panel, designed for simplicity and security. Each show comes pre-loaded with branded overlays, camera layouts, and lighting presets — all stored in the cloud. To go live, your team simply logs in, selects the preset, and click broadcast.',
    production_section4_p2: 'In under a minute, your venue is transmitting TV-quality content to your website, social channels, or OTT networks — seamlessly, reliably, and without technical barriers.',
    
    production_cta_title: 'Ready to transform your venue into a broadcast studio?',
    production_cta_description: 'Discover how LilaMaya can equip your space with professional production power — without the complexity or cost.',
    
    // CTA section
    cta_headline: 'Ready to open your space to the world?',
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
    
    // Engagement page
    engagement_hero_title: 'From a single stage to a connected world',
    engagement_hero_subtitle: 'Every performance, exhibition, or community event deserves an audience that goes beyond the walls of a venue.',
    engagement_hero_description: 'LilaMaya transforms local culture into a global experience — helping communities share their creativity across screens, continents, and generations. Our mission is to help small venues and associations extend their reach, strengthen their identity, and bring more people — both online and in person — into their orbit.',
    
    engagement_capabilities_title: 'Community Engagement & Growth',
    engagement_cap1_title: 'Global Reach',
    engagement_cap1_desc: 'Broadcast to web, mobile, connected TV, and social platforms simultaneously',
    engagement_cap2_title: 'Interactive Audiences',
    engagement_cap2_desc: 'Live chat, polls, and Q&A transform viewers into participants',
    engagement_cap3_title: 'Living Community',
    engagement_cap3_desc: 'Build a network of supporters, fans, and patrons who care about your story',
    engagement_cap4_title: 'Artist Spotlights',
    engagement_cap4_desc: 'Celebrate local creators with professional-quality exposure',
    engagement_cap5_title: 'Cultural Archive',
    engagement_cap5_desc: 'Build a searchable digital library of performances and exhibitions',
    engagement_cap6_title: 'Community Impact',
    engagement_cap6_desc: 'Broadcast local initiatives to strengthen relationships with sponsors and funders',
    
    engagement_section1_title: 'Local Stories with Global Reach',
    engagement_section1_p1: 'Your next performance could be seen not only by the people in your town, but also by families abroad, tourists planning their next trip, or former residents reconnecting from afar.',
    engagement_section1_p2: 'LilaMaya\'s broadcast ecosystem brings local stages to global audiences — without needing national TV networks or complex infrastructure. Your content can be:',
    engagement_section1_bullet1: 'Streamed live to your website and social channels',
    engagement_section1_bullet2: 'Distributed across CTV (Connected TV) platforms — the same space where audiences already watch Netflix, Amazon, or YouTube',
    engagement_section1_bullet3: 'Published as short-form clips for Instagram, TikTok, or Facebook',
    engagement_section1_bullet4: 'Multi-streamed to several destinations at once',
    engagement_section1_bullet5: 'Or embedded directly into your own site as a custom player branded for your venue',
    engagement_section1_conclusion: 'Each performance becomes a digital calling card — a gateway for discovery and connection.',
    
    engagement_section2_title: 'Interactive Audiences, Living Communities',
    engagement_section2_p1: 'With LilaMaya, viewers don\'t just watch — they participate. Integrated live chat, polls, and audience Q&A tools transform your broadcasts into interactive, communal experiences.',
    engagement_section2_p2: 'Viewers can react in real time, vote for encores, or send virtual applause — and these interactions build a sense of belonging that transcends physical distance.',
    engagement_section2_p3: 'Over time, your digital audience becomes an extension of your local community: a network of supporters, fans, and patrons who care about your story.',
    
    engagement_section3_title: 'Spotlighting the Artists & Artisans Behind the Scenes',
    engagement_section3_p1: 'Every town, region, or cultural association has its own creative heroes — the painters, dancers, musicians, and craftspeople who keep local culture alive. Through regular "Artist of the Week" and "Community Spotlight" segments, LilaMaya helps partners celebrate those voices, offering them professional-quality exposure and giving audiences new ways to connect with the people behind the art.',
    engagement_section3_p2: 'These recurring features enrich your programming and demonstrate cultural inclusion, making your organisation more visible to sponsors and funders.',
    
    engagement_section4_title: 'Showcasing Community Projects & Initiatives',
    engagement_section4_p1: 'Culture doesn\'t exist in isolation — it reflects the life of a community. That\'s why we support partners in broadcasting local initiatives: sustainability projects, educational programs, heritage preservation efforts, and social inclusion campaigns.',
    engagement_section4_p2: 'Each broadcast strengthens your public image and builds stronger relationships with municipalities, regional councils, and sponsors who want to support cultural impact.',
    engagement_section4_p3: 'When a community sees itself on screen, pride and participation grow.',
    
    engagement_section5_title: 'Preserving the Present for the Future',
    engagement_section5_p1: 'Every LilaMaya partner automatically builds a digital cultural archive — a searchable, organised library of performances, talks, and exhibitions. These archives become invaluable tools for researchers, educators, and funding bodies, while preserving your organisation\'s history for future generations.',
    engagement_section5_p2: 'They turn today\'s live moments into tomorrow\'s heritage.',
    
    engagement_cta_title: 'Ready to transform your local community into a global network?',
    engagement_cta_description: 'Discover how LilaMaya can amplify your reach and deepen audience engagement.',
    
    // Revenue page
    revenue_hero_title: 'Turning cultural passion into sustainable income',
    revenue_hero_subtitle: 'For most cultural organisations, the digital economy feels like a maze.',
    revenue_hero_description: 'Ad networks, subscriptions, dashboards, sponsorship tiers, CPMs, SSPs, it\'s a lot to navigate. LilaMaya clears that path. We handle the complexity of monetisation so you can focus on your business, your audience and your community.',
    revenue_hero_mission: 'Our mission is simple: to make sure every broadcast, every clip, and every performance works for you — not just artistically, but economically.',
    
    revenue_capabilities_title: 'Multiple Revenue Streams',
    revenue_cap1_title: 'Ad-Supported Streaming',
    revenue_cap1_desc: 'Automatic passive income through integrated ad placements',
    revenue_cap2_title: 'Local Sponsorships',
    revenue_cap2_desc: 'Custom partnerships that strengthen community ties',
    revenue_cap3_title: 'Ticketed Events',
    revenue_cap3_desc: 'Pay-per-view and monthly subscriptions for exclusive content',
    revenue_cap4_title: 'Co-Productions',
    revenue_cap4_desc: 'Share streaming rights and profits with partners',
    revenue_cap5_title: 'Grants & Funding',
    revenue_cap5_desc: 'Data and reports to strengthen funding applications',
    revenue_cap6_title: 'Merchandising',
    revenue_cap6_desc: 'Direct-to-fan sales integrated into live streams',
    
    revenue_section1_title: 'Making Your Content Earn for You',
    revenue_section1_p1: 'LilaMaya turns cultural programming into a living revenue stream. Through our platform and partnerships, your content can generate income each time it is viewed, shared or replayed on social media, your website or connected TV.',
    revenue_section1_p2: 'We take care of the business side in the background: ad management, payments and audience insights. You receive clear reports, predictable results and a deeper understanding of who your audience is, so you can build stronger connections with them.',
    
    revenue_section2_title: 'Ad-Supported Streaming (AVOD)',
    revenue_section2_p1: 'Just like major online networks, your broadcasts can carry short ad placements before, during, or after the show. These are called pre-rolls, mid-rolls, and post-rolls, and they\'re inserted automatically — you don\'t have to do a thing.',
    revenue_section2_p2: 'Each time a viewer watches an ad, you earn a small fee. Over hundreds or thousands of views, this becomes passive income — steady revenue that keeps flowing long after the live event.',
    revenue_section2_p3: 'LilaMaya connects your streams to trusted advertising networks, ensuring all content remains relevant and appropriate for cultural audiences.',
    revenue_section2_p4: 'You\'ll receive transparent performance reports showing views, ad fill rate, and total earnings — no jargon, just clear numbers.',
    
    revenue_section3_title: 'Sponsorships & Local Partnerships',
    revenue_section3_p1: 'Community-based organisations thrive on relationships — and sponsors want visibility in meaningful spaces. We help you design custom sponsorship opportunities that feel natural within your programming:',
    revenue_section3_bullet1: 'Mid-show mentions',
    revenue_section3_bullet2: 'On-screen logos',
    revenue_section3_bullet3: '"Presented by..." opening credits',
    revenue_section3_bullet4: 'Branded segments linked to cultural or educational missions',
    revenue_section3_p2: 'Local businesses get authentic exposure, while your organisation builds stable, recurring support.',
    revenue_section3_p3: 'Every partnership strengthens ties between your cultural mission and your regional economy.',
    
    revenue_section4_title: 'Ticketed Events & Memberships',
    revenue_section4_p1: 'Not every stream needs to be free. With LilaMaya, you can easily set up pay-per-view access for special concerts, workshops, or premieres — or offer monthly subscriptions that include ad-free viewing and exclusive content.',
    revenue_section4_p2: 'These models create predictable recurring income that complements grants and ticket sales, providing a dependable base for programming and staff.',
    revenue_section4_p3: 'Viewers are happy to contribute when they see their money supporting creativity and community.',
    
    revenue_section5_title: 'Co-Productions & Shared Rights',
    revenue_section5_p1: 'Partnerships are powerful — especially when everyone benefits. We help you negotiate co-production arrangements with festivals, cultural institutions, and visiting artists.',
    revenue_section5_p2: 'By sharing streaming and VOD rights, you can extend the lifespan of your events while splitting profits fairly.',
    revenue_section5_p3: 'These collaborations grow your catalogue, attract sponsors, and create more opportunities for your local artists to be seen beyond their borders.',
    
    revenue_section6_title: 'Grants, Inclusion & CSR Funding',
    revenue_section6_p1: 'Digital access, inclusion, and creative training are now key funding criteria across Europe. With LilaMaya\'s model, your venue can demonstrate measurable impact: increased access, community participation, and audience data.',
    revenue_section6_p2: 'That makes you more competitive for public and private funding — from national arts councils to EU programs like Creative Europe or ERDF.',
    revenue_section6_p3: 'We provide guidance, data reports, and templates to help integrate digital programming into your grant and CSR proposals, increasing your chances of success.',
    
    revenue_section7_title: 'Merchandising & Direct-to-Fan Sales',
    revenue_section7_p1: 'We make it easy to sell directly through your stream. Viewers can purchase local crafts, books, music, or branded merchandise with a single click during your live events.',
    revenue_section7_p2: 'These integrations turn viewers into patrons and provide immediate, trackable returns for artists and artisans alike.',
    revenue_section7_p3: 'You can even run in-stream mentions or host-announced product moments — simple, engaging, and authentic to your content.',
    
    revenue_section8_title: 'Simplifying the Digital Revenue Chain',
    revenue_section8_p1: 'The online advertising and distribution world runs on a web of platforms, DSPs (Demand-Side Platforms), SSPs (Supply-Side Platforms), and CPM-based pricing models. You don\'t need to worry about any of that.',
    revenue_section8_p2: 'LilaMaya handles these relationships for you and makes sure your content is placed in the right environments for visibility and revenue.',
    revenue_section8_p3: 'We measure performance in simple, meaningful terms: how many people watched, how your content performed and how much income it generated. Each cycle ends with a clear, easy-to-read summary.',
    revenue_section8_conclusion: 'No confusing dashboards. No hidden fees. Just transparency and growth.',
    
    revenue_cta_title: 'Ready to transform your cultural content into sustainable revenue?',
    revenue_cta_description: 'Discover how LilaMaya can unlock new revenue streams for your organisation.',
    
    // Growth page
    growth_hero_title: 'From one stage to a shared cultural network',
    growth_hero_subtitle: 'When a local venue, cultural association, or organisation joins LilaMaya, it doesn\'t just start streaming — it becomes part of a connected, collaborative community.',
    growth_hero_description: 'Every broadcast strengthens the visibility of the artist, the organisation, and the city it represents. Together, they form a new cultural network: a living circuit of creativity that spans borders, languages, and generations.',
    growth_hero_mission: 'We exist to make every cultural event part of something bigger, something that can be seen, shared and valued far beyond the room it happens in.',
    
    growth_capabilities_title: 'Network Growth & Visibility',
    growth_cap1_title: 'Cross-Promotion',
    growth_cap1_desc: 'Share visibility with other partner organisations across the network',
    growth_cap2_title: 'Artist Ambassadors',
    growth_cap2_desc: 'Visiting artists become ambassadors for your venue',
    growth_cap3_title: 'Educational Content',
    growth_cap3_desc: 'Create replay libraries of masterclasses and workshops',
    growth_cap4_title: 'Analytics & Data',
    growth_cap4_desc: 'Clear visual reports for sponsors and funding bodies',
    growth_cap5_title: 'Skills Development',
    growth_cap5_desc: 'Practical training in streaming and production for your team',
    growth_cap6_title: 'Cross-Border Exchange',
    growth_cap6_desc: 'International co-streams and bilingual programming',
    
    growth_section1_title: 'Shared Visibility Through Cross-Promotion',
    growth_section1_p1: 'Culture grows stronger when it\'s shared. Through LilaMaya\'s shared scheduling system, partner organisations can cross-promote each other\'s events.',
    growth_section1_p2: 'A concert in Porto appears alongside a theatre performance in Lyon; a poetry reading in Brussels may introduce a dance film from Lisbon.',
    growth_section1_p3: 'This featured event rotation increases visibility and viewership for everyone, turning what were once isolated organisations into a mutually reinforcing network — and multiplying the audience pool for sponsorships and ad revenue.',
    
    growth_section2_title: 'Every Visiting Artist Becomes an Ambassador',
    growth_section2_p1: 'When visiting artists perform at your venue, they leave not only with applause but with high-quality recorded footage of their performance.',
    growth_section2_p2: 'They share it across their own platforms — tagging your venue, your city, your festival — creating a loop of free, organic marketing. Each artist becomes an ambassador for your organisation, drawing attention, visitors, and potential collaborators from across the world.',
    
    growth_section3_title: 'Educational Value That Lasts Beyond the Event',
    growth_section3_p1: 'Performances fade — knowledge endures. LilaMaya helps partners create replay libraries of workshops, masterclasses, and behind-the-scenes talks.',
    growth_section3_p2: 'These educational packages can be monetised through subscription access or licensed to local schools, conservatories, and universities. It\'s a way to extend the lifespan of your cultural programming — and to establish your organisation as a hub of ongoing learning and professional development.',
    
    growth_section4_title: 'Festival & Event Coverage: Broadcasting Culture at Scale',
    growth_section4_p1: 'When regional festivals and cultural organisations join the network, LilaMaya provides multi-camera coverage, streaming, and distribution — positioning them as mini broadcasters within their communities.',
    growth_section4_p2: 'Each festival gains its own digital stage while contributing content to the larger network — opening up possibilities for distribution rights, replay sales, and international visibility.',
    
    growth_section5_title: 'Analytics That Tell Your Story',
    growth_section5_p1: 'In the modern funding landscape, data equals credibility. LilaMaya provides every partner with clear, visual reports detailing audience reach, engagement levels, viewing time, ad revenue, and geographic breakdowns.',
    growth_section5_p2: 'These insights are invaluable for sponsors, municipalities, and arts councils who want to see measurable impact. You\'ll know who\'s watching, from where, and how your content performs — in real numbers that strengthen your next funding proposal.',
    
    growth_section6_title: 'Building Cultural Independence Through Skills',
    growth_section6_p1: 'Every LilaMaya partner gains practical digital media skills. We train staff and volunteers in streaming basics, production techniques, and content planning — creating long-term self-sufficiency and creative confidence.',
    growth_section6_p2: 'Over time, your team becomes not just a venue, but a media-savvy cultural producer, capable of sustaining digital operations independently.',
    
    growth_section7_title: 'Shared Distribution & Cultural FAST Channels',
    growth_section7_p1: 'The best of your network\'s programming doesn\'t disappear after it airs — it\'s curated into thematic FAST channels (Free Ad-Supported TV) and online showcases.',
    growth_section7_p2: 'These channels bring regional and national attention to local talent and aggregate audience numbers large enough to attract national sponsors and cultural partners. For the public, it feels like a 24/7 cultural channel; for partners, it\'s a spotlight that keeps shining.',
    
    growth_section8_title: 'Cross-Border Cultural Exchange',
    growth_section8_p1: 'Culture knows no borders — and neither does our network. LilaMaya facilitates co-streams between partner venues in different countries, encouraging bilingual programming and cross-cultural collaboration.',
    growth_section8_p2: 'These initiatives qualify for Creative Europe and transnational funding, while expanding audiences linguistically and geographically.',
    growth_section8_p3: 'Imagine a Franco-Portuguese jazz night, or a Belgian short-film festival streaming from Paris — these connections turn regional creativity into continental exchange.',
    
    growth_section9_title: 'Sustainability & Community Impact',
    growth_section9_p1: 'Hybrid events — part in-person, part digital — dramatically reduce travel emissions while increasing accessibility. LilaMaya helps partners measure and report their environmental footprint, making it easier to align with sustainability mandates and municipal CSR goals.',
    growth_section9_p2: 'The result is a modern cultural model: inclusive, sustainable, and future-facing.',
    growth_section9_p3: 'At the same time, growing visibility brings real-world benefits — more visitors, more recognition, and stronger local economies. Cultural streaming boosts tourism, hospitality, and artisan markets, feeding value back into the community that supports you.',
    
    growth_cta_title: 'Ready to join a growing cultural network?',
    growth_cta_description: 'Discover how LilaMaya can amplify your visibility and connect your organisation to a global community.',
    
    // How It Works page
    how_hero_title: 'From First Contact to First Broadcast',
    how_hero_subtitle: 'LilaMaya was designed to make the path from first conversation to your first live stream simple, guided, and stress-free.',
    how_hero_description: 'Every step is supported by our team so anyone can feel confident going live.',
    
    how_step1_title: 'Discovery & Consultation',
    how_step1_desc: 'We begin by understanding your goals, your space, and your audience through a friendly consultation call.',
    how_step2_title: 'Site Review & Setup Plan',
    how_step2_desc: 'We conduct a simple on-site or remote review to understand acoustics, lighting, and internet connectivity.',
    how_step3_title: 'Installation & System Integration',
    how_step3_desc: 'Our technicians install and configure your system — typically including PTZ or 4K cameras, microphones, and control software.',
    how_step4_title: 'Access & Training',
    how_step4_desc: 'Each organisation receives a secure login to the LilaMaya Portal — a simple, intuitive platform to start broadcasts.',
    how_step5_title: 'Going Live',
    how_step5_desc: 'Your first stream is assisted by a LilaMaya producer to ensure everything runs perfectly.',
    how_step6_title: 'Ongoing Technical Support',
    how_step6_desc: 'We provide remote maintenance, updates, and troubleshooting — quickly and without disruption.',
    how_step7_title: 'Creative & Programming Support (Optional)',
    how_step7_desc: 'Our creative team can assist with new show ideas, content planning, and host training.',
    how_step8_title: 'Revenue & Performance Reviews',
    how_step8_desc: 'We meet periodically to review your performance data and revenue results.',
    how_step9_title: 'Community & Network Integration',
    how_step9_desc: 'Your events can be featured on shared cultural channels and cross-promoted with partner organisations.',
    how_step10_title: 'Continuous Growth & Long-Term Support',
    how_step10_desc: 'Over time, your team develops the skills to run full productions independently.',
    
    how_expect: 'What you can expect:',
    
    how_detail1_title: '1. Discovery & Consultation',
    how_detail1_p1: 'We begin with a friendly consultation call where you tell us about your venue, your programming, and your community.',
    how_detail1_p2: 'We translate your creative ambitions into a realistic, scalable digital plan that fits your budget and technical comfort level.',
    how_detail1_bullet1: 'A clear overview of how streaming could work for your organisation',
    how_detail1_bullet2: 'Honest discussion of what equipment or support you may already have',
    how_detail1_bullet3: 'A personalised outline of next steps',
    how_detail1_bullet4: 'No jargon. No pressure. Just clarity about how to make your work visible to the world.',
    
    how_detail2_title: '2. Site Review & Setup Plan',
    how_detail2_p1: 'We conduct a simple on-site or remote review to understand acoustics, lighting, and internet connectivity.',
    how_detail2_p2: 'From there, we prepare a concise setup plan showing what will be installed, how it fits within your existing space, and what the timeline looks like.',
    how_detail2_bullet1: 'Recommendations for ideal camera placement and audio setup',
    how_detail2_bullet2: 'Suggestions to optimise your current equipment',
    how_detail2_bullet3: 'A proposed schedule for installation and training',
    
    how_detail3_title: '3. Installation & System Integration',
    how_detail3_p1: 'Our technicians install and configure your system — typically including PTZ or 4K cameras, microphones, and control software.',
    how_detail3_p2: 'Where possible, we reuse and enhance what you already own.',
    how_detail3_p3: 'Every setup is tested live to ensure smooth operation from day one.',
    how_detail3_bullet1: 'Professional installation tailored to your space',
    how_detail3_bullet2: 'Pre-set lighting, camera angles, and graphic templates',
    how_detail3_bullet3: 'A quick in-person demonstration before we leave',
    how_detail3_bullet4: 'Within days, your venue is ready to go live with the quality of a professional studio.',
    
    how_ongoing_title: 'Ongoing Support & Growth',
    how_ongoing_p1: 'After your first broadcast, we stay by your side. From technical maintenance to creative reviews, from network integration to performance reports — LilaMaya is your long-term partner.',
    how_ongoing_p2: 'Over time, your team gains confidence, capacity, and independence, while always having access to our creative and technical support. You build audiences, strengthen local partnerships, and create a permanent digital legacy for your city\'s culture.',
    
    how_cta_title: 'Ready to start your broadcasting journey?',
    how_cta_description: 'Contact us to discover how your organisation can get a personalised consultation and setup plan.',
    
    // About page
    about_hero_title: 'About LilaMaya',
    about_hero_subtitle: 'Reviving an increasingly dead internet. Reclaiming technology for culture, creativity, and human connection.',
    about_hero_p1: 'LilaMaya was born from a simple belief: that the internet was meant to bring people closer, not push them apart.',
    about_hero_p2: 'We come from the world of live performance and community arts, and we saw what was missing — a way for local culture to travel across borders, languages, and time zones without losing its humanity. Our goal is to bring technology back to its original purpose: to connect people, share stories, and spark encounters in real life.',
    
    about_what_title: 'What We Do',
    about_what_p1: 'LilaMaya helps venues, cultural associations, and organisations use digital tools to amplify what they already do best — creating shared experiences.',
    about_what_p2: 'We design live-stream systems and creative formats that make performances, workshops, and community events visible across the world while still bringing audiences back into physical spaces.',
    about_what_p3: 'Each stream becomes both an online gathering and an invitation — an open door to discover a city\'s artists, festivals, and cultural life. At the same time, we help organisations generate sustainable revenue from their broadcasts, ensuring that culture can thrive not just artistically, but economically.',
    
    about_why_title: 'Why We Exist',
    about_why_p1: 'The internet used to be a place of discovery — full of experimentation, art, and shared wonder. Over time, it became fragmented, hyper-commercialised, and increasingly disconnected from the people who make real culture happen.',
    about_why_p2: 'LilaMaya exists to revive that spirit of connection — to remind us that digital tools can unite rather than divide, that livestreaming can be intimate rather than impersonal, and that technology can serve art instead of the other way around.',
    
    about_philosophy_title: 'Our Philosophy',
    about_philosophy_1_title: 'Culture first.',
    about_philosophy_1_desc: 'Technology should amplify human creativity, not replace it.',
    about_philosophy_2_title: 'Interactivity matters.',
    about_philosophy_2_desc: 'Even at a distance, audiences can participate, not just watch.',
    about_philosophy_3_title: 'Local roots, global reach.',
    about_philosophy_3_desc: 'Every broadcast should celebrate where it comes from — while opening doors to the world.',
    about_philosophy_4_title: 'Fair value for creativity.',
    about_philosophy_4_desc: 'Artists, venues, and cultural workers deserve to earn from their work.',
    about_philosophy_5_title: 'Digital with purpose.',
    about_philosophy_5_desc: 'Every stream should make people want to meet, share, and experience art together again — in real life.',
    
    about_vision_title: 'Our Vision',
    about_vision_p1: 'We imagine a digital landscape that feels alive again —',
    about_vision_p2: 'where a concert in Lisbon can inspire a viewer in Tokyo, where a museum in Marseille can host a conversation with artists in São Paulo, and where audiences feel connected, curious, and part of something larger.',
    about_vision_p3: 'LilaMaya isn\'t trying to make the internet bigger — we\'re trying to make it more human.',
    about_vision_p4: 'We believe culture connects us.',
    about_vision_p5: 'Our mission is to make sure that connection never fades — online or off.',
    
    about_careers_title: 'Careers & Collaboration',
    about_careers_p1: 'LilaMaya is a growing network of producers, technologists, artists, and community builders working together to reimagine what live performance and digital culture can be.',
    about_careers_p2: 'We\'re always looking for people who share our values — people who believe technology should serve creativity, that culture belongs to everyone, and that connection still matters.',
    about_careers_p3: 'If you\'re passionate about art, streaming, design, or cultural innovation, reach out — there\'s always room on our stage.',
    about_careers_button: 'Work With Us',
    
    // Contact page
    contact_hero_title: 'Contact Us',
    contact_hero_subtitle: 'Let\'s Talk',
    contact_hero_description: 'Whether you\'re a venue, cultural association, or organisation interested in live streaming, we\'re here to help. Contact us to discover how LilaMaya can transform your space into a broadcast studio.',
    
    contact_form_title: 'Send Us A Message',
    contact_name_label: 'Name',
    contact_email_label: 'Email',
    contact_organization_label: 'Organization (Optional)',
    contact_message_label: 'Message',
    contact_captcha_label: 'Verification',
    contact_captcha_error: 'Incorrect CAPTCHA answer. Please try again.',
    contact_submit_button: 'Send Message',
    contact_success: 'Thank you! Your message has been sent successfully. We\'ll respond soon.',
    
    contact_info_title: 'Where You Can Find Us',
    contact_info_subtitle: 'Let\'s talk',
    
    contact_response_title: 'Response Time',
    contact_response_description: 'We strive to respond to all inquiries within 48 hours. For urgent requests, please indicate this in your message.',
    contact_schedule_title: 'Schedule A Discovery Call',
    contact_schedule_description: 'Book a time slot to discover how LilaMaya can transform your space into a broadcast studio.',
    contact_or_message: 'Or Send Us A Message',
    
    // Legal page
    legal_title: 'Legal Notice',
    legal_publisher_title: 'Owner and Publication Director',
    legal_owner_name: 'Daniel Garlington',
    legal_owner_description: 'Creator of the LilaMaya project (in pre-registration phase)',
    legal_email: 'Email: info@lilamaya.org',
    legal_address: 'Postal address available upon request from the hosting provider.',
    legal_hosting_title: 'Hosting Provider',
    legal_hosting_name: 'Vercel Inc.',
    legal_hosting_address: '440 N Barranca Ave #4133, Covina, CA 91723, USA',
    legal_initiative_note: 'LilaMaya is an independent cultural and digital media initiative based in France, currently in pre-registration.',
    legal_intellectual_title: 'Intellectual Property',
    legal_intellectual_content: 'All content on this website (text, images, graphics, logos) is the exclusive property of LilaMaya. Any reproduction, distribution, or use without prior written authorization is strictly prohibited.',
    legal_data_title: 'Personal Data',
    legal_data_content: 'Information collected through the contact form is used solely to respond to your inquiries. In accordance with GDPR, you have the right to access, rectify, and delete your personal data. To exercise these rights, contact us at info@lilamaya.org.',
    
    // Footer
    footer_tagline: 'Paris',
    footer_copyright: '© 2025 LilaMaya Productions',
    footer_legal_notice: 'Legal Notice',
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
