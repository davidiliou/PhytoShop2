const POINTS = [
  {
    title: "Innovation choisie",
    text: "Quatre pièces seulement, chacune avec une idée nette : roulettes télécommandées, goût qui change, chaleur anticipée, cabine à lueur bleue.",
  },
  {
    title: "Livraison suivie",
    text: "Les paires, les canettes et la tour partent avec un suivi. La cabine Téléflash se prévoit avec une installation sur site.",
  },
  {
    title: "Garantie 2 ans",
    text: "Chaque produit de la sélection est couvert deux ans : mécanique des roulettes, électronique du PC, structure de la cabine.",
  },
  {
    title: "SAV francophone",
    text: "Une équipe répond en français sur l'application TANGLUNE, le moteur IA CustomMade et l'appairage Téléflash.",
  },
];

export function HowItWorks() {
  return (
    <section className="section" id="pourquoi">
      <div className="wrap">
        <div className="section-head">
          <p className="eyebrow">Pourquoi PhytoShop2</p>
          <h2>Comment ça marche</h2>
          <p className="section-lead">
            Une boutique courte, lisible, et assumée. Vous choisissez, le panier calcule les offres, la commande démo
            confirme sans jamais débiter.
          </p>
        </div>
        <div className="why-grid">
          {POINTS.map((point, index) => (
            <article key={point.title} className="why-card">
              <span>0{index + 1}</span>
              <h3>{point.title}</h3>
              <p>{point.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
