import { useState } from "react";
import { useCart } from "../context/CartContext";
import { catalogMemberPrice } from "../lib/loyalty";
import { formatEUR } from "../lib/money";
import { MemberPrice } from "./MemberPrice";
import type { Product } from "../types";
import { stockLabel, type Shot } from "../data/photos";
import { ProductPhoto } from "./art/ProductPhoto";
import { Stars } from "./Stars";

interface Props {
  product: Product;
  onOpen: (productId: string, variantId: string, size?: number) => void;
}

export function ProductCard({ product, onOpen }: Props) {
  const cart = useCart();
  const memberOn = cart.discountsActive;
  const [variantId, setVariantId] = useState(product.variants[0]?.id ?? "");
  const [size, setSize] = useState(product.sizes?.includes(42) ? 42 : product.sizes?.[0]);
  const [quantity, setQuantity] = useState(1);
  const [shot, setShot] = useState<Shot>("live");
  const variant = product.variants.find((entry) => entry.id === variantId) ?? product.variants[0];

  if (!variant) return null;
  const offer = catalogMemberPrice(product.id, variant.price, memberOn);

  const add = () => {
    cart.add({
      productId: product.id,
      variantId: variant.id,
      size: product.sizes ? size : undefined,
      quantity,
    });
  };

  return (
    <article
      className={`product-card${product.id === "teleflash" ? " is-feature" : ""}`}
      data-accent={product.accent}
      data-testid={`product-card-${product.id}`}
    >
      <div className={`art-stage photo-frame accent-${product.accent}`} data-shot={shot}>
        <ProductPhoto productId={product.id} alt={`${product.brand} — ${product.name}`} shot={shot} />
        {product.offer && <span className="ribbon">{product.offer.badge}</span>}
        {product.id === "teleflash" && <span className="ribbon ribbon-blue">Lueur bleue</span>}
        {offer.badge && (
          <span className="member-corner" data-testid={`member-badge-card-${product.id}`}>
            {offer.badge}
          </span>
        )}
        <div className="shot-toggle" role="group" aria-label="Choisir la photo">
          <button type="button" className={shot === "live" ? "is-on" : ""} onClick={() => setShot("live")}>
            En situation
          </button>
          <button type="button" className={shot === "studio" ? "is-on" : ""} onClick={() => setShot("studio")}>
            Studio
          </button>
        </div>
      </div>

      <div className="card-body">
        <div className="card-top">
          <p className="brand">{product.brand}</p>
          <p className="rating-line">
            <Stars value={product.rating} />
            <span>
              {product.rating.toLocaleString("fr-FR", { minimumFractionDigits: 1, maximumFractionDigits: 1 })} ·{" "}
              {product.reviewCount} avis
            </span>
          </p>
        </div>
        <h3>{product.name}</h3>
        <p className="sku-line">Réf. {product.sku}</p>
        <p className={`stock-line${product.availability === "commande" ? " is-order" : ""}`}>{stockLabel(product.availability)}</p>
        <p className="tagline">{product.tagline}</p>
        <p className="summary">{product.summary}</p>

        <div className="price-row">
          <MemberPrice productId={product.id} cents={variant.price} active={memberOn} prominent />
          {variant.compareAt && !memberOn && <p className="compare">{formatEUR(variant.compareAt)}</p>}
          {variant.savingsLabel && <p className="save-chip">{variant.savingsLabel}</p>}
        </div>

        {product.variants.length > 1 && (
          <div className="variant-list" role="radiogroup" aria-label={`Options ${product.brand}`}>
            {product.variants.map((option) => (
              <button
                key={option.id}
                type="button"
                role="radio"
                aria-checked={option.id === variant.id}
                className={`variant-btn${option.id === variant.id ? " is-selected" : ""}`}
                data-testid={`variant-${product.id}-${option.id}`}
                onClick={() => setVariantId(option.id)}
              >
                <span>{option.label}</span>
                <strong>
                  {formatEUR(catalogMemberPrice(product.id, option.price, memberOn).memberCents)}
                </strong>
                {catalogMemberPrice(product.id, option.price, memberOn).badge && (
                  <em className="was">{formatEUR(option.price)}</em>
                )}
                {option.savingsLabel && <em>{option.savingsLabel}</em>}
              </button>
            ))}
          </div>
        )}

        {product.sizes && (
          <label className="size-field">
            Pointure
            <select
              value={size}
              data-testid={`size-${product.id}`}
              onChange={(event) => setSize(Number(event.target.value))}
            >
              {product.sizes.map((pointure) => (
                <option key={pointure} value={pointure}>
                  {pointure}
                </option>
              ))}
            </select>
          </label>
        )}

        <ul className="highlights">
          {product.highlights.slice(0, 3).map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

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

        <div className="card-actions">
          <button className="btn btn-primary" type="button" onClick={add} data-testid={`add-${product.id}`}>
            Ajouter au panier
          </button>
          <button
            className="btn btn-ghost"
            type="button"
            data-testid={`open-${product.id}`}
            onClick={() => onOpen(product.id, variant.id, product.sizes ? size : undefined)}
          >
            Fiche produit
          </button>
        </div>
      </div>
    </article>
  );
}
