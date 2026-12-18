import { useState } from "react";
import { useCart } from "../context/CartContext";

const LINKS = [
  { href: "#catalogue", label: "Catalogue" },
  { href: "#offres", label: "Offres" },
  { href: "#pourquoi", label: "Pourquoi" },
  { href: "#avis", label: "Avis" },
  { href: "#faq", label: "FAQ" },
  { href: "#contact", label: "Contact" },
];

export function Header() {
  const { summary, openCart } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <a className="logo" href="#top" onClick={closeMenu}>
        <span className="logo-mark" aria-hidden="true">
          <svg viewBox="0 0 32 32">
            <path d="M16 4c2.2 4.4 2.2 7.6 0 11 4.4-1 7.6-1 11 1.2-4.2 2.2-6.4 5.4-6.4 9.8-2.2-4.4-5.6-6.6-11-7.6 3.4-2.2 5.4-5.4 6.4-14.4z" fill="currentColor" />
            <circle cx="23" cy="9" r="1.5" fill="#ffb020" />
          </svg>
        </span>
        <span>
          PhytoShop<span>2</span>
        </span>
      </a>

      <nav className="desktop-nav" aria-label="Navigation principale">
        {LINKS.map((link) => (
          <a key={link.href} href={link.href}>
            {link.label}
          </a>
        ))}
      </nav>

      <div className="header-actions">
        <button className="cart-btn" type="button" onClick={openCart} data-testid="open-cart">
          <span>Panier</span>
          <span className="badge" data-testid="cart-count">
            {summary.itemCount}
          </span>
        </button>
        <button
          className="burger"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="menu-mobile"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span className="sr-only">{menuOpen ? "Fermer le menu" : "Ouvrir le menu"}</span>
          <span className="burger-bar" />
          <span className="burger-bar" />
          <span className="burger-bar" />
        </button>
      </div>

      {menuOpen && (
        <nav id="menu-mobile" className="mobile-nav" aria-label="Navigation mobile">
          {LINKS.map((link) => (
            <a key={link.href} href={link.href} onClick={closeMenu}>
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
