import { useEffect } from "react";
import { createPortal } from "react-dom";
import { useCart } from "../context/CartContext";
import { formatEUR } from "../lib/money";
import { LOYALTY_LABEL } from "../lib/loyalty";
import { freeOfferLabel, POWER_ADE_NUDGE } from "../lib/promo";
import { ProductPhoto } from "./art/ProductPhoto";

interface Props {
  onCheckout: () => void;
}

export function CartDrawer({ onCheckout }: Props) {
  const { isOpen, closeCart, summary, setQty, remove } = useCart();

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeCart();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, closeCart]);

  if (!isOpen) return null;

  const offerLabel = freeOfferLabel(summary.powerAde.freeCount);

  return createPortal(
    <div className="backdrop backdrop-drawer" onClick={closeCart}>
      <aside
        className="drawer"
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-title"
        data-testid="cart-drawer"
        onClick={(event) => event.stopPropagation()}
      >
        <header className="drawer-head">
          <div>
            <p className="eyebrow">Panier</p>
            <h2 id="cart-title">
            {summary.itemCount} article{summary.itemCount === 1 ? "" : "s"}
          </h2>
          </div>
          <button className="icon-close" type="button" onClick={closeCart} aria-label="Fermer le panier">
            ×
          </button>
        </header>

        {summary.lines.length === 0 ? (
          <p className="empty">Votre panier est vide. Le catalogue n'attend que vous.</p>
        ) : (
          <ul className="cart-lines">
            {summary.lines.map((line) => (
              <li key={line.key} className="cart-line">
                <div className={`thumb accent-${line.accent}`}>
                  <ProductPhoto productId={line.productId} alt="" />
                </div>
                <div>
                  <p className="brand">{line.brand}</p>
                  <p className="line-name">{line.name}</p>
                  <p className="line-meta">
                    {line.variantLabel}
                    {line.size ? ` · Pointure ${line.size}` : ""} · {formatEUR(line.unitPrice)}
                  </p>
                  <div className="line-actions">
                    <div className="qty">
                      <button type="button" aria-label={`Diminuer ${line.name}`} onClick={() => setQty(line.key, line.quantity - 1)}>
                        −
                      </button>
                      <output>{line.quantity}</output>
                      <button type="button" aria-label={`Augmenter ${line.name}`} onClick={() => setQty(line.key, line.quantity + 1)}>
                        +
                      </button>
                    </div>
                    <button className="text-btn" type="button" onClick={() => remove(line.key)}>
                      Retirer
                    </button>
                  </div>
                </div>
                <p className="line-total">{formatEUR(line.lineTotal)}</p>
              </li>
            ))}
          </ul>
        )}

        {offerLabel && (
          <div className="promo-applied" data-testid="cart-promo">
            <p>{offerLabel}</p>
            <ul>
              {summary.powerAde.freeLines.map((free) => (
                <li key={free.variantId}>
                  {free.count} × {free.label} · −{formatEUR(free.amount)}
                </li>
              ))}
            </ul>
          </div>
        )}
        {summary.powerAde.showNudge && (
          <p className="nudge" data-testid="cart-nudge">
            {POWER_ADE_NUDGE}
          </p>
        )}

        <dl className="totals">
          <div>
            <dt>Sous-total</dt>
            <dd>{formatEUR(summary.subtotal)}</dd>
          </div>
          <div>
            <dt>Remise Power Ade</dt>
            <dd data-testid="cart-discount">{summary.discount > 0 ? `−${formatEUR(summary.discount)}` : formatEUR(0)}</dd>
          </div>
          <div>
            <dt>{LOYALTY_LABEL}</dt>
            <dd data-testid="cart-loyalty">{summary.loyaltyDiscount > 0 ? `−${formatEUR(summary.loyaltyDiscount)}` : formatEUR(0)}</dd>
          </div>
          <div className="grand">
            <dt>Total</dt>
            <dd data-testid="cart-total">{formatEUR(summary.total)}</dd>
          </div>
        </dl>

        <button className="btn btn-primary btn-block" type="button" disabled={summary.itemCount === 0} onClick={onCheckout}>
          Commander · démo
        </button>
        <button className="btn btn-ghost btn-block" type="button" onClick={closeCart}>
          Continuer mes achats
        </button>
      </aside>
    </div>,
    document.body,
  );
}
