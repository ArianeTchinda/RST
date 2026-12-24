import { Flame, Droplets, Shield, Camera, KeyRound, AlertTriangle, Zap, Container, Cylinder } from "lucide-react";
import { RST_MEDIA } from "./media";

export const ALL_SERVICES = [
  {
    slug: 'securite-incendie',
    titre: 'Sécurité Incendie',
    description: 'Systèmes de détection, alarmes incendie, plans d\'évacuation et maintenance préventive pour une protection optimale de vos locaux.',
    longDesc: 'La sécurité incendie est au cœur de notre expertise depuis la création de RST. Nous concevons, installons et maintenons des systèmes complets de protection contre l\'incendie, adaptés aux spécificités de chaque bâtiment et activité.',
    prestations: ['Étude de risques et audit sécurité', 'Systèmes de détection automatique (SDI)', 'Centrales d\'alarme incendie', 'Plans d\'évacuation et signalétique', 'Désenfumage mécanique et naturel', 'Maintenance préventive et curative'],
    icone: Flame,
    image: RST_MEDIA.serviceDetection,
    imagePosition: 'object-center',
    categorie: 'incendie',
  },
  {
    slug: 'extinction-automatique',
    titre: 'Extinction Automatique',
    description: 'Réseaux Sprinkler, gaz FM-200, suppression automatisée pour data centers, archives et locaux sensibles.',
    longDesc: 'Nos systèmes d\'extinction automatique protègent vos actifs critiques : salles serveurs, archives, laboratoires. Nous maîtrisons les technologies FM-200, Novec 1230 et les réseaux sprinkler traditionnels.',
    prestations: ['Sprinklers (type mouillé, sec, déluge)', 'Gaz FM-200 pour salles serveurs', 'Novec 1230 écologique', 'Mousse à haut foisonnement', 'Dimensionnement hydraulique', 'Tests et recettes périodiques'],
    icone: Droplets,
    image: RST_MEDIA.serviceSprinkler,
    imagePosition: 'object-center',
    categorie: 'incendie',
  },
  {
    slug: 'extincteurs-ria',
    titre: 'Extincteurs & RIA',
    description: 'Fourniture, installation, vérification réglementaire et maintenance des extincteurs portables et RIA.',
    longDesc: 'Les extincteurs et Robinets d\'Incendie Armés (RIA) constituent la première ligne de défense contre le feu. RST assure leur fourniture, installation, vérification annuelle et recharge conformément aux normes en vigueur.',
    prestations: ['Extincteurs CO2, poudre, eau', 'Robinets d\'Incendie Armés (RIA)', 'Vérification annuelle réglementaire', 'Recharge et remise en service', 'Formation manipulation', 'Signalétique réglementaire'],
    icone: Shield,
    image: RST_MEDIA.riaInstalled,
    imagePosition: 'object-center',
    categorie: 'incendie',
  },
  {
    slug: 'videosurveillance',
    titre: 'Vidéosurveillance CCTV',
    description: 'Caméras IP 4K, surveillance intelligente avec IA, enregistrement cloud et monitoring à distance 24/7.',
    longDesc: 'Notre expertise en vidéosurveillance couvre la conception de réseaux CCTV performants, de la simple caméra IP à l\'architecture multi-sites avec analyse vidéo intelligente et stockage cloud sécurisé.',
    prestations: ['Caméras IP 4K intérieures/extérieures', 'Caméras PTZ motorisées', 'Enregistreurs NVR/DVR', 'Vidéo-analyse IA (détection intrusion)', 'Monitoring à distance 24/7', 'Stockage cloud sécurisé'],
    icone: Camera,
    image: RST_MEDIA.cctvMonitoring,
    imagePosition: 'object-center',
    categorie: 'electronique',
  },
  {
    slug: 'controle-acces',
    titre: "Contrôle d'Accès",
    description: 'Badges RFID, biométrie, reconnaissance faciale et gestion centralisée des droits d\'accès.',
    longDesc: 'Sécurisez l\'accès à vos locaux avec des solutions de contrôle d\'accès modernes : lecteurs de badges, terminaux biométriques, reconnaissance faciale. RST vous accompagne dans la conception et l\'intégration de ces systèmes.',
    prestations: ['Lecteurs de badges RFID/NFC', 'Terminaux biométriques (empreinte, iris)', 'Reconnaissance faciale', 'Barrières et tourniquets', 'Logiciel de gestion centralisée', 'Interphonie vidéo IP'],
    icone: KeyRound,
    image: RST_MEDIA.accessBiometric,
    imagePosition: 'object-center',
    categorie: 'electronique',
  },
  {
    slug: 'anti-intrusion',
    titre: 'Systèmes Anti-intrusion',
    description: 'Alarmes périmètriques, détecteurs de mouvement infrarouge et protection intelligente des biens.',
    longDesc: 'Protégez vos locaux contre les intrusions avec nos systèmes d\'alarme et de détection périmétrique. Centrales d\'alarme connectées, détecteurs de mouvement, contacts d\'ouverture et sirènes.',
    prestations: ['Centrales d\'alarme filaires/radio', 'Détecteurs de mouvement PIR', 'Détecteurs d\'ouverture', 'Protection périmétrique extérieure', 'Sirènes intérieures/extérieures', 'Télésurveillance 24/7'],
    icone: AlertTriangle,
    image: RST_MEDIA.serviceIntrusion,
    imagePosition: 'object-[center_40%]',
    categorie: 'electronique',
  },
  {
    slug: 'electricite',
    titre: 'Électricité Industrielle',
    description: 'Installations courant fort (BT/HTA) et courant faible : câblage réseau, téléphonie, domotique.',
    longDesc: 'RST réalise vos installations électriques industrielles et tertiaires, du tableau de distribution au câblage informatique, en passant par la domotique et les systèmes de gestion technique du bâtiment.',
    prestations: ['Installations courant fort BT/HTA', 'Tableaux de distribution', 'Câblage réseau informatique', 'Fibre optique', 'Domotique et GTB', 'Mise aux normes électriques'],
    icone: Zap,
    image: RST_MEDIA.serviceElectric,
    imagePosition: 'object-center',
    categorie: 'electricite',
  },
  {
    slug: 'cuves-industrielles',
    titre: 'Cuves Industrielles',
    description: 'Barémage et curage de cuves industrielles selon les normes techniques et réglementaires.',
    longDesc: 'Service spécialisé de barémage (étalonnage volumétrique) et curage de cuves industrielles pour les industries pétrolières, agroalimentaires et chimiques. Conformité totale aux normes en vigueur.',
    prestations: ['Barémage de cuves', 'Curage et nettoyage industriel', 'Inspection et contrôle', 'Certification volumétrique', 'Rapport technique détaillé', 'Intervention sur site'],
    icone: Container,
    image: RST_MEDIA.cuvesBlueTank,
    imagePosition: 'object-center',
    categorie: 'industriel',
  },
  {
    slug: 'bouteilles-gaz',
    titre: 'Bouteilles de Gaz',
    description: 'Réépreuve, contrôle réglementaire et certification des bouteilles de gaz comprimé.',
    longDesc: 'RST assure la réépreuve hydraulique et le contrôle réglementaire des bouteilles de gaz comprimé (CO2, azote, etc.) conformément à la réglementation camerounaise et aux normes internationales.',
    prestations: ['Réépreuve hydraulique', 'Contrôle visuel et dimensionnel', 'Test de pression', 'Poinçonnage et marquage', 'Certificat de conformité', 'Recharge et reconditionnement'],
    icone: Cylinder,
    image: RST_MEDIA.gazArgonite,
    imagePosition: 'object-center',
    categorie: 'industriel',
  },
];

