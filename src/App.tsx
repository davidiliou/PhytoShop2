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
import { Offers } from "./components/Offers";
import { ProductModal } from "./components/ProductModal";
import { Testimonials } from "./components/Testimonials";
import { useCart } from "./context/CartContext";

interface FicheState {
  productId: string;
  variantId: string;
  size?: number;
}

export function App() {
  const { isOpen, closeCart } = useCart();
  const [fiche, setFiche] = useState<FicheState | null>(null);
  const [checkout, setCheckout] = useState(false);

  const openFiche = useCallback((productId: string, variantId: string, size?: number) => {
    setFiche({ productId, variantId, size });
  }, []);

  const closeFiche = useCallback(() => setFiche(null), []);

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
          <a href="#offres">Power Ade · 3 achetées = 1 offerte</a>
          <a href="#offres">Téléflash par paire · Économisez 1 000 €</a>
        </div>
        <Header />
      </div>
      <main>
        <Hero />
        <Offers onOpen={openFiche} />
        <Catalog onOpen={openFiche} />
        <HowItWorks />
        <Testimonials />
        <FAQ />
        <Contact />
      </main>
      <Footer />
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
      {checkout && <CheckoutModal onClose={() => setCheckout(false)} />}
    </>
  );
}
