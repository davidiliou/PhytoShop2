import { describe, expect, it } from "vitest";
import { PRODUCT_LIVE_PHOTOS, PRODUCT_PHOTOS } from "./photos";
import { getProduct, PRODUCTS } from "./products";
import { POWER_ADE_BADGE } from "../lib/promo";

describe("catalogue PhytoShop2", () => {
  it("expose les six produits phares, avec des identifiants uniques", () => {
    const flagship = PRODUCTS.filter((product) => product.category !== "fidelite");
    expect(flagship).toHaveLength(6);
    expect(new Set(flagship.map((product) => product.id)).size).toBe(6);
    expect(flagship.map((product) => product.brand)).toEqual([
      "TANGLUNE",
      "Power Ade",
      "CustomMade",
      "Téléflash",
      "Shimadzu",
      "Pudducc",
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
    const blob = JSON.stringify(shoes);
    expect(blob).toContain("4 roues déployables");
    expect(shoes?.sku).toBe("PHY-TGL-04");
    expect(getProduct("wash-auto")?.sku).toBe("PHY-SHM-WA01");
    expect(Object.keys(PRODUCT_PHOTOS)).toEqual([
      "tanglune",
      "power-ade",
      "custommade",
      "teleflash",
      "wash-auto",
      "ia-food",
    ]);
    expect(Object.keys(PRODUCT_LIVE_PHOTOS)).toEqual(Object.keys(PRODUCT_PHOTOS));
    expect(PRODUCT_LIVE_PHOTOS.tanglune).toBe("/images/tanglune-live.jpg");
    expect(PRODUCT_LIVE_PHOTOS["ia-food"]).toBe("/images/ia-food-live.jpg");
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

  it("ajoute Wash Auto à 60 000 € et le robot IA Food à 4 990 €", () => {
    const washer = getProduct("wash-auto");
    const robot = getProduct("ia-food");
    expect(washer?.brand).toBe("Shimadzu");
    expect(washer?.name).toBe("Wash Auto");
    expect(washer?.variants[0]?.price).toBe(6_000_000);
    expect(washer?.pitch.join(" ")).toMatch(/désinfect/i);
    expect(washer?.summary).toMatch(/jeter|déchet|réutiliser|pollu/i);
    expect(robot?.brand).toBe("Pudducc");
    expect(robot?.name).toContain("IA Food");
    expect(robot?.variants[0]?.price).toBe(499_000);
    expect(robot?.specs.some((spec) => /allerg/i.test(spec.value) || /allerg/i.test(spec.label))).toBe(true);
    expect(robot?.pitch.join(" ")).toMatch(/application/i);
  });

  it("propose la carte de fidélité à 29,90 € par an, hors vitrine des six produits", () => {
    const card = getProduct("fidelite");
    expect(card?.variants[0]?.price).toBe(2990);
    expect(card?.specs.some((spec) => spec.value.includes("29,90"))).toBe(true);
    expect(PRODUCTS.filter((product) => product.category !== "fidelite")).toHaveLength(6);
  });

  it("réserve l'offre 3+1 à Power Ade", () => {
    const flagged = PRODUCTS.filter((product) => product.offer?.type === "bogo3plus1");
    expect(flagged.map((product) => product.id)).toEqual(["power-ade"]);
  });
});
