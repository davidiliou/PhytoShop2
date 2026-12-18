import { useCallback, useEffect, useState } from "react";
import { CartDrawer } from "./components/CartDrawer";
import { Catalog } from "./components/Catalog";
import { CheckoutModal } from "./components/CheckoutModal";
import { Contact } from "./components/Contact";
import { FAQ } from "./components/FAQ";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { HowItWorks } from "./components/HowItWorks";
import { LoyaltySection } from "./components/LoyaltySection";
import { Offers } from "./components/Offers";
import { ProductModal } from "./components/ProductModal";
import { Testimonials } from "./components/Testimonials";
import { TrackingView } from "./components/TrackingView";
import { useCart } from "./context/CartContext";
import { LOYALTY_ID } from "./lib/loyalty";
import { createTrackedOrder, type TrackedOrder } from "./lib/tracking";
import { loadOrders, saveOrders } from "./lib/trackingStore";

interface FicheState {
  productId: string;
  variantId: string;
  size?: number;
}

interface PlacedReceipt {
  name: string;
  city: string;
  summary: {
    lines: Array<{
      productId: string;
      name: string;
      brand: string;
      variantLabel: string;
      quantity: number;
      size?: number;
    }>;
  };
}

export function App() {
  const { isOpen, closeCart, member, activateMember } = useCart();
  const [fiche, setFiche] = useState<FicheState | null>(null);
  const [checkout, setCheckout] = useState(false);
  const [view, setView] = useState<"boutique" | "tracabilite">("boutique");
  const [orders, setOrders] = useState<TrackedOrder[]>(() => loadOrders());

  const openFiche = useCallback((productId: string, variantId: string, size?: number) => {
    setView("boutique");
    setFiche({ productId, variantId, size });
  }, []);

  const closeFiche = useCallback(() => setFiche(null), []);

  const goBoutique = useCallback((hash: string) => {
    setView("boutique");
    window.setTimeout(() => {
      if (hash === "#top") window.scrollTo({ top: 0, behavior: "smooth" });
      else document.querySelector(hash)?.scrollIntoView({ behavior: "smooth" });
    }, 40);
  }, []);

  const updateOrders = useCallback((next: TrackedOrder[]) => {
    setOrders(next);
    saveOrders(next);
  }, []);

  const onPlaced = useCallback(
    (receipt: PlacedReceipt) => {
      setOrders((current) => {
        const order = createTrackedOrder({
          createdAt: new Date(),
          customerName: receipt.name,
          city: receipt.city,
          items: receipt.summary.lines.map((line) => ({
            productId: line.productId,
            name: line.name,
            brand: line.brand,
            variantLabel: line.variantLabel,
            quantity: line.quantity,
            size: line.size,
          })),
          existingNumbers: current.map((entry) => entry.trackingNumber),
        });
        const next = [order, ...current];
        saveOrders(next);
        return next;
      });
      if (receipt.summary.lines.some((line) => line.productId === LOYALTY_ID)) activateMember();
    },
    [activateMember],
  );

  useEffect(() => {
    document.body.style.overflow = fiche || isOpen || checkout ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [fiche, isOpen, checkout]);

  return (
    <>
      <div className="topbar">
        <div className="announcement">
          <a href="#offres" onClick={(event) => { event.preventDefault(); goBoutique("#offres"); }}>
            Power Ade · 3 achetées = 1 offerte
          </a>
          <a href="#fidelite" onClick={(event) => { event.preventDefault(); goBoutique("#fidelite"); }}>
            Carte de fidélité · 29,90 € / an
          </a>
        </div>
        <Header
          view={view}
          member={member}
          onBoutique={goBoutique}
          onTracking={() => {
            setView("tracabilite");
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
        />
      </div>
      <main>
        {view === "tracabilite" ? (
          <TrackingView orders={orders} onChange={updateOrders} />
        ) : (
          <>
            <Hero />
            <Offers onOpen={openFiche} />
            <Catalog onOpen={openFiche} />
            <LoyaltySection member={member} onActivate={activateMember} />
            <HowItWorks />
            <Testimonials />
            <FAQ />
            <Contact />
          </>
        )}
      </main>
      <Footer
        onBoutique={goBoutique}
        onTracking={() => {
          setView("tracabilite");
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
      />
      <CartDrawer
        onCheckout={() => {
          closeCart();
          setCheckout(true);
        }}
      />
      {fiche && (
        <ProductModal
          productId={fiche.productId}
          initialVariant={fiche.variantId}
          initialSize={fiche.size}
          onClose={closeFiche}
        />
      )}
      {checkout && <CheckoutModal onClose={() => setCheckout(false)} onPlaced={onPlaced} />}
    </>
  );
}
