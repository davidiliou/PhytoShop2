import { formatEUR } from "./money";
import { catalogMemberPrice } from "./loyalty";

export interface MemberFiche {
  mode: "active" | "teaser";
  badge: string;
  percent: number;
  catalogCents: number;
  memberCents: number;
  savingsCents: number;
  text: string;
}

export interface IntrinsicPromo {
  id: string;
  badge: string;
  text: string;
}

export interface PromoVariant {
  id: string;
  label: string;
  price: number;
  compareAt?: number;
  savingsLabel?: string;
}

/** Texte de la promo membre dans la fiche : actif ou simple invitation. */
export function memberFiche(
  productId: string,
  catalogCents: number,
  member: boolean,
  date: Date = new Date(),
): MemberFiche | null {
  const priced = catalogMemberPrice(productId, catalogCents, true, date);
  if (!priced.badge) return null;
  const savingsCents = priced.catalogCents - priced.memberCents;
  if (member) {
    return {
      mode: "active",
      badge: priced.badge,
      percent: priced.percent,
      catalogCents: priced.catalogCents,
      memberCents: priced.memberCents,
      savingsCents,
      text: `Vous économisez ${formatEUR(savingsCents)}`,
    };
  }
  return {
    mode: "teaser",
    badge: priced.badge,
    percent: priced.percent,
    catalogCents: priced.catalogCents,
    memberCents: priced.memberCents,
    savingsCents,
    text: `Promo Carte de fidélité cette semaine : −${priced.percent} % soit ${formatEUR(priced.memberCents)}`,
  };
}

/** Promos propres au produit, indépendantes de la carte de fidélité. */
export function intrinsicPromos(product: {
  offer?: { badge: string };
  variants: PromoVariant[];
}): IntrinsicPromo[] {
  const promos: IntrinsicPromo[] = [];
  if (product.offer) {
    promos.push({
      id: "offer",
      badge: product.offer.badge,
      text: `${product.offer.badge}, appliquée automatiquement au panier.`,
    });
  }
  for (const variant of product.variants) {
    if (!variant.savingsLabel || variant.compareAt == null) continue;
    promos.push({
      id: variant.id,
      badge: variant.savingsLabel,
      text: `${variant.savingsLabel} : ${variant.label} à ${formatEUR(variant.price)} au lieu de ${formatEUR(variant.compareAt)}.`,
    });
  }
  return promos;
}
