import { describe, expect, it } from "vitest";
import {
  isoWeekNumber,
  LOYALTY_PRICE,
  loyaltyCut,
  memberUnitPrice,
  WEEKLY_ROTATION,
  weeklyOffers,
} from "./loyalty";

function dateInIsoWeek(week: number): Date {
  const cursor = new Date(Date.UTC(2026, 0, 1));
  for (let day = 0; day < 370; day += 1) {
    const date = new Date(cursor);
    date.setUTCDate(cursor.getUTCDate() + day);
    if (date.getUTCFullYear() === 2026 && isoWeekNumber(date) === week) return date;
  }
  throw new Error(`semaine ${week} introuvable`);
}

describe("carte de fidélité et réductions hebdomadaires", () => {
  it("affiche la carte à 29,90 €", () => {
    expect(LOYALTY_PRICE).toBe(2990);
  });

  it("fait tourner trois offres selon le numéro de semaine", () => {
    const week = 6;
    const date = dateInIsoWeek(week);
    const offers = weeklyOffers(date);
    const start = week % WEEKLY_ROTATION.length;
    expect(offers).toEqual([
      WEEKLY_ROTATION[start % WEEKLY_ROTATION.length],
      WEEKLY_ROTATION[(start + 1) % WEEKLY_ROTATION.length],
      WEEKLY_ROTATION[(start + 2) % WEEKLY_ROTATION.length],
    ]);
    const next = weeklyOffers(dateInIsoWeek(week + 1));
    expect(next[0]?.productId).not.toBe(offers[0]?.productId);
  });

  it("calcule le prix membre uniquement quand la carte est active", () => {
    expect(loyaltyCut(17500, 15)).toBe(2625);
    expect(memberUnitPrice(17500, 15, true)).toBe(14875);
    expect(memberUnitPrice(17500, 15, false)).toBe(17500);
    expect(memberUnitPrice(6000000, undefined, true)).toBe(6000000);
  });

  it("ne propose jamais la carte de fidélité elle-même en réduction", () => {
    const date = dateInIsoWeek(3);
    expect(weeklyOffers(date).some((offer) => offer.productId === "fidelite")).toBe(false);
  });
});
