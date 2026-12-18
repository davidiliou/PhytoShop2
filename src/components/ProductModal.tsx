import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { useCart } from "../context/CartContext";
import { getProduct } from "../data/products";
import { formatEUR } from "../lib/money";
import { productPhoto, stockLabel, type Shot } from "../data/photos";
import { catalogMemberPrice } from "../lib/loyalty";
import { intrinsicPromos, memberFiche } from "../lib/presentation";
import { MemberPrice } from "./MemberPrice";
import { ProductPhoto } from "./art/ProductPhoto";
import { Stars } from "./Stars";

interface Props {
  productId: string;
  initialVariant: string;
  initialSize?: number;
  onClose: () => void;
}

export function ProductModal({ productId, initialVariant, initialSize, onClose }: Props) {
  const product = getProduct(productId);
  const cart = useCart();
  const [variantId, setVariantId] = useState(initialVariant);
  const [size, setSize] = useState(initialSize ?? product?.sizes?.[0]);
  const [quantity, setQuantity] = useState(1);
  const [zoomed, setZoomed] = useState(false);
  const [shot, setShot] = useState<Shot>("live");

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        if (zoomed) setZoomed(false);
        else onClose();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose, zoomed]);

  if (!product) return null;
  const variant = product.variants.find((entry) => entry.id === variantId) ?? product.variants[0];
  if (!variant) return null;
  const memberOn = cart.discountsActive;
  const offer = catalogMemberPrice(product.id, variant.price, memberOn);
  const fiche = memberFiche(product.id, variant.price, memberOn);
  const promos = intrinsicPromos(product);
  const payable = offer.memberCents;

  const add = () => {
    cart.add({
      productId: product.id,
      variantId: variant.id,
      size: product.sizes ? size : undefined,
      quantity,
    });
    onClose();
  };

  return createPortal(
    <div className="backdrop" onClick={onClose}>
      <div
        className="dialog fiche"
        role="dialog"
        aria-modal="true"
        aria-labelledby="fiche-title"
        onClick={(event) => event.stopPropagation()}
      >
        <button className="icon-close" type="button" onClick={onClose} aria-label="Fermer la fiche produit">
          ×
        </button>
        <p className="eyebrow">Fiche produit</p>
        <div className="fiche-grid">
          <div className="fiche-visual">
            <div className={`art-stage art-stage-lg photo-frame accent-${product.accent}`} data-shot={shot}>
              <ProductPhoto
                productId={product.id}
                alt={`${product.brand} — ${product.name}`}
                shot={shot}
                zoomable
                onZoom={() => setZoomed(true)}
              />
              {product.offer && <span className="ribbon">{product.offer.badge}</span>}
              {offer.badge && <span className="member-corner">{offer.badge}</span>}
            </div>
            <div className="gallery-thumbs" role="group" aria-label="Galerie photo">
              <button type="button" className={shot === "live" ? "is-on" : ""} onClick={() => setShot("live")}>
                <img src={productPhoto(product.id, "live")} alt="" />
                En situation réelle
              </button>
              <button type="button" className={shot === "studio" ? "is-on" : ""} onClick={() => setShot("studio")}>
                <img src={productPhoto(product.id, "studio")} alt="" />
                Photo studio
              </button>
            </div>
          </div>
          <div>
            <p className="brand">{product.brand}</p>
            <h2 id="fiche-title">{product.name}</h2>
            <p className="rating-line">
              <Stars value={product.rating} />
              <span>
                {product.rating.toLocaleString("fr-FR", { minimumFractionDigits: 1, maximumFractionDigits: 1 })} sur 5 ·{" "}
                {product.reviewCount} avis
              </span>
            </p>
            <p className="sku-line">Réf. {product.sku}</p>
            <p className={`stock-line${product.availability === "commande" ? " is-order" : ""}`}>
              {stockLabel(product.availability)}
            </p>
            <p className="tagline">{product.tagline}</p>
            {promos.length > 0 && (
              <div className="promo-stack" data-testid="fiche-intrinsic-promo">
                {promos.map((promo) => (
                  <aside key={promo.id} className="promo-panel">
                    <strong>{promo.badge}</strong>
                    <p>{promo.text}</p>
                  </aside>
                ))}
              </div>
            )}
            {fiche?.mode === "active" && (
              <aside className="promo-panel is-member" data-testid="fiche-member-promo">
                <strong>{fiche.badge}</strong>
                <p>
                  Prix public <s>{formatEUR(fiche.catalogCents)}</s> · prix membre{" "}
                  <b>{formatEUR(fiche.memberCents)}</b>
                </p>
                <p>{fiche.text}</p>
              </aside>
            )}
            {fiche?.mode === "teaser" && (
              <aside className="promo-panel is-teaser" data-testid="fiche-member-teaser">
                <strong>{fiche.badge}</strong>
                <p>{fiche.text}</p>
                <button type="button" className="btn btn-orange" data-testid="activate-from-fiche" onClick={() => cart.activateMember()}>
                  Activer la carte de fidélité
                </button>
              </aside>
            )}
            {product.pitch.map((paragraph) => (
              <p key={paragraph.slice(0, 24)} className="pitch">
                {paragraph}
              </p>
            ))}

            <h3 className="subhead">Points forts</h3>
            <ul className="feature-list">
              {product.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>

            <div className="price-row">
              <MemberPrice productId={product.id} cents={variant.price} active={memberOn} prominent />
              {variant.compareAt && !offer.badge && <p className="compare">{formatEUR(variant.compareAt)}</p>}
              {variant.savingsLabel && <p className="save-chip">{variant.savingsLabel}</p>}
            </div>
            <p className="variant-detail">{variant.detail}</p>

            {product.variants.length > 1 && (
              <div className="variant-list" role="radiogroup" aria-label="Variante">
                {product.variants.map((option) => (
                  <button
                    key={option.id}
                    type="button"
                    role="radio"
                    aria-checked={option.id === variant.id}
                    className={`variant-btn${option.id === variant.id ? " is-selected" : ""}`}
                    onClick={() => setVariantId(option.id)}
                  >
                    <span>{option.label}</span>
                    <strong>{formatEUR(catalogMemberPrice(product.id, option.price, memberOn).memberCents)}</strong>
                    {catalogMemberPrice(product.id, option.price, memberOn).badge && (
                      <em className="was">{formatEUR(option.price)}</em>
                    )}
                    {option.savingsLabel && <em>{option.savingsLabel}</em>}
                  </button>
                ))}
              </div>
            )}

            {product.sizes && (
              <div className="size-chips" role="radiogroup" aria-label="Pointure">
                {product.sizes.map((pointure) => (
                  <button
                    key={pointure}
                    type="button"
                    role="radio"
                    aria-checked={pointure === size}
                    className={pointure === size ? "is-on" : ""}
                    onClick={() => setSize(pointure)}
                  >
                    {pointure}
                  </button>
                ))}
              </div>
            )}

            <div className="qty-row">
              <span>Quantité</span>
              <div className="qty">
                <button type="button" onClick={() => setQuantity((value) => Math.max(1, value - 1))} aria-label="Diminuer la quantité">
                  −
                </button>
                <output>{quantity}</output>
                <button type="button" onClick={() => setQuantity((value) => Math.min(12, value + 1))} aria-label="Augmenter la quantité">
                  +
                </button>
              </div>
            </div>

            <button className="btn btn-primary btn-block" type="button" onClick={add}>
              Ajouter au panier · {formatEUR(payable * quantity)}
            </button>
          </div>
        </div>

        <h3 className="subhead">Caractéristiques</h3>
        <table className="specs">
          <tbody>
            {product.specs.map((spec) => (
              <tr key={spec.label}>
                <th scope="row">{spec.label}</th>
                <td>{spec.value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      {zoomed && productPhotoZoom(product)}
      </div>
    </div>,
    document.body,
  );

  function productPhotoZoom(current: NonNullable<typeof product>) {
    const src = productPhoto(current.id, shot);
    if (!src) return null;
    return (
      <div
        className="lightbox"
        role="dialog"
        aria-modal="true"
        aria-label="Photo agrandie"
        onClick={(event) => {
          event.stopPropagation();
          setZoomed(false);
        }}
      >
        <img src={src} alt={`${current.brand} — ${current.name}`} />
      </div>
    );
  }
}
