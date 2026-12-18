interface Props {
  onBoutique: (hash: string) => void;
  onTracking: () => void;
}

export function Footer({ onBoutique, onTracking }: Props) {
  return (
    <footer className="site-footer">
      <div className="wrap footer-inner">
        <div>
          <p className="logo-text">PhytoShop2</p>
          <p>Vitrine de démonstration du labo. Aucun paiement réel.</p>
        </div>
        <div className="footer-links">
          <a href="#catalogue" onClick={(event) => { event.preventDefault(); onBoutique("#catalogue"); }}>Catalogue</a>
          <a href="#fidelite" onClick={(event) => { event.preventDefault(); onBoutique("#fidelite"); }}>Fidélité</a>
          <button type="button" className="nav-btn" onClick={onTracking}>Traçabilité</button>
          <a href="#contact" onClick={(event) => { event.preventDefault(); onBoutique("#contact"); }}>Contact</a>
        </div>
        <p className="legal">© 2026 PhytoShop2 · Commande démo · Garantie et livraison décrites à titre d'illustration.</p>
      </div>
    </footer>
  );
}
