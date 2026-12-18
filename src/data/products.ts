import type { Product } from "../types";
import { POWER_ADE_BADGE } from "../lib/promo";

export const POWER_ADE_ID = "power-ade";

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
      "Une paire urbaine dont les roulettes se rétractent dans la semelle et se déploient depuis l'application mobile.",
    pitch: [
      "Les TANGLUNE passent d'une marche stable à une glisse télécommandée sans changer de chaussures. Tant que vous ne les appelez pas, les roulettes restent logées dans la semelle : l'appui reste large, le profil reste net.",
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
      "Roulettes rétractables et déployables",
      "Télécommande depuis le téléphone",
      "Mode marche et mode roulettes",
      "Application iOS et Android",
    ],
    features: [
      "Deux roulettes par chaussure, escamotables dans la semelle",
      "Commande Bluetooth depuis l'application TANGLUNE",
      "Bascule explicite marche / roulettes, avec verrouillage",
      "Semelle stabilisée pour l'appui urbain",
      "Charge USB-C, environ 90 minutes",
    ],
    specs: [
      { label: "Prix", value: "175,00 €" },
      { label: "Connectivité", value: "Bluetooth 5.3" },
      { label: "Autonomie", value: "Jusqu'à 18 km ou 6 h en mode roulettes" },
      { label: "Modes", value: "Marche (roulettes rentrées) / Roulettes déployées" },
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
];

export const CATEGORIES = [
  { id: "tous", label: "Tout" },
  { id: "mobilite", label: "Mobilité" },
  { id: "boisson", label: "Boissons" },
  { id: "informatique", label: "Informatique" },
  { id: "voyage", label: "Voyage" },
] as const;

export function getProduct(id: string): Product | undefined {
  return PRODUCTS.find((product) => product.id === id);
}

export function getBrands(): string[] {
  return [...new Set(PRODUCTS.map((product) => product.brand))];
}
