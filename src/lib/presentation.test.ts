import { describe, expect, it } from "vitest";
import { getProduct } from "../data/products";
import { isoWeekNumber, WEEKLY_ROTATION } from "./loyalty";
import { summarizeCart } from "./cart";
import { intrinsicPromos, memberFiche } from "./presentation";

function dateInIsoWeek(week: number): Date {
  const cursor = new Date(Date.UTC(2026, 0, 1));
  for (let day = 0; day < 370; day += 1) {
    const date = new Date(cursor);
    date.setUTCDate(cursor.getUTCDate() + day);
    if (date.getUTCFullYear() === 2026 && isoWeekNumber(date) === week) return date;
  }
  throw new Error(`semaine ${week} introuvable`);
}

function spaces(value: string): string {
  return value.replace(/\s/g, " ");
}

describe("promos dans la fiche produit", () => {
  const when = dateInIsoWeek(6);
  const washWeek = dateInIsoWeek(3);

  it("détaille le prix membre, le prix barré et l'économie quand la carte est active", () => {
    expect(isoWeekNumber(when) % WEEKLY_ROTATION.length).toBe(0);
    expect(isoWeekNumber(washWeek) % WEEKLY_ROTATION.length).toBe(3);
    const fiche = memberFiche("wash-auto", 6_000_000, true, washWeek);
    expect(fiche?.mode).toBe("active");
    expect(fiche?.badge).toBe("−10 % Membre");
    expect(fiche?.catalogCents).toBe(6_000_000);
    expect(fiche?.memberCents).toBe(5_400_000);
    expect(fiche?.savingsCents).toBe(600_000);
    expect(spaces(fiche?.text ?? "")).toBe("Vous économisez 6 000,00 €");

    const solo = memberFiche("power-ade", 250, true, when);
    expect(solo?.memberCents).toBe(200);
    const liter = memberFiche("power-ade", 450, true, when);
    expect(liter?.memberCents).toBe(360);
    const pair = memberFiche("teleflash", 1_600_000, true, washWeek);
    expect(pair?.badge).toBe("−5 % Membre");
    expect(pair?.memberCents).toBe(1_520_000);
  });

  it("propose l'offre membre dans la fiche tant que la carte n'est pas active", () => {
    const fiche = memberFiche("wash-auto", 6_000_000, false, washWeek);
    expect(fiche?.mode).toBe("teaser");
    expect(spaces(fiche?.text ?? "")).toBe("Promo Carte de fidélité cette semaine : −10 % soit 54 000,00 €");
    expect(memberFiche("ia-food", 499_000, false, washWeek)?.badge).toBe("−12 % Membre");
  });

  it("met en avant les promos propres à Power Ade et à Téléflash", () => {
    const drink = getProduct("power-ade");
    const cabin = getProduct("teleflash");
    expect(intrinsicPromos(drink!).map((promo) => promo.badge)).toEqual(["3 achetées = 1 offerte"]);
    expect(intrinsicPromos(cabin!).map((promo) => promo.badge)).toEqual(["Économisez 1 000 €"]);
    expect(spaces(intrinsicPromos(cabin!)[0]?.text ?? "")).toContain("16 000,00 €");
    expect(spaces(intrinsicPromos(cabin!)[0]?.text ?? "")).toContain("17 000,00 €");
  });

  it("aligne la fiche membre et le panier sur la même économie, sans la doubler", () => {
    const fiche = memberFiche("tanglune", 17500, true, when);
    const cart = summarizeCart(
      [
        { productId: "fidelite", variantId: "annuelle", quantity: 1 },
        { productId: "tanglune", variantId: "classique", size: 42, quantity: 1 },
      ],
      { member: true, now: when },
    );
    expect(cart.loyaltyDiscount).toBe(fiche?.savingsCents);
    expect(cart.total).toBe(2990 + (fiche?.memberCents ?? 0));
  });
});
