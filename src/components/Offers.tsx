interface Props {
  onOpen: (productId: string, variantId: string) => void;
}

export function Offers({ onOpen }: Props) {
  return (
    <section className="section" id="offres">
      <div className="wrap">
        <div className="section-head">
          <p className="eyebrow">Offres du moment</p>
          <h2>Deux raisons d'ouvrir le panier maintenant.</h2>
        </div>
        <div className="offer-grid">
          <article className="offer-card offer-iris">
            <p className="offer-kicker">Power Ade</p>
            <h3>3 achetées = 1 offerte</h3>
            <p>
              Chaque lot de 4 bouteilles rend la moins chère offerte, 50 cL et 1 L confondus. À trois bouteilles, le
              panier vous le dit : la suivante est offerte.
            </p>
            <button className="btn btn-primary" type="button" onClick={() => onOpen("power-ade", "50cl")}>
              Choisir un format
            </button>
          </article>
          <article className="offer-card offer-blue">
            <p className="offer-kicker">Téléflash</p>
            <h3>Économisez 1 000 €</h3>
            <p>
              La paire de cabines est à 16 000 €, soit 1 000 € de moins que deux unités achetées séparément. Deux
              lueurs bleues, un passage point à point.
            </p>
            <button className="btn btn-primary" type="button" onClick={() => onOpen("teleflash", "paire")}>
              Voir la paire
            </button>
          </article>
        </div>
      </div>
    </section>
  );
}
