import { describe, expect, it } from "vitest";
import {
  advanceTracking,
  createTrackedOrder,
  currentStep,
  estimatedDelivery,
  searchOrders,
  seedOrders,
  TRACKING_STEPS,
} from "./tracking";

describe("traçabilité des commandes", () => {
  it("prépare deux commandes d'exemple exploitables", () => {
    const orders = seedOrders(new Date("2026-12-18T09:30:00"));
    expect(orders.map((order) => order.trackingNumber)).toEqual(["PHY-2026-1842", "PHY-2026-2210"]);
    expect(orders[0]?.items.some((item) => item.name.includes("TANGLUNE") || item.brand === "TANGLUNE")).toBe(true);
    expect(orders[1]?.items.map((item) => item.brand)).toEqual(["Shimadzu", "Pudducc"]);
    expect(currentStep(orders[0]!).label).toBe("Plateforme logistique");
    expect(currentStep(orders[0]!).location).toMatch(/Lyon/);
    expect(currentStep(orders[1]!).label).toBe("Préparation au labo de Nîmes");
  });

  it("retrouve une commande par code de suivi ou par produit", () => {
    const orders = seedOrders();
    expect(searchOrders(orders, "phy-2026-1842")).toHaveLength(1);
    expect(searchOrders(orders, "pudducc").map((order) => order.trackingNumber)).toEqual(["PHY-2026-2210"]);
    expect(searchOrders(orders, "roulettes")).toHaveLength(1);
    expect(searchOrders(orders, "introuvable")).toHaveLength(0);
  });

  it("avance le suivi étape par étape, avec une date estimée", () => {
    const [first] = seedOrders();
    const next = advanceTracking(first!);
    expect(next.stepIndex).toBe(first!.stepIndex + 1);
    expect(currentStep(next).label).toBe("En cours de livraison");
    const delivered = TRACKING_STEPS.reduce((order) => advanceTracking(order), first!);
    expect(currentStep(delivered).id).toBe("livre");
    expect(currentStep(delivered).location).toBe("Lyon");
    expect(advanceTracking(delivered).stepIndex).toBe(delivered.stepIndex);
    const eta = estimatedDelivery(first!);
    expect(eta.getTime()).toBeGreaterThan(new Date(first!.createdAt).getTime());
  });

  it("enregistre une nouvelle commande avec un numéro PHY-2026 unique", () => {
    const created = createTrackedOrder({
      createdAt: new Date("2026-12-18T11:00:00"),
      customerName: "Chloé Adam",
      city: "Bordeaux",
      items: [
        {
          productId: "ia-food",
          name: "Robot cuisinier autonome « IA Food »",
          brand: "Pudducc",
          variantLabel: "IA Food",
          quantity: 1,
        },
      ],
      existingNumbers: ["PHY-2026-1842", "PHY-2026-2210"],
      random: () => 0.42,
    });
    expect(created.trackingNumber).toMatch(/^PHY-2026-\d{4}$/);
    expect(created.trackingNumber).not.toBe("PHY-2026-1842");
    expect(created.stepIndex).toBe(0);
    expect(currentStep(created).location).toMatch(/Nîmes/);
  });
});
