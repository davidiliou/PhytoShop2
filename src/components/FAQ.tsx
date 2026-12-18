import { useState } from "react";

const ITEMS = [
  {
    question: "Comment déployer les roulettes TANGLUNE ?",
    answer:
      "En mode marche, les roulettes restent dans la semelle. L'application TANGLUNE, sur iOS et Android, les déploie ou les rétracte en Bluetooth 5.3, limite la vitesse et verrouille la paire. L'autonomie annoncée va jusqu'à 18 km. Les pointures vont de 36 à 46.",
  },
  {
    question: "L'offre Power Ade « 3 achetées = 1 offerte » est-elle automatique ?",
    answer:
      "Oui. Elle se calcule dans le panier sur toutes les bouteilles Power Ade, 50 cL à 2,50 € et 1 L à 4,50 € confondus. Chaque lot de 4 bouteilles offre la moins chère. Avec 3 bouteilles, le panier affiche : « Ajoutez-en 1 de plus : elle est offerte ! »",
  },
  {
    question: "Que surveille le moteur IA thermique CustomMade ?",
    answer:
      "Le CPU, le GPU et le stockage. Quand une charge soutenue s'installe, ou quand un volume saturé fait monter la température des contrôleurs, l'IA ajuste ventilation et limites de puissance avant le throttling. Le châssis en aluminium et verre fumé reste discret au quotidien.",
  },
  {
    question: "Téléflash : quelle différence entre une cabine seule et la paire ?",
    answer:
      "Seule, à 8 500 €, la cabine est un terminal de calibration : harnais, plateforme omnidirectionnelle, lueur bleue, contrôles de sécurité. Par paire, à 16 000 €, deux cabines s'appairent pour un passage instantané d'un point à l'autre. C'est 1 000 € de moins que deux cabines séparées. Le départ reste bloqué si la jumelle n'est pas prête.",
  },
  {
    question: "La commande est-elle un vrai paiement ?",
    answer:
      "Non. PhytoShop2 est une vitrine de démonstration. Le récapitulatif confirme une commande démo, sans débit et sans expédition. La garantie, la livraison suivie et le SAV décrivent la promesse de la marque, pas une transaction réelle.",
  },
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="section" id="faq">
      <div className="wrap narrow">
        <div className="section-head">
          <p className="eyebrow">FAQ</p>
          <h2>Les questions qui reviennent.</h2>
        </div>
        <div className="faq">
          {ITEMS.map((item, index) => {
            const expanded = open === index;
            return (
              <div key={item.question} className={`faq-item${expanded ? " is-open" : ""}`}>
                <h3>
                  <button
                    type="button"
                    aria-expanded={expanded}
                    onClick={() => setOpen(expanded ? null : index)}
                  >
                    {item.question}
                    <span aria-hidden="true">{expanded ? "–" : "+"}</span>
                  </button>
                </h3>
                {expanded && <p>{item.answer}</p>}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
