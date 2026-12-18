import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { useCart } from "../context/CartContext";
import { getProduct } from "../data/products";
import { formatEUR } from "../lib/money";
import { ProductArt } from "./art/ProductArt";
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

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  if (!product) return null;
  const variant = product.variants.find((entry) => entry.id === variantId) ?? product.variants[0];
  if (!variant) return null;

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
          <div className={`art-stage art-stage-lg accent-${product.accent}`}>
            <ProductArt productId={product.id} />
            {product.offer && <span className="ribbon">{product.offer.badge}</span>}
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
            <p className="tagline">{product.tagline}</p>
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
              <p className="price">{formatEUR(variant.price)}</p>
              {variant.compareAt && <p className="compare">{formatEUR(variant.compareAt)}</p>}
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
                    <strong>{formatEUR(option.price)}</strong>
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
              Ajouter au panier · {formatEUR(variant.price * quantity)}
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
      </div>
    </div>,
    document.body,
  );
}
