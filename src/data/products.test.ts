import { describe, expect, it } from "vitest";
import { getProduct, PRODUCTS } from "./products";
import { POWER_ADE_BADGE } from "../lib/promo";

describe("catalogue PhytoShop2", () => {
  it("expose les quatre produits phares, avec des identifiants uniques", () => {
    expect(PRODUCTS).toHaveLength(4);
    expect(new Set(PRODUCTS.map((product) => product.id)).size).toBe(4);
    expect(PRODUCTS.map((product) => product.brand)).toEqual([
      "TANGLUNE",
      "Power Ade",
      "CustomMade",
      "Téléflash",
    ]);
  });

  it("renseigne une fiche marketing complète pour chaque produit", () => {
    for (const product of PRODUCTS) {
      expect(product.name.length).toBeGreaterThan(3);
      expect(product.tagline.length).toBeGreaterThan(3);
      expect(product.summary.length).toBeGreaterThan(20);
      expect(product.pitch.length).toBeGreaterThanOrEqual(3);
      expect(product.highlights.length).toBeGreaterThanOrEqual(3);
      expect(product.features.length).toBeGreaterThanOrEqual(3);
      expect(product.specs.length).toBeGreaterThanOrEqual(6);
      expect(product.variants.length).toBeGreaterThanOrEqual(1);
      expect(product.rating).toBeGreaterThanOrEqual(1);
      expect(product.rating).toBeLessThanOrEqual(5);
      expect(product.reviewCount).toBeGreaterThan(0);
      for (const spec of product.specs) {
        expect(spec.label.trim()).not.toBe("");
        expect(spec.value.trim()).not.toBe("");
      }
    }
  });

  it("fixe les chaussures TANGLUNE à 175 €, pointures 36 à 46", () => {
    const shoes = getProduct("tanglune");
    expect(shoes?.name).toBe("Chaussures à roulettes déployables");
    expect(shoes?.variants).toHaveLength(1);
    expect(shoes?.variants[0]?.price).toBe(17500);
    expect(shoes?.sizes).toEqual([36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46]);
    expect(shoes?.specs.some((spec) => spec.value.includes("Bluetooth"))).toBe(true);
    expect(shoes?.specs.some((spec) => /iOS/.test(spec.value) && /Android/.test(spec.value))).toBe(true);
  });

  it("propose Power Ade en 50 cL à 2,50 € et 1 L à 4,50 €, avec l'offre 3+1", () => {
    const drink = getProduct("power-ade");
    expect(drink?.offer?.badge).toBe(POWER_ADE_BADGE);
    expect(drink?.offer?.type).toBe("bogo3plus1");
    const half = drink?.variants.find((variant) => variant.id === "50cl");
    const liter = drink?.variants.find((variant) => variant.id === "1l");
    expect(half?.label).toBe("50 cL");
    expect(half?.price).toBe(250);
    expect(liter?.label).toBe("1 L");
    expect(liter?.price).toBe(450);
  });

  it("affiche le PC CustomMade à 4 500 € avec le moteur IA thermique", () => {
    const pc = getProduct("custommade");
    expect(pc?.name).toBe("PC gamer futuriste à moteur IA");
    expect(pc?.variants[0]?.price).toBe(450000);
    const sheet = pc?.specs.map((spec) => `${spec.label} ${spec.value}`).join(" · ") ?? "";
    expect(sheet).toMatch(/IA/);
    expect(sheet).toMatch(/GPU/);
    expect(sheet).toMatch(/CPU/);
    expect(sheet).toMatch(/Stockage|stockage/);
  });

  it("chiffre Téléflash à 8 500 € seul et 16 000 € la paire, soit 1 000 € d'économie", () => {
    const cabin = getProduct("teleflash");
    const solo = cabin?.variants.find((variant) => variant.id === "seul");
    const pair = cabin?.variants.find((variant) => variant.id === "paire");
    expect(solo?.price).toBe(850000);
    expect(pair?.price).toBe(1600000);
    expect(pair?.compareAt).toBe(1700000);
    expect((solo?.price ?? 0) * 2 - (pair?.price ?? 0)).toBe(100000);
    expect(pair?.savingsLabel).toBe("Économisez 1 000 €");
    expect(cabin?.pitch.join(" ")).toMatch(/lueur bleue/i);
  });

  it("réserve l'offre 3+1 à Power Ade", () => {
    const flagged = PRODUCTS.filter((product) => product.offer?.type === "bogo3plus1");
    expect(flagged.map((product) => product.id)).toEqual(["power-ade"]);
  });
});
