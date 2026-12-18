import { HeroCanvas } from "./HeroCanvas";
import { TeleporterArt } from "./art/TeleporterArt";

export function Hero() {
  return (
    <section className="hero" id="top">
      <HeroCanvas />
      <div className="wrap hero-inner">
        <div className="hero-copy">
          <p className="eyebrow">Labo Phytocontrol · concept store</p>
          <h1>Six pièces. Un bleu de labo.</h1>
          <p className="lede">
            TANGLUNE et ses 4 roues déployables, Power Ade, le PC CustomMade, la cabine Téléflash, le laveur Shimadzu
            Wash Auto et le robot Pudducc IA Food.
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
