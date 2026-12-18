import { useMemo, useState } from "react";
import { CATEGORIES, catalogProducts, getBrands } from "../data/products";
import { filterProducts } from "../lib/catalog";
import { useCart } from "../context/CartContext";
import { ProductCard } from "./ProductCard";

interface Props {
  onOpen: (productId: string, variantId: string, size?: number) => void;
}

export function Catalog({ onOpen }: Props) {
  const { discountsActive } = useCart();
  const [text, setText] = useState("");
  const [category, setCategory] = useState("tous");
  const [brand, setBrand] = useState("toutes");
  const brands = useMemo(() => getBrands(), []);
  const visible = useMemo(
    () => filterProducts(catalogProducts(), { text, category, brand }),
    [text, category, brand],
  );

  return (
    <section className="section" id="catalogue">
      <div className="wrap">
        <div className="section-head">
          <p className="eyebrow">Catalogue</p>
          <h2>Six pièces, une même exigence.</h2>
          <p className="section-lead">
            Filtrez par univers ou par marque, ouvrez la fiche, choisissez la variante. Les prix affichés sont ceux du
            panier.
          </p>
          {discountsActive && (
            <p className="member-banner" data-testid="member-catalog-banner">
              Carte de fidélité active — vos remises membres de la semaine sont appliquées dans le catalogue et le panier
            </p>
          )}
        </div>

        <div className="toolbar">
          <label className="search">
            <span className="sr-only">Rechercher</span>
            <input
              type="search"
              placeholder="Rechercher un produit, une marque…"
              value={text}
              onChange={(event) => setText(event.target.value)}
            />
          </label>
          <div className="pills" role="tablist" aria-label="Catégories">
            {CATEGORIES.map((entry) => (
              <button
                key={entry.id}
                type="button"
                className={category === entry.id ? "is-on" : ""}
                onClick={() => setCategory(entry.id)}
              >
                {entry.label}
              </button>
            ))}
          </div>
          <label className="brand-field">
            Marque
            <select value={brand} onChange={(event) => setBrand(event.target.value)}>
              <option value="toutes">Toutes</option>
              {brands.map((name) => (
                <option key={name} value={name}>
                  {name}
                </option>
              ))}
            </select>
          </label>
        </div>

        {visible.length === 0 ? (
          <p className="empty">Aucun produit ne correspond. Essayez un autre filtre.</p>
        ) : (
          <div className="catalog-grid">
            {visible.map((product) => (
              <ProductCard key={product.id} product={product} onOpen={onOpen} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
