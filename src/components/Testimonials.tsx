const QUOTES = [
  {
    quote: "Je rentre les roulettes devant l'immeuble et je les sors au feu vert. L'application répond sans théâtre.",
    name: "Inès M.",
    place: "Lyon · TANGLUNE, pointure 39",
  },
  {
    quote: "La troisième gorgée n'a plus rien à voir avec la première. Et la quatrième bouteille ne s'est pas ajoutée au total.",
    name: "Karim B.",
    place: "Nantes · Power Ade, 50 cL",
  },
  {
    quote: "En raid, la tour reste audible. On voit la courbe descendre quand l'IA décide que le GPU en a assez.",
    name: "Chloé A.",
    place: "Bordeaux · CustomMade Aether",
  },
  {
    quote: "La cabine seule impressionne. La paire change la promesse : on entre d'un côté, on sort de l'autre, dans le bleu.",
    name: "Marc D.",
    place: "Lille · Téléflash par paire",
  },
];

export function Testimonials() {
  return (
    <section className="section" id="avis">
      <div className="wrap">
        <div className="section-head">
          <p className="eyebrow">Avis</p>
          <h2>Ils ont déjà franchi le pas.</h2>
        </div>
        <div className="quote-grid">
          {QUOTES.map((item) => (
            <figure key={item.name} className="quote">
              <p className="verified">Achat vérifié</p>
              <blockquote>« {item.quote} »</blockquote>
              <figcaption>
                <strong>{item.name}</strong>
                <span>{item.place}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
