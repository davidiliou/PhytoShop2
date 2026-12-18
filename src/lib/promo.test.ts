import { describe, expect, it } from "vitest";
import {
  computePowerAdeOffer,
  POWER_ADE_NUDGE,
  powerAdeMessage,
  type PowerAdeUnit,
} from "./promo";

function units(count: number, variantId: string, unitPrice: number, label: string): PowerAdeUnit[] {
  return Array.from({ length: count }, () => ({ variantId, unitPrice, label }));
}

describe("offre Power Ade 3 achetées = 1 offerte", () => {
  it("n'offre rien en dessous de 4 bouteilles", () => {
    expect(computePowerAdeOffer([])).toMatchObject({
      quantity: 0,
      freeCount: 0,
      discount: 0,
      showNudge: false,
    });
    const three = computePowerAdeOffer(units(3, "50cl", 250, "50 cL"));
    expect(three.freeCount).toBe(0);
    expect(three.discount).toBe(0);
    expect(three.showNudge).toBe(true);
    expect(powerAdeMessage(three)).toBe(POWER_ADE_NUDGE);
  });

  it("offre 1 bouteille toutes les 4, et 2 toutes les 8", () => {
    const four = computePowerAdeOffer(units(4, "50cl", 250, "50 cL"));
    expect(four.freeCount).toBe(1);
    expect(four.discount).toBe(250);
    expect(four.showNudge).toBe(false);
    expect(powerAdeMessage(four)).toBe("Offre 3 achetées = 1 offerte : 1 bouteille offerte");

    const eight = computePowerAdeOffer(units(8, "1l", 450, "1 L"));
    expect(eight.freeCount).toBe(2);
    expect(eight.discount).toBe(900);
    expect(eight.showNudge).toBe(false);
    expect(powerAdeMessage(eight)).toBe("Offre 3 achetées = 1 offerte : 2 bouteilles offertes");
  });

  it("relance l'invitation quand il manque une bouteille pour le lot suivant", () => {
    const seven = computePowerAdeOffer(units(7, "50cl", 250, "50 cL"));
    expect(seven.freeCount).toBe(1);
    expect(seven.discount).toBe(250);
    expect(seven.showNudge).toBe(true);
    expect(powerAdeMessage(seven)).toBe(POWER_ADE_NUDGE);

    const eleven = computePowerAdeOffer(units(11, "1l", 450, "1 L"));
    expect(eleven.freeCount).toBe(2);
    expect(eleven.showNudge).toBe(true);
  });

  it("offre les bouteilles les moins chères quand les formats sont mélangés", () => {
    const mixed = computePowerAdeOffer([
      ...units(3, "1l", 450, "1 L"),
      ...units(1, "50cl", 250, "50 cL"),
    ]);
    expect(mixed.quantity).toBe(4);
    expect(mixed.freeCount).toBe(1);
    expect(mixed.discount).toBe(250);
    expect(mixed.freeLines).toEqual([
      { variantId: "50cl", label: "50 cL", count: 1, amount: 250 },
    ]);

    const twoFree = computePowerAdeOffer([
      ...units(5, "1l", 450, "1 L"),
      ...units(3, "50cl", 250, "50 cL"),
    ]);
    expect(twoFree.freeCount).toBe(2);
    expect(twoFree.discount).toBe(500);
    expect(twoFree.freeLines[0]).toMatchObject({ variantId: "50cl", count: 2, amount: 500 });
  });

  it("ne propose pas l'invitation à 1, 2, 4 ou 5 bouteilles", () => {
    for (const count of [1, 2, 4, 5, 6, 8]) {
      expect(computePowerAdeOffer(units(count, "50cl", 250, "50 cL")).showNudge).toBe(false);
    }
  });
});
