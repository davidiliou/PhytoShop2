import { describe, expect, it } from "vitest";
import { addItem, lineKey, removeItem, sanitizeCart, setQuantity, summarizeCart } from "./cart";
import { catalogMemberPrice, isoWeekNumber, LOYALTY_LABEL, WEEKLY_ROTATION } from "./loyalty";
import { POWER_ADE_NUDGE, powerAdeMessage } from "./promo";

function weekAlignedDate(): Date {
  const cursor = new Date(Date.UTC(2026, 0, 1));
  for (let day = 0; day < 370; day += 1) {
    const date = new Date(cursor);
    date.setUTCDate(cursor.getUTCDate() + day);
    if (isoWeekNumber(date) % WEEKLY_ROTATION.length === 0) return date;
  }
  throw new Error("semaine introuvable");
}

describe("prix des variantes au panier", () => {
  it("facture Power Ade 50 cL et 1 L au prix du format choisi", () => {
    const half = summarizeCart([{ productId: "power-ade", variantId: "50cl", quantity: 1 }]);
    const liter = summarizeCart([{ productId: "power-ade", variantId: "1l", quantity: 2 }]);
    expect(half.lines[0]?.unitPrice).toBe(250);
    expect(half.total).toBe(250);
    expect(liter.lines[0]?.unitPrice).toBe(450);
    expect(liter.subtotal).toBe(900);
    expect(liter.discount).toBe(0);
    expect(liter.total).toBe(900);
  });

  it("facture Téléflash seul à 8 500 € et la paire à 16 000 €", () => {
    const solo = summarizeCart([{ productId: "teleflash", variantId: "seul", quantity: 1 }]);
    const pair = summarizeCart([{ productId: "teleflash", variantId: "paire", quantity: 1 }]);
    expect(solo.total).toBe(850000);
    expect(pair.total).toBe(1600000);
    expect(pair.lines[0]?.variantLabel).toBe("Par paire");
    expect(solo.total * 2 - pair.total).toBe(100000);
  });

  it("distingue les pointures TANGLUNE et ignore une pointure impossible", () => {
    const items = addItem(
      addItem([], { productId: "tanglune", variantId: "classique", size: 42, quantity: 1 }),
      { productId: "tanglune", variantId: "classique", size: 43, quantity: 1 },
    );
    expect(items).toHaveLength(2);
    const merged = addItem(items, { productId: "tanglune", variantId: "classique", size: 42, quantity: 1 });
    expect(merged.find((item) => item.size === 42)?.quantity).toBe(2);
    expect(summarizeCart([{ productId: "tanglune", variantId: "classique", size: 30, quantity: 1 }]).lines).toHaveLength(0);
    expect(addItem([], { productId: "tanglune", variantId: "classique", quantity: 1 })).toEqual([]);
  });
});

