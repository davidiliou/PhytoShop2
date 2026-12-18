import { catalogProducts, getProduct, LOYALTY_PRODUCT_ID } from "../data/products";
import { useCart } from "../context/CartContext";
import { weeklyOffers } from "../lib/loyalty";
import { formatEUR } from "../lib/money";

interface Props {
  member: boolean;
  onActivate: () => void;
}

export function LoyaltySection({ member, onActivate }: Props) {
  const cart = useCart();
  const card = getProduct(LOYALTY_PRODUCT_ID);
  const offers = weeklyOffers(new Date());
  const price = card?.variants[0]?.price ?? 2990;

  return (
    <section className="section" id="fidelite" data-testid="loyalty-section">
      <div className="wrap">
        <div className="loyalty-banner">
          <div>
            <p className="eyebrow">Fidélité</p>
            <h2>Carte de fidélité PhytoShop2</h2>
            <p className="price">
              {formatEUR(price)} <span>/ an</span>
            </p>
            <p className="section-lead">
              Trois produits changent chaque semaine. Le prix membre s'applique dès que la carte est active, ou déjà dans
              le panier.
            </p>
            <div className="hero-cta">
              <button
                className="btn btn-primary"
                type="button"
                data-testid="add-fidelite"
                onClick={() => cart.add({ productId: LOYALTY_PRODUCT_ID, variantId: "annuelle", quantity: 1 })}
              >
                Ajouter au panier
              </button>
              <button className="btn btn-orange" type="button" data-testid="activate-fidelite" onClick={onActivate}>
                {member ? "Carte active" : "Activer la carte (démo)"}
              </button>
            </div>
          </div>
          <div className="member-plastic" aria-hidden="true">
            <div className="member-plastic-shine" />
            <div className="member-plastic-top">
              <span>PHYTOSHOP2</span>
              <span>LABO</span>
            </div>
            <div className="member-chip" />
            <p className="member-name">Carte membre</p>
            <p className="member-number">PHY-MEM-2026-8419</p>
            <div className="member-plastic-bottom">
              <span>Exp. 12 / 2027</span>
              <span>29,90 € / an</span>
            </div>
            <div className="member-barcode" />
          </div>
        </div>
        <div className="section-head week-head">
          <p className="eyebrow">Réductions hebdomadaires</p>
          <h2>Les offres de cette semaine.</h2>
        </div>
        <div className="week-grid" data-testid="weekly-offers">
          {offers.map((offer) => {
            const product = catalogProducts().find((entry) => entry.id === offer.productId);
            const variant = product?.variants[0];
            if (!product || !variant) return null;
            const cut = Math.round((variant.price * offer.percent) / 100);
            return (
              <article key={offer.productId} className="week-card">
                <p className="brand">{product.brand}</p>
                <h3>{product.name}</h3>
                <p className="save-chip">−{offer.percent} % membre</p>
                <p className="price-row">
                  <span className="compare">{formatEUR(variant.price)}</span>
                  <strong>{formatEUR(variant.price - cut)}</strong>
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
