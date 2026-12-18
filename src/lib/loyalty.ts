export const LOYALTY_ID = "fidelite";
export const LOYALTY_PRICE = 2990;
export const LOYALTY_LABEL = "Remise Carte de fidélité — offres de la semaine";

export interface WeeklyOffer {
  productId: string;
  percent: number;
}

export const WEEKLY_ROTATION: WeeklyOffer[] = [
  { productId: "tanglune", percent: 15 },
  { productId: "power-ade", percent: 20 },
  { productId: "custommade", percent: 8 },
  { productId: "teleflash", percent: 5 },
  { productId: "wash-auto", percent: 10 },
  { productId: "ia-food", percent: 12 },
];

export function isoWeekNumber(date: Date): number {
  const utc = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
  const day = utc.getUTCDay() || 7;
  utc.setUTCDate(utc.getUTCDate() + 4 - day);
  const yearStart = new Date(Date.UTC(utc.getUTCFullYear(), 0, 1));
  return Math.ceil(((utc.getTime() - yearStart.getTime()) / 86_400_000 + 1) / 7);
}

export function weeklyOffers(date: Date): WeeklyOffer[] {
  const start = isoWeekNumber(date) % WEEKLY_ROTATION.length;
  return [0, 1, 2].map((offset) => WEEKLY_ROTATION[(start + offset) % WEEKLY_ROTATION.length]!);
}

export function offerFor(productId: string, date: Date): WeeklyOffer | undefined {
  if (productId === LOYALTY_ID) return undefined;
  return weeklyOffers(date).find((offer) => offer.productId === productId);
}

export function loyaltyCut(catalogCents: number, percent: number): number {
  return Math.round((catalogCents * percent) / 100);
}

export function memberUnitPrice(catalogCents: number, percent: number | undefined, active: boolean): number {
  if (!active || !percent) return catalogCents;
  return catalogCents - loyaltyCut(catalogCents, percent);
}

export function memberOfferLabel(percent: number): string {
  return `−${percent} % Membre`;
}

export interface CatalogMemberPrice {
  percent: number;
  catalogCents: number;
  memberCents: number;
  badge: string | null;
}

/** Prix affiché dans le catalogue et la fiche : une seule remise, identique au panier. */
export function catalogMemberPrice(
  productId: string,
  catalogCents: number,
  active: boolean,
  date: Date = new Date(),
): CatalogMemberPrice {
  const offer = active ? offerFor(productId, date) : undefined;
  if (!offer) {
    return { percent: 0, catalogCents, memberCents: catalogCents, badge: null };
  }
  return {
    percent: offer.percent,
    catalogCents,
    memberCents: memberUnitPrice(catalogCents, offer.percent, true),
    badge: memberOfferLabel(offer.percent),
  };
}