describe("promotion automatique Power Ade dans le panier", () => {
  it("laisse payer 3 bouteilles et signale que la 4e est offerte", () => {
    const summary = summarizeCart([{ productId: "power-ade", variantId: "50cl", quantity: 3 }]);
    expect(summary.powerAde.freeCount).toBe(0);
    expect(summary.discount).toBe(0);
    expect(summary.total).toBe(750);
    expect(summary.powerAde.showNudge).toBe(true);
    expect(powerAdeMessage(summary.powerAde)).toBe(POWER_ADE_NUDGE);
  });

  it("déduit automatiquement 1 bouteille sur 4, et 2 sur 8", () => {
    const four = summarizeCart([{ productId: "power-ade", variantId: "50cl", quantity: 4 }]);
    expect(four.subtotal).toBe(1000);
    expect(four.discount).toBe(250);
    expect(four.total).toBe(750);
    expect(four.powerAde.freeCount).toBe(1);
    expect(four.powerAde.showNudge).toBe(false);

    const eight = summarizeCart([{ productId: "power-ade", variantId: "1l", quantity: 8 }]);
    expect(eight.discount).toBe(900);
    expect(eight.total).toBe(450 * 8 - 900);
    expect(eight.powerAde.freeCount).toBe(2);
  });

  it("applique l'offre sur l'ensemble des formats et offre la moins chère", () => {
    const summary = summarizeCart([
      { productId: "power-ade", variantId: "1l", quantity: 3 },
      { productId: "power-ade", variantId: "50cl", quantity: 1 },
    ]);
    expect(summary.powerAde.quantity).toBe(4);
    expect(summary.discount).toBe(250);
    expect(summary.subtotal).toBe(450 * 3 + 250);
    expect(summary.total).toBe(450 * 3);
    expect(summary.powerAde.freeLines).toEqual([
      { variantId: "50cl", label: "50 cL", count: 1, amount: 250 },
    ]);
  });

  it("compte 3 bouteilles mélangées comme une invitation, pas comme une offre déjà due", () => {
    const summary = summarizeCart([
      { productId: "power-ade", variantId: "50cl", quantity: 2 },
      { productId: "power-ade", variantId: "1l", quantity: 1 },
    ]);
    expect(summary.powerAde.quantity).toBe(3);
    expect(summary.discount).toBe(0);
    expect(summary.powerAde.showNudge).toBe(true);
    expect(summary.total).toBe(250 * 2 + 450);
  });

  it("n'offre pas les autres produits, même en quantité 4", () => {
    const summary = summarizeCart([
      { productId: "tanglune", variantId: "classique", size: 42, quantity: 4 },
      { productId: "custommade", variantId: "aether", quantity: 1 },
      { productId: "power-ade", variantId: "50cl", quantity: 3 },
    ]);
    expect(summary.discount).toBe(0);
    expect(summary.powerAde.showNudge).toBe(true);
    expect(summary.total).toBe(17500 * 4 + 450000 + 750);
  });

  it("retire la ligne quand la quantité tombe à zéro et ignore un panier illisible", () => {
    const added = addItem([], { productId: "power-ade", variantId: "1l", quantity: 2 });
    const key = lineKey(added[0]!);
    expect(setQuantity(added, key, 0)).toEqual([]);
    expect(removeItem(added, key)).toEqual([]);
    expect(summarizeCart([{ productId: "tanglune", variantId: "classique", size: 42, quantity: 1 }], { now: weekAlignedDate() }).loyaltyDiscount).toBe(0);
    expect(sanitizeCart("non")).toEqual([]);
    expect(
      sanitizeCart([
        { productId: "power-ade", variantId: "50cl", quantity: 4 },
        { productId: "inconnu", variantId: "x", quantity: 2 },
        { nope: true },
      ]),
    ).toEqual([{ productId: "power-ade", variantId: "50cl", quantity: 4 }]);
  });
});

describe("carte de fidélité dans le panier", () => {
  const when = weekAlignedDate();

  it("applique la remise hebdomadaire quand la carte est active, même sans être dans le panier", () => {
    const summary = summarizeCart(
      [{ productId: "tanglune", variantId: "classique", size: 42, quantity: 1 }],
      { member: true, now: when },
    );
    expect(summary.memberActive).toBe(true);
    expect(summary.loyaltyDiscount).toBe(2625);
    expect(summary.total).toBe(17500 - 2625);
    expect(LOYALTY_LABEL).toContain("Remise Carte de fidélité");
  });

  it("déclenche la même remise si la carte est seulement dans le panier", () => {
    const summary = summarizeCart(
      [
        { productId: "fidelite", variantId: "annuelle", quantity: 1 },
        { productId: "tanglune", variantId: "classique", size: 42, quantity: 1 },
      ],
      { now: when },
    );
    expect(summary.memberActive).toBe(true);
    expect(summary.loyaltyDiscount).toBe(2625);
    expect(summary.subtotal).toBe(2990 + 17500);
    expect(summary.total).toBe(2990 + 17500 - 2625);
  });

  it("cumule l'offre Power Ade 3+1 avec le prix membre", () => {
    const summary = summarizeCart([{ productId: "power-ade", variantId: "50cl", quantity: 4 }], {
      member: true,
      now: when,
    });
    expect(summary.loyaltyDiscount).toBe(200);
    expect(summary.discount).toBe(200);
    expect(summary.total).toBe(600);
    const shown = catalogMemberPrice("power-ade", 250, true, when);
    expect(summary.loyaltyDiscount).toBe((shown.catalogCents - shown.memberCents) * 4);
  });

  it("n'applique pas la remise deux fois si la carte est déjà active et dans le panier", () => {
    const memberOnly = summarizeCart(
      [{ productId: "tanglune", variantId: "classique", size: 42, quantity: 1 }],
      { member: true, now: when },
    );
    const both = summarizeCart(
      [
        { productId: "fidelite", variantId: "annuelle", quantity: 1 },
        { productId: "tanglune", variantId: "classique", size: 42, quantity: 1 },
      ],
      { member: true, now: when },
    );
    expect(both.loyaltyDiscount).toBe(memberOnly.loyaltyDiscount);
    expect(both.loyaltyDiscount).toBe(2625);
    expect(both.total).toBe(memberOnly.total + 2990);
    expect(catalogMemberPrice("tanglune", 17500, true, when).memberCents).toBe(17500 - both.loyaltyDiscount);
  });
});
