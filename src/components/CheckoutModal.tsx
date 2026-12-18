import { useEffect, useState, type FormEvent } from "react";
import { createPortal } from "react-dom";
import { useCart } from "../context/CartContext";
import type { CartSummary } from "../lib/cart";
import { formatEUR } from "../lib/money";
import { LOYALTY_LABEL } from "../lib/loyalty";
import { freeOfferLabel } from "../lib/promo";

interface Receipt {
  id: string;
  name: string;
  email: string;
  city: string;
  summary: CartSummary;
}

interface Props {
  onClose: () => void;
  onPlaced: (receipt: Receipt) => void;
}

export function CheckoutModal({ onClose, onPlaced }: Props) {
  const { summary, clear } = useCart();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [receipt, setReceipt] = useState<Receipt | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (summary.itemCount === 0) {
      setError("Le panier est vide.");
      return;
    }
    if (!name.trim() || !email.includes("@") || !address.trim() || !city.trim()) {
      setError("Indiquez un nom, un e-mail, une adresse et une ville pour cette démo.");
      return;
    }
    const id = `DEMO-${Date.now().toString(36).toUpperCase()}`;
    const placed = {
      id,
      name: name.trim(),
      email: email.trim(),
      city: city.trim(),
      summary,
    };
    setReceipt(placed);
    onPlaced(placed);
    clear();
    setError("");
  };

  const shown = receipt?.summary ?? summary;
  const offerLabel = freeOfferLabel(shown.powerAde.freeCount);

  return createPortal(
    <div className="backdrop" onClick={onClose}>
      <div
        className="dialog checkout"
        role="dialog"
        aria-modal="true"
        aria-labelledby="checkout-title"
        data-testid="checkout-modal"
        onClick={(event) => event.stopPropagation()}
      >
        <button className="icon-close" type="button" onClick={onClose} aria-label="Fermer la commande">
          ×
        </button>

        {receipt ? (
          <div data-testid="checkout-success">
            <p className="eyebrow">Démonstration</p>
            <h2 id="checkout-title">Commande démo confirmée</h2>
            <p className="demo-banner">Aucun paiement n'a été effectué. Ceci est une commande de démonstration, sans débit.</p>
            <p className="order-id">N° {receipt.id}</p>
            <p>
              Merci {receipt.name}. Un récapitulatif fictif est préparé pour {receipt.email}, à destination de {receipt.city}.
            </p>
            <ReceiptList summary={receipt.summary} offerLabel={offerLabel} />
            <button className="btn btn-primary" type="button" onClick={onClose}>
              Revenir à la boutique
            </button>
          </div>
        ) : (
          <>
            <p className="eyebrow">Paiement fictif</p>
            <h2 id="checkout-title">Commande démo</h2>
            <p className="demo-banner">Aucun paiement réel. PhytoShop2 ne débite rien et n'expédie pas cette commande.</p>
            <form className="stack-form" onSubmit={submit}>
              <label>
                Nom
                <input value={name} onChange={(event) => setName(event.target.value)} autoComplete="name" required />
              </label>
              <label>
                E-mail
                <input value={email} onChange={(event) => setEmail(event.target.value)} type="email" autoComplete="email" required />
              </label>
              <label>
                Adresse
                <input value={address} onChange={(event) => setAddress(event.target.value)} autoComplete="street-address" required />
              </label>
              <label>
                Ville
                <input value={city} onChange={(event) => setCity(event.target.value)} autoComplete="address-level2" required />
              </label>
              {error && <p className="form-error">{error}</p>}
              <ReceiptList summary={shown} offerLabel={offerLabel} />
              <button className="btn btn-primary btn-block" type="submit" data-testid="confirm-demo">
                Confirmer la commande démo
              </button>
            </form>
          </>
        )}
      </div>
    </div>,
    document.body,
  );
}

function ReceiptList({ summary, offerLabel }: { summary: CartSummary; offerLabel: string | null }) {
  return (
    <div className="receipt">
      <ul>
        {summary.lines.map((line) => (
          <li key={line.key}>
            <span>
              {line.brand} · {line.variantLabel}
              {line.size ? ` · ${line.size}` : ""} × {line.quantity}
            </span>
            <span>{formatEUR(line.lineTotal)}</span>
          </li>
        ))}
      </ul>
      {offerLabel && <p className="promo-applied compact">{offerLabel}</p>}
      <p className="receipt-total">
        <span>Total démo</span>
        <strong>{formatEUR(summary.total)}</strong>
      </p>
      {summary.discount > 0 && <p className="savings-note">Économie Power Ade : {formatEUR(summary.discount)}</p>}
      {summary.loyaltyDiscount > 0 && (
        <p className="savings-note">
          {LOYALTY_LABEL} : {formatEUR(summary.loyaltyDiscount)}
        </p>
      )}
    </div>
  );
}
