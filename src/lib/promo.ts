export const POWER_ADE_BADGE = "3 achetées = 1 offerte";
export const POWER_ADE_NUDGE = "Ajoutez-en 1 de plus : elle est offerte !";

export interface PowerAdeUnit {
  variantId: string;
  unitPrice: number;
  label: string;
}

export interface FreeLine {
  variantId: string;
  label: string;
  count: number;
  amount: number;
}

export interface PowerAdeOffer {
  quantity: number;
  freeCount: number;
  discount: number;
  showNudge: boolean;
  freeLines: FreeLine[];
}

/**
 * Offre Power Ade : pour chaque lot de 4 bouteilles (tous formats confondus),
 * une bouteille est offerte. Les unités offertes sont les moins chères du panier.
 * À 3, 7, 11… bouteilles, la suivante est offerte : on le signale.
 */
export function computePowerAdeOffer(units: PowerAdeUnit[]): PowerAdeOffer {
  const quantity = units.length;
  const freeCount = Math.floor(quantity / 4);
  const showNudge = quantity > 0 && quantity % 4 === 3;

  const sorted = [...units].sort(
    (a, b) => a.unitPrice - b.unitPrice || a.variantId.localeCompare(b.variantId),
  );
  const free = sorted.slice(0, freeCount);
  const grouped = new Map<string, FreeLine>();

  for (const unit of free) {
    const current = grouped.get(unit.variantId);
    if (current) {
      current.count += 1;
      current.amount += unit.unitPrice;
    } else {
      grouped.set(unit.variantId, {
        variantId: unit.variantId,
        label: unit.label,
        count: 1,
        amount: unit.unitPrice,
      });
    }
  }

  const freeLines = [...grouped.values()];
  const discount = freeLines.reduce((sum, line) => sum + line.amount, 0);

  return { quantity, freeCount, discount, showNudge, freeLines };
}

export function freeOfferLabel(freeCount: number): string | null {
  if (freeCount === 1) return "Offre 3 achetées = 1 offerte : 1 bouteille offerte";
  if (freeCount > 1) return `Offre 3 achetées = 1 offerte : ${freeCount} bouteilles offertes`;
  return null;
}

export function powerAdeMessage(offer: PowerAdeOffer): string | null {
  if (offer.showNudge) return POWER_ADE_NUDGE;
  return freeOfferLabel(offer.freeCount);
}
