import { HERO_PHOTO } from "../data/photos";

export function Hero() {
  return (
    <section className="hero hero-photo" id="top" style={{ backgroundImage: `url(${HERO_PHOTO})` }}>
      <div className="hero-scrim" />
      <div className="wrap hero-inner">
        <div className="hero-glass">
          <p className="eyebrow">Labo Phytocontrol · concept store</p>
          <h1>Six pièces. Un bleu de labo.</h1>
          <p className="lede">
            TANGLUNE et ses 4 roues déployables, Power Ade, le PC CustomMade, la cabine Téléflash, le laveur Shimadzu
            Wash Auto et le robot Pudducc IA Food. Expédiés depuis Nîmes.
          </p>
          <div className="hero-cta">
            <a className="btn btn-primary" href="#catalogue">
              Explorer le catalogue
            </a>
            <a className="btn btn-ghost" href="#offres">
              Voir les offres
            </a>
          </div>
          <ul className="hero-points">
            <li>En stock à Nîmes</li>
            <li>Livraison suivie</li>
            <li>Garantie 2 ans</li>
            <li>SAV francophone</li>
          </ul>
        </div>
        <figure className="hero-shot">
          <img src={HERO_PHOTO} alt="Showroom et laboratoire Phytocontrol, inox, bleu et orange" />
          <figcaption>Laboratoire & showroom · Nîmes</figcaption>
        </figure>
      </div>
    </section>
  );
}
