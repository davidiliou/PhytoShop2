export const PRODUCT_PHOTOS: Record<string, string> = {
  tanglune: "/images/tanglune.jpg",
  "power-ade": "/images/power-ade.jpg",
  custommade: "/images/custommade-pc.jpg",
  teleflash: "/images/teleflash.jpg",
  "wash-auto": "/images/wash-auto.jpg",
  "ia-food": "/images/ia-food.jpg",
};

export const PRODUCT_LIVE_PHOTOS: Record<string, string> = {
  tanglune: "/images/tanglune-live.jpg",
  "power-ade": "/images/power-ade-live.jpg",
  custommade: "/images/custommade-live.jpg",
  teleflash: "/images/teleflash-live.jpg",
  "wash-auto": "/images/wash-auto-live.jpg",
  "ia-food": "/images/ia-food-live.jpg",
};

export const HERO_PHOTO = "/images/hero-lab.jpg";

export type Shot = "live" | "studio";

export function productPhoto(productId: string, shot: Shot = "studio"): string | undefined {
  if (shot === "live") return PRODUCT_LIVE_PHOTOS[productId] ?? PRODUCT_PHOTOS[productId];
  return PRODUCT_PHOTOS[productId];
}

export function stockLabel(availability: "stock" | "commande"): string {
  return availability === "stock"
    ? "En stock · Expédié sous 24h depuis Nîmes"
    : "Sur commande laboratoire";
}
