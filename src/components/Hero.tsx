import { HeroCanvas } from "./HeroCanvas";
import { TeleporterArt } from "./art/TeleporterArt";

export function Hero() {
  return (
    <section className="hero" id="top">
      <HeroCanvas />
      <div className="wrap hero-inner">
        <div className="hero-copy">
          <p className="eyebrow">Concept store futuriste</p>
          <h1>Le futur tient dans quatre produits.</h1>
          <p className="lede">
            PhytoShop2 présente des pièces que l'on n'oublie pas : les roulettes télécommandées TANGLUNE, la boisson
            qui change de goût, le PC qui anticipe sa propre chaleur, et une cabine baignée de lueur bleue.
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
            <li>Innovation sélectionnée</li>
            <li>Livraison suivie</li>
            <li>Garantie 2 ans</li>
            <li>SAV francophone</li>
          </ul>
        </div>
        <div className="hero-visual">
          <TeleporterArt />
          <p className="hero-caption">Téléflash · cabine à lueur bleue</p>
        </div>
      </div>
    </section>
  );
}
