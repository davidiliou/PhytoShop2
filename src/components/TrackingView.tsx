import { useMemo, useState } from "react";
import { productPhoto } from "../data/photos";
import {
  advanceTracking,
  currentStep,
  estimatedDelivery,
  searchOrders,
  stepTimestamp,
  TRACKING_STEPS,
  type TrackedOrder,
} from "../lib/tracking";

interface Props {
  orders: TrackedOrder[];
  onChange: (orders: TrackedOrder[]) => void;
}

const dateTime = new Intl.DateTimeFormat("fr-FR", { dateStyle: "medium", timeStyle: "short" });
const dateOnly = new Intl.DateTimeFormat("fr-FR", { dateStyle: "full" });

export function TrackingView({ orders, onChange }: Props) {
  const [query, setQuery] = useState("");
  const visible = useMemo(() => searchOrders(orders, query), [orders, query]);

  const advance = (trackingNumber: string) => {
    onChange(orders.map((order) => (order.trackingNumber === trackingNumber ? advanceTracking(order) : order)));
  };

  return (
    <section className="section" id="tracabilite" data-testid="tracking-view">
      <div className="wrap">
        <div className="section-head">
          <p className="eyebrow">Traçabilité</p>
          <h2>Ce qui a été commandé, où c'est, et quand.</h2>
          <p className="section-lead">
            Chaque commande démo reçoit un numéro PHY-2026. Le parcours part du laboratoire Phytocontrol à Nîmes.
          </p>
        </div>
        <label className="search tracking-search">
          <span className="sr-only">Rechercher un suivi</span>
          <input
            type="search"
            placeholder="Code de suivi ou produit…"
            value={query}
            data-testid="tracking-search"
            onChange={(event) => setQuery(event.target.value)}
          />
        </label>
        {visible.length === 0 ? (
          <p className="empty">Aucun suivi ne correspond.</p>
        ) : (
          <div className="track-list">
            {visible.map((order) => {
              const step = currentStep(order);
              const eta = estimatedDelivery(order);
              const progress = Math.round((order.stepIndex / (TRACKING_STEPS.length - 1)) * 100);
              const lot = order.trackingNumber.replace("PHY-2026-", "LOT-NIM-");
              return (
                <article key={order.trackingNumber} className="track-card slip" data-testid={`order-${order.trackingNumber}`}>
                  <div className="slip-top">
                    <span className="carrier">Phytocontrol Logistique</span>
                    <span>Départ labo · Nîmes</span>
                  </div>
                  <header className="track-head">
                    <div>
                      <p className="brand">Suivi</p>
                      <h3>{order.trackingNumber}</h3>
                      <p className="line-meta">
                        {dateTime.format(new Date(order.createdAt))} · {order.customerName}, {order.city}
                      </p>
                    </div>
                    <span className={`status-badge${step.id === "livre" ? " is-done" : ""}`}>{step.label}</span>
                  </header>
                  <ul className="track-items">
                    {order.items.map((item) => {
                      const photo = productPhoto(item.productId, "live");
                      return (
                        <li key={`${item.productId}-${item.variantLabel}-${item.size ?? ""}`}>
                          {photo && <img src={photo} alt="" />}
                          <span>
                            {item.brand} · {item.name}
                            {item.size ? ` · ${item.size}` : ""} · {item.variantLabel} × {item.quantity}
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                  <div className="slip-meta">
                    <p>Lot {lot}</p>
                    <div className="slip-barcode" aria-hidden="true" />
                  </div>
                  <div className="progress" aria-hidden="true">
                    <span style={{ width: `${progress}%` }} />
                  </div>
                  <dl className="track-where">
                    <div>
                      <dt>Où</dt>
                      <dd>{step.location}</dd>
                    </div>
                    <div>
                      <dt>Quand</dt>
                      <dd>{step.id === "livre" ? "Livré" : dateOnly.format(eta)}</dd>
                    </div>
                  </dl>
                  <ol className="timeline">
                    {TRACKING_STEPS.map((entry, index) => {
                      const state = index < order.stepIndex ? "done" : index === order.stepIndex ? "now" : "wait";
                      return (
                        <li key={entry.id} className={`tl-${state}`}>
                          <span />
                          <div>
                            <strong>{entry.label}</strong>
                            <p>
                              {entry.id === "livre" ? order.city : entry.location}
                              {index <= order.stepIndex ? ` · ${dateTime.format(stepTimestamp(order, index))}` : " · à venir"}
                            </p>
                          </div>
                        </li>
                      );
                    })}
                  </ol>
                  <button
                    className="btn btn-orange"
                    type="button"
                    data-testid={`advance-${order.trackingNumber}`}
                    disabled={order.stepIndex >= TRACKING_STEPS.length - 1}
                    onClick={() => advance(order.trackingNumber)}
                  >
                    Avancer le suivi (démo)
                  </button>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