export const SERVICE_CATEGORIES = [
  { id: 'incendie', label: 'Sécurité Incendie', desc: 'Détection, extinction et prévention' },
  { id: 'electronique', label: 'Sécurité Électronique', desc: 'Vidéosurveillance, accès et alarmes' },
  { id: 'electricite', label: 'Électricité', desc: 'Courant fort, faible et domotique' },
  { id: 'industriel', label: 'Services Industriels', desc: 'Cuves et bouteilles de gaz' },
];

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  tag: string;
  author: string;
  image: string;
  highlights: string[];
  sections: { heading: string; body: string[]; bullets?: string[] }[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "choisir-extincteur-adapte-classes-de-feu",
    title: "Comment choisir un extincteur adapté à vos locaux ?",
    excerpt: "Classes de feu A, B, C, D, F, agents extincteurs et règles d'implantation pour protéger efficacement votre entreprise.",
    date: "12 Juin 2026",
    readTime: "5 min",
    tag: "Conseils",
    author: "Équipe Technique RST",
    image: RST_MEDIA.riaInstalled,
    highlights: [
      "Un extincteur mal choisi peut aggraver un départ de feu (notamment sur un équipement électrique).",
      "La norme recommande au moins un appareil de 6L/6kg par tranche de 200 m² et par niveau.",
      "La vérification annuelle réglementaire garantit un fonctionnement immédiat en cas d'urgence.",
    ],
    sections: [
      {
        heading: "1. Identifier les classes de feu présentes sur votre site",
        body: [
          "Avant d'équiper un bâtiment, un audit sécurité permet d'identifier les matières combustibles et les zones à risques. Chaque classe de feu exige un agent extincteur spécifique.",
        ],
        bullets: [
          "Classe A (feux secs) : bois, papier, carton, tissus — eau pulvérisée avec additif ou poudre ABC.",
          "Classe B (liquides inflammables) : carburants, solvants, huiles — mousse, poudre BC/ABC ou CO2.",
          "Classe C (feux de gaz) : butane, propane — poudre ABC/BC après coupure d'alimentation.",
          "Classe D (métaux) : magnésium, aluminium — poudres spéciales dédiées.",
          "Classe F (auxiliaires de cuisson) : huiles et graisses de cuisine — agents spécifiques classe F.",
        ],
      },
      {
        heading: "2. Quel agent pour les bureaux et salles informatiques ?",
        body: [
          "Dans les bureaux, serveurs et tableaux électriques, l'extincteur au dioxyde de carbone (CO2) est privilégié : il étouffe le feu sans laisser de résidu corrosif ni endommager les composants électroniques.",
          "En complément, des extincteurs à eau pulvérisée avec additif couvrent les zones d'archives, couloirs et espaces d'accueil.",
        ],
      },
      {
        heading: "3. Implantation, signalétique et maintenance",
        body: [
          "Un extincteur doit rester visible, dégagé et fixé à une hauteur accessible (poignée entre 0,80 m et 1,20 m du sol). Un contrat de maintenance annuelle assure le contrôle de pression, des joints, de la goupille et de la date de réépreuve.",
        ],
      },
    ],
  },
  {
    slug: "fm200-ou-sprinkler-extinction-automatique",
    title: "FM-200 ou Sprinkler : quelle solution d'extinction automatique ?",
    excerpt: "Comparatif complet des deux technologies majeures d'extinction automatique pour data centers, archives et sites industriels.",
    date: "28 Mai 2026",
    readTime: "6 min",
    tag: "Technique",
    author: "Ingénierie Incendie RST",
    image: RST_MEDIA.fm200Room,
    highlights: [
      "Le FM-200 éteint le feu en moins de 10 secondes sans eau ni résidu — idéal pour l'IT.",
      "Le réseau Sprinkler reste la référence économique et puissante pour les grands volumes industriels.",
      "Les deux systèmes peuvent coexister sur un même site selon la sensibilité des zones.",
    ],
    sections: [
      {
        heading: "Le système à gaz propre FM-200 (ou Novec 1230)",
        body: [
          "Conçu pour les salles serveurs, data centers, salles d'archives et locaux électriques critiques, le gaz FM-200 absorbe rapidement la chaleur du foyer pour stopper la réaction de combustion.",
          "Son principal avantage est l'absence totale de dégâts des eaux : vos serveurs et documents restent intacts après intervention.",
        ],
      },
      {
        heading: "Le réseau Sprinkler automatique",
        body: [
          "Alimenté par une réserve d'eau et une station de pompage dédiée, le sprinkler se déclenche localement au niveau de la tête exposée à la chaleur. Il est imbattable pour protéger les entrepôts, usines, centres commerciaux et parkings.",
        ],
      },
      {
        heading: "Comment faire le bon choix ?",
        body: [
          "Notre bureau d'étude évalue la valeur des équipements à protéger, le volume des locaux, l'étanchéité de l'enveloppe et la continuité d'activité souhaitée pour dimensionner l'installation optimale.",
        ],
        bullets: [
          "Salle serveurs, onduleurs, archives rares → gaz propre FM-200 / Novec 1230.",
          "Entrepôt logistique, agro-industrie, grande surface → Sprinkler + RIA.",
          "Double exigence → protection zonée combinant détection haute sensibilité et extinction ciblée.",
        ],
      },
    ],
  },
  {
    slug: "reussir-exercice-evacuation-incendie-entreprise",
    title: "5 étapes clés pour réussir votre exercice d'évacuation incendie",
    excerpt: "Du rôle des guides-files au point de rassemblement : comment préparer vos collaborateurs à évacuer calmement et en sécurité.",
    date: "19 Mai 2026",
    readTime: "4 min",
    tag: "Prévention",
    author: "Centre de Formation RST",
    image: RST_MEDIA.trainingLiveFire,
    highlights: [
      "En situation réelle, la panique ralentit considérablement l'évacuation.",
      "Les exercices réguliers réduisent de moitié le temps de mise en sécurité.",
      "Un débriefing structuré corrige les angles morts (portes bloquées, alarmes peu audibles).",
    ],
    sections: [
      {
        heading: "Désigner et former les rôles clés",
        body: [
          "Une évacuation efficace repose sur une chaîne humaine claire : le responsable d'évacuation coordonne la manœuvre, les guides-files orientent vers les issues de secours et les serre-files vérifient chaque bureau et sanitaires.",
        ],
      },
      {
        heading: "Vérifier la signalétique et les dégagements",
        body: [
          "Avant tout exercice, assurez-vous que les sorties de secours ne sont ni verrouillées ni encombrées, que les blocs d'éclairage de sécurité (BAES) fonctionnent et que le point de rassemblement est bien dégagé.",
        ],
      },
      {
        heading: "Mesurer, débriefer et améliorer",
        body: [
          "Chronométrez le temps total d'évacuation, contrôlez l'appel nominatif au point de rassemblement et consignez les observations dans le registre de sécurité incendie. RST accompagne vos équipes sur site lors d'exercices grandeur nature.",
        ],
      },
    ],
  },
  {
    slug: "maintenance-systeme-detection-incendie-ssi",
    title: "Pourquoi la maintenance de votre centrale SSI est indispensable",
    excerpt: "Détecteurs encrassés, batteries vieillissantes, fausses alarmes : évitez la défaillance silencieuse de votre système de détection incendie.",
    date: "14 Mai 2026",
    readTime: "5 min",
    tag: "Maintenance",
    author: "Équipe Technique RST",
    image: RST_MEDIA.serviceDetection,
    highlights: [
      "Un détecteur de fumée empoussiéré peut devenir aveugle ou déclencher des alarmes intempestives.",
      "Les batteries de secours doivent assurer l'autonomie de la centrale en cas de coupure de courant.",
      "La traçabilité dans le registre de sécurité est exigée par les assureurs et inspections.",
    ],
    sections: [
      {
        heading: "Les risques d'un système non entretenu",
        body: [
          "Une centrale de détection incendie fonctionne 24h/24. Avec le temps, la poussière, l'humidité et les variations électriques fragilisent les capteurs optiques, sirènes et cartes d'alimentation.",
          "Sans visite préventive, une anomalie passe souvent inaperçue jusqu'au jour où le système est réellement sollicité.",
        ],
      },
      {
        heading: "Que comprend un contrat de maintenance RST ?",
        body: [
          "Nos techniciens certifiés appliquent une check-list rigoureuse conforme aux référentiels NF et NFPA :",
        ],
        bullets: [
          "Test fonctionnel des détecteurs de fumée, chaleur et déclencheurs manuels.",
          "Contrôle des batteries, alimentations et continuité de câblage.",
          "Vérification des asservissements (désenfumage, coupure d'énergie, déverrouillage d'issues).",
          "Dépoussiérage préventif et remise d'un rapport détaillé d'intervention.",
        ],
      },
    ],
  },
  {
    slug: "pourquoi-videosurveillance-moderne-ip-ia",
    title: "Pourquoi passer à une vidéosurveillance IP moderne en 2026 ?",
    excerpt: "Haute définition 4K, analyse intelligente, accès distant sécurisé et intégration avec le contrôle d'accès.",
    date: "10 Mai 2026",
    readTime: "4 min",
    tag: "Sécurité",
    author: "Pôle Sécurité Électronique RST",
    image: RST_MEDIA.cctvMonitoring,
    highlights: [
      "Les caméras IP offrent une netteté nettement supérieure pour l'identification de plaques et visages.",
      "L'analyse vidéo IA réduit les fausses alertes en distinguant humains, véhicules et mouvements parasites.",
      "L'unification CCTV + contrôle d'accès accélère la levée de doute 24/7.",
    ],
    sections: [
      {
        heading: "De l'enregistrement passif à la prévention active",
        body: [
          "Les anciens systèmes analogiques servaient surtout à constater un incident après coup. La vidéosurveillance IP actuelle détecte les franchissements de ligne, intrusions nocturnes et rassemblements suspects en temps réel.",
        ],
      },
      {
        heading: "Sécuriser l'accès et le stockage des données",
        body: [
          "Nous déployons des réseaux segmentés avec mots de passe robustes, chiffrement des flux et rétention adaptée (NVR redondant ou cloud) pour respecter la confidentialité de vos opérations.",
        ],
      },
    ],
  },
  {
    slug: "obligations-securite-incendie-entreprise-cameroun",
    title: "Obligations de sécurité incendie pour les entreprises au Cameroun",
    excerpt: "Équipements minimaux, formations obligatoires, plans d'évacuation et registre de sécurité : les essentiels de la conformité.",
    date: "02 Mai 2026",
    readTime: "5 min",
    tag: "Réglementation",
    author: "Cabinet RST",
    image: RST_MEDIA.formationBoardroom,
    highlights: [
      "L'employeur est responsable de la protection des travailleurs et du public accueilli.",
      "Des plans d'évacuation affichés et lisibles doivent figurer à chaque niveau.",
      "Former le personnel à la manipulation des extincteurs est une obligation légale.",
    ],
    sections: [
      {
        heading: "Les piliers de la conformité réglementaire",
        body: [
          "Tout établissement recevant du public (ERP) ou site industriel doit disposer de moyens de prévention et de lutte contre l'incendie dimensionnés à ses risques réels : détection, extincteurs, RIA, signalétique d'évacuation et éclairage de sécurité.",
        ],
      },
      {
        heading: "L'importance du volet humain",
        body: [
          "Même les meilleurs équipements restent insuffisants si personne ne sait les utiliser. RST propose des sessions de formation théoriques et pratiques (manipulation d'extincteurs, évacuation, EPI et SST) sanctionnées par des attestations.",
        ],
      },
    ],
  },
];
