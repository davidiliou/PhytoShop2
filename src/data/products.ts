import type { Product } from "../types";
import { POWER_ADE_BADGE } from "../lib/promo";

export const POWER_ADE_ID = "power-ade";
export const LOYALTY_PRODUCT_ID = "fidelite";

const SIZES = [36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46];

export const PRODUCTS: Product[] = [
  {
    id: "tanglune",
    name: "Chaussures à roulettes déployables",
    brand: "TANGLUNE",
    category: "mobilite",
    categoryLabel: "Mobilité",
    tagline: "Marchez. Déployez. Filez.",
    summary:
      "Une paire urbaine à 4 roues déployables, rétractables dans la semelle et télécommandées depuis l'application.",
    pitch: [
      "Les TANGLUNE portent 4 roues déployables : deux essieux, bandes caoutchouc et moyeux métal, logés dans des renfoncements sous la semelle. Tant que vous ne les appelez pas, elles restent rentrées et l'appui reste stable.",
      "L'application iOS et Android déploie ou rétracte les roues, bascule entre le mode marche et le mode roulettes, et verrouille la paire. La liaison Bluetooth 5.3 reste sobre. L'autonomie annoncée couvre jusqu'à 18 km, assez pour traverser la ville.",
      "Le déploiement prend environ 1,2 seconde. Le contrôle se fait au pouce : vitesse limitée, arrêt, et retour immédiat en mode marche quand le trottoir redevient plus sage que la chaussée.",
    ],
    accent: "amber",
    rating: 4.8,
    reviewCount: 126,
    variants: [
      {
        id: "classique",
        label: "Paire TANGLUNE",
        price: 17500,
        detail: "Paire connectée, chargeur USB-C et accès à l'application inclus.",
      },
    ],
    sizes: SIZES,
    highlights: [
      "4 roues déployables",
      "Télécommande depuis le téléphone",
      "Mode marche et mode roulettes",
      "Application iOS et Android",
    ],
    features: [
      "4 roues déployables, escamotables dans des logements sous la semelle",
      "Commande Bluetooth depuis l'application TANGLUNE",
      "Bascule explicite marche / roulettes, avec verrouillage",
      "Semelle stabilisée pour l'appui urbain",
      "Charge USB-C, environ 90 minutes",
    ],
    specs: [
      { label: "Prix", value: "175,00 €" },
      { label: "Connectivité", value: "Bluetooth 5.3" },
      { label: "Autonomie", value: "Jusqu'à 18 km ou 6 h en mode roulettes" },
      { label: "Roues", value: "4 roues déployables, bandes caoutchouc, moyeux et roulements métal" },
      { label: "Modes", value: "Marche (roues rentrées) / Roulettes déployées" },
      { label: "Application", value: "iOS 16+ et Android 12+" },
      { label: "Commandes appli", value: "Déploiement, rétraction, limite de vitesse, verrouillage" },
      { label: "Déploiement", value: "Environ 1,2 s" },
      { label: "Charge", value: "USB-C, environ 90 min" },
      { label: "Pointures", value: "36 à 46" },
      { label: "Poids", value: "940 g la paire" },
    ],
  },
  {
    id: POWER_ADE_ID,
    name: "Boisson énergisante caméléon",
    brand: "Power Ade",
    category: "boisson",
    categoryLabel: "Boissons",
    tagline: "Chaque gorgée change de goût.",
    summary:
      "Une énergisante dont les saveurs se relaient à chaque gorgée. Deux formats, et une bouteille offerte pour trois achetées.",
    pitch: [
      "Power Ade Caméléon ne fige pas un arôme. Des microcapsules se libèrent à des moments différents : yuzu, fraise des bois, menthe glacée, puis mangue-passion. La canette ne change pas. La gorgée, si.",
      "Le profil énergétique reste stable : caféine naturelle, vitamines B3, B6 et B12, taurine, et 12 % de jus de fruit. Le 50 cL suit une sortie. Le litre tient un après-midi de travail ou une session longue.",
      "L'offre 3 achetées = 1 offerte s'applique toute seule dans le panier. Pour chaque lot de 4 bouteilles Power Ade, formats mélangés ou non, la moins chère est offerte. À trois bouteilles, PhytoShop2 vous invite à en ajouter une.",
    ],
    accent: "iris",
    rating: 4.7,
    reviewCount: 342,
    variants: [
      {
        id: "50cl",
        label: "50 cL",
        price: 250,
        detail: "Format de poche, 160 kcal, même rotation de saveurs.",
      },
      {
        id: "1l",
        label: "1 L",
        price: 450,
        detail: "Grand format, 320 kcal, idéal à partager ou à garder au frais.",
      },
    ],
    highlights: [
      "Le goût change à chaque gorgée",
      "3 achetées = 1 offerte",
      "Formats 50 cL et 1 L",
      "Énergie stable, surprise aromatique",
    ],
    features: [
      "Rotation aromatique : yuzu, fraise des bois, menthe glacée, mangue-passion",
      "Caféine naturelle 32 mg / 100 ml",
      "Vitamines B3, B6, B12 et taurine",
      "Offre 3+1 calculée automatiquement au panier",
      "La bouteille offerte est la moins chère du lot",
    ],
    specs: [
      { label: "50 cL", value: "2,50 €" },
      { label: "1 L", value: "4,50 €" },
      { label: "Caféine", value: "32 mg / 100 ml" },
      { label: "Calories", value: "160 kcal (50 cL) · 320 kcal (1 L)" },
      { label: "Sucres", value: "8,5 g / 100 ml" },
      { label: "Jus de fruit", value: "12 %" },
      { label: "Vitamines", value: "B3, B6, B12" },
      { label: "Saveurs en rotation", value: "Yuzu, fraise des bois, menthe glacée, mangue-passion" },
      { label: "Offre", value: "3 achetées = 1 offerte, appliquée automatiquement" },
    ],
    offer: {
      type: "bogo3plus1",
      badge: POWER_ADE_BADGE,
    },
  },
  {
    id: "custommade",
    name: "PC gamer futuriste à moteur IA",
    brand: "CustomMade",
    category: "informatique",
    categoryLabel: "Informatique",
    tagline: "La chaleur, anticipée.",
    summary:
      "Un châssis futuriste dont le moteur IA thermique régule CPU, GPU et stockage avant que la machine ne s'essouffle.",
    pitch: [
      "Le CustomMade Aether n'attend pas que le châssis soit brûlant. Son moteur IA thermique surveille le CPU, le GPU et les SSD. Quand une charge longue s'installe, ou quand un volume de stockage saturé fait monter la température des contrôleurs, l'IA rééquilibre ventilation, limites de puissance et flux d'air.",
      "Le correctif arrive avant le throttling visible. Les courbes de ventilateurs restent basses tant que la scène le permet, puis montent seulement là où les capteurs le demandent. Le résultat se lit autant dans les images par seconde que dans le silence de la pièce.",
      "Le châssis mêle aluminium brossé et verre fumé. L'éclairage reste contenu : on voit le cœur IA, pas une vitrine de néons. C'est une machine de jeu dessinée comme un instrument, avec une acoustique de bureau et une réserve thermique de marathon.",
    ],
    accent: "violet",
    rating: 4.9,
    reviewCount: 58,
    variants: [
      {
        id: "aether",
        label: "Configuration Aether",
        price: 450000,
        detail: "Tour complète, moteur IA thermique activé, prête à brancher.",
      },
    ],
    highlights: [
      "Moteur IA thermique intégré",
      "Surveillance CPU, GPU et stockage",
      "Châssis futuriste à verre fumé",
      "Silence en bureau, réserve en charge",
    ],
    features: [
      "Régulation prédictive dès qu'une charge soutenue est détectée",
      "Capteurs CPU, GPU, VRM, SSD et air entrant",
      "Réaction aussi quand le stockage manque et que les contrôleurs chauffent",
      "Boucle de refroidissement 360 mm et caloducs graphène",
      "Profil acoustique bas en usage quotidien",
    ],
    specs: [
      { label: "Prix", value: "4 500,00 €" },
      { label: "Moteur IA", value: "Régulation thermique prédictive embarquée" },
      { label: "CPU", value: "CustomMade Pulse, 16 cœurs, suivi thermique dédié" },
      { label: "GPU", value: "CustomMade Lumen, 32 Go, sonde de point chaud" },
      { label: "Mémoire", value: "64 Go DDR5-6400" },
      { label: "Stockage", value: "4 To NVMe Gen5 + 4 To NVMe Gen4, température contrôleur surveillée" },
      { label: "Déclencheurs", value: "Forte charge, saturation du stockage, pic d'air ambiant" },
      { label: "Refroidissement", value: "Boucle custom 360 mm, caloducs graphène, flux dirigé" },
      { label: "Acoustique", value: "Environ 22 dB en bureautique, 38 dB en charge soutenue" },
      { label: "Châssis", value: "Aluminium brossé, verre fumé, éclairage contenu" },
      { label: "Alimentation", value: "1 200 W, certification Platinum" },
      { label: "Système", value: "Windows 11" },
    ],
  },
  {
    id: "teleflash",
    name: "Téléporteur",
    brand: "Téléflash",
    category: "voyage",
    categoryLabel: "Voyage",
    tagline: "Deux cabines. Un instant.",
    summary:
      "Une cabine futuriste à lueur bleue. Seule, elle calibre. Par paire, elle relie deux points.",
    pitch: [
      "La cabine Téléflash reprend la géométrie d'une enceinte omnidirectionnelle : plateforme circulaire, arceau de maintien, panneaux vitrés, et un champ baigné d'une lueur bleue. On y entre comme dans un habitacle, pas devant un appareil posé sur une table.",
      "Une cabine seule est un terminal de calibration. Le champ bleu se stabilise, le harnais se verrouille, les contrôles de sécurité tournent. Elle prépare le geste. Elle ne relie pas encore un ailleurs.",
      "Appairées, deux cabines ouvrent un passage point à point. Vous entrez dans l'une, vous sortez dans l'autre. Le lien est chiffré, le départ reste bloqué tant que la cabine jumelle n'est pas prête. La paire est à 16 000 € : 1 000 € de moins que deux cabines achetées séparément.",
    ],
    accent: "blue",
    rating: 4.6,
    reviewCount: 41,
    variants: [
      {
        id: "seul",
        label: "Seul",
        price: 850000,
        detail: "Une cabine : terminal de calibration, champ bleu et harnais.",
      },
      {
        id: "paire",
        label: "Par paire",
        price: 1600000,
        compareAt: 1700000,
        savingsLabel: "Économisez 1 000 €",
        detail: "Deux cabines synchronisées pour un passage instantané d'un point à l'autre.",
      },
    ],
    highlights: [
      "Cabine à lueur bleue",
      "Plateforme omnidirectionnelle",
      "Seule ou par paire",
      "1 000 € d'économie sur la paire",
    ],
    features: [
      "Habitacle inspiré des enceintes omnidirectionnelles",
      "Champ d'énergie bleu visible dans toute la cabine",
      "Mode solo : calibration, harnais, contrôles",
      "Mode paire : téléportation instantanée point à point",
      "Aucun départ si la cabine jumelle n'est pas prête",
    ],
    specs: [
      { label: "Seul", value: "8 500,00 €" },
      { label: "Par paire", value: "16 000,00 € · Économisez 1 000 €" },
      { label: "Dimensions", value: "2,40 m de diamètre · 2,65 m de haut" },
      { label: "Plateforme", value: "Tapis omnidirectionnel de 1,80 m" },
      { label: "Champ", value: "Lueur bleue, confinement de la zone d'entrée" },
      { label: "Appairage", value: "Lien chiffré entre deux cabines" },
      { label: "Passage", value: "Point à point une fois la paire synchronisée" },
      { label: "Sécurité", value: "Harnais, détection d'occupation, arrêt d'urgence, verrou si la jumelle n'est pas prête" },
      { label: "Synchro", value: "Environ 12 s avant le premier passage" },
      { label: "Installation", value: "Pièce de 3 × 3 m minimum, sol porteur" },
      { label: "Alimentation", value: "3,2 kW en veille active" },
      { label: "Poids", value: "480 kg par cabine" },
    ],
  },
  {
    id: "wash-auto",
    name: "Wash Auto",
    brand: "Shimadzu",
    category: "laboratoire",
    categoryLabel: "Laboratoire",
    tagline: "Les pots se lavent. Les déchets reculent.",
    summary:
      "Un laveur de laboratoire qui désinfecte les pots d'échantillons pour les réutiliser, au lieu de les jeter.",
    pitch: [
      "Wash Auto reprend les pots dans lesquels les échantillons ont été déposés, les lave et les désinfecte sans intervention au bac. Le geste évite de jeter un contenant encore sain, et allège la poubelle du labo.",
      "Le cycle combine prélavage, détergent dosé, rinçage et désinfection thermique. Chaque pot sort tracé : lot, température atteinte, et validation du cycle. La précision reste celle d'un instrument Shimadzu, pas d'un lave-vaisselle de cantine.",
      "Moins de plastique à usage unique, moins d'eau gaspillée grâce au circuit fermé, et une cadence pensée pour une journée d'analyses. C'est la pièce éco-responsable de la sélection PhytoShop2.",
    ],
    accent: "lab",
    rating: 4.8,
    reviewCount: 37,
    variants: [
      {
        id: "laveur",
        label: "Laveur de pots",
        price: 6000000,
        detail: "Enceinte complète, racks pour pots d'échantillons, installation et formation incluses.",
      },
    ],
    highlights: [
      "Lavage et désinfection automatiques",
      "Réemploi des pots d'échantillons",
      "Moins de déchets, moins de pollution",
      "Cycle tracé, haute précision",
    ],
    features: [
      "Chargement des pots souillés et sortie désinfectée",
      "Désinfection thermique avec seuil de température contrôlé",
      "Circuit d'eau fermé pour limiter la consommation",
      "Rapport de cycle exportable pour le dossier qualité",
      "Démarche éco-responsable : réutiliser plutôt que jeter",
    ],
    specs: [
      { label: "Prix", value: "60 000,00 €" },
      { label: "Usage", value: "Pots et flacons d'échantillons de laboratoire" },
      { label: "Cycle", value: "Prélavage, lavage, rinçage, désinfection" },
      { label: "Désinfection", value: "Thermique, seuil paramétrable, validation par sonde" },
      { label: "Capacité", value: "48 pots par cycle, deux racks" },
      { label: "Durée", value: "Environ 38 minutes en cycle standard" },
      { label: "Eau", value: "Circuit fermé, jusqu'à 70 % d'eau en moins qu'un lavage ouvert" },
      { label: "Traçabilité", value: "Lot, température max, horodatage, opérateur" },
      { label: "Emprise", value: "1,20 × 0,85 m au sol, 1,90 m de haut" },
      { label: "Alimentation", value: "400 V triphasé, 9 kW" },
    ],
  },
  {
    id: "ia-food",
    name: "Robot cuisinier autonome « IA Food »",
    brand: "Pudducc",
    category: "restauration",
    categoryLabel: "Restauration",
    tagline: "La cafétéria cuisine quand l'appli commande.",
    summary:
      "Un robot installé en cafétéria qui prépare seul les plats commandés sur l'application IA Food.",
    pitch: [
      "IA Food s'installe dans la cafétéria et tient le poste chaud. Chacun commande sur l'application : le robot lit la file, enchaîne les recettes et sert sans attendre qu'une brigade se libère.",
      "Les profils enregistrent allergies, régimes et portions. Une commande « sans gluten, peu salé, prêt dans douze minutes » reste une commande, pas un cas particulier crié au-dessus du comptoir. L'appli confirme, le robot exécute.",
      "La cellule est autonome sur les recettes du jour : saisie, cuisson, dressage, et nettoyage du plan de travail entre deux assiettes. Le personnel garde la main sur les menus et les stocks. La machine garde le rythme.",
    ],
    accent: "orange",
    rating: 4.7,
    reviewCount: 64,
    variants: [
      {
        id: "cellule",
        label: "IA Food",
        price: 499000,
        detail: "Cellule robotisée, écran de service et accès à l'application IA Food.",
      },
    ],
    highlights: [
      "Cuisine seul selon les commandes",
      "Application IA Food iOS et Android",
      "Allergies et régimes pris en compte",
      "Préparation rapide, poste autonome",
    ],
    features: [
      "File de commandes lue en direct depuis l'application",
      "Recettes personnalisées selon le profil du convive",
      "Filtres d'allergènes bloquants avant le lancement",
      "Dressage et nettoyage du plan entre deux services",
      "Tableau de bord des stocks pour l'équipe cafétéria",
    ],
    specs: [
      { label: "Prix", value: "4 990,00 €" },
      { label: "Marque", value: "Pudducc" },
      { label: "Application", value: "IA Food, iOS et Android" },
      { label: "Commandes", value: "File en temps réel, créneaux et retraits" },
      { label: "Allergies", value: "Profils enregistrés, blocage des recettes incompatibles" },
      { label: "Cadence", value: "Jusqu'à 40 assiettes par heure sur le menu du jour" },
      { label: "Cuisson", value: "Induction, four et maintien au chaud intégrés" },
      { label: "Hygiène", value: "Cycle de rinçage du plan entre deux préparations" },
      { label: "Emprise", value: "1,40 × 0,90 m, hauteur de service 1,10 m" },
      { label: "Alimentation", value: "230 V, 3,6 kW" },
    ],
  },
  {
    id: LOYALTY_PRODUCT_ID,
    name: "Carte de fidélité PhytoShop2",
    brand: "PhytoShop2",
    category: "fidelite",
    categoryLabel: "Fidélité",
    tagline: "Les réductions de la semaine, toute l'année.",
    summary: "Une adhésion annuelle qui débloque les prix membres sur les offres hebdomadaires.",
    pitch: [
      "La carte de fidélité ouvre les réductions de la semaine : trois produits tournent, le prix membre s'affiche à côté du prix public.",
      "Elle s'ajoute au panier comme n'importe quelle pièce, ou s'active depuis l'espace Fidélité. Tant qu'elle est au panier ou déjà activée, la remise se calcule toute seule.",
      "L'adhésion est annuelle, à 29,90 €. La commande reste une démonstration : aucun prélèvement n'est lancé.",
    ],
    accent: "orange",
    rating: 4.9,
    reviewCount: 88,
    variants: [
      {
        id: "annuelle",
        label: "Abonnement 1 an",
        price: 2990,
        detail: "29,90 € par an. Les offres de la semaine s'appliquent tant que la carte est active ou dans le panier.",
      },
    ],
    highlights: ["29,90 € par an", "Trois réductions par semaine", "Prix membre dans le panier"],
    features: ["Adhésion annuelle", "Remise automatique au panier", "Badge membre dans l'en-tête"],
    specs: [
      { label: "Prix", value: "29,90 € / an" },
      { label: "Durée", value: "12 mois" },
      { label: "Offres", value: "Trois produits en réduction, rotation chaque semaine" },
      { label: "Application", value: "Automatique si la carte est active ou présente dans le panier" },
      { label: "Support", value: "Démo PhytoShop2, sans prélèvement réel" },
      { label: "Cumul", value: "Compatible avec l'offre Power Ade 3+1" },
    ],
  },
];

export const CATEGORIES = [
  { id: "tous", label: "Tout" },
  { id: "mobilite", label: "Mobilité" },
  { id: "boisson", label: "Boissons" },
  { id: "informatique", label: "Informatique" },
  { id: "voyage", label: "Voyage" },
  { id: "laboratoire", label: "Laboratoire" },
  { id: "restauration", label: "Restauration" },
] as const;

export function catalogProducts(): Product[] {
  return PRODUCTS.filter((product) => product.id !== LOYALTY_PRODUCT_ID);
}

export function getProduct(id: string): Product | undefined {
  return PRODUCTS.find((product) => product.id === id);
}

export function getBrands(): string[] {
  return [...new Set(catalogProducts().map((product) => product.brand))];
}
