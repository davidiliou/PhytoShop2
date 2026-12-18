import { describe, expect, it } from "vitest";
import { PRODUCTS } from "../data/products";
import { filterProducts } from "./catalog";

describe("recherche catalogue", () => {
  it("trouve un produit sans tenir compte des accents", () => {
    const found = filterProducts(PRODUCTS, { text: "teleporteur", category: "tous", brand: "toutes" });
    expect(found.map((product) => product.id)).toEqual(["teleflash"]);
  });

  it("croise catégorie et marque", () => {
    const found = filterProducts(PRODUCTS, { text: "", category: "boisson", brand: "Power Ade" });
    expect(found).toHaveLength(1);
    expect(found[0]?.id).toBe("power-ade");
    const none = filterProducts(PRODUCTS, { text: "tanglune", category: "voyage", brand: "toutes" });
    expect(none).toHaveLength(0);
  });
});
