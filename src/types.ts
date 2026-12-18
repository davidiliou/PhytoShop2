export type Accent = "amber" | "iris" | "violet" | "blue" | "orange" | "lab";

export type CategoryId = "mobilite" | "boisson" | "informatique" | "voyage" | "laboratoire" | "restauration" | "fidelite";

export interface ProductVariant {
  id: string;
  label: string;
  price: number;
  compareAt?: number;
  savingsLabel?: string;
  detail: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: CategoryId;
  categoryLabel: string;
  tagline: string;
  summary: string;
  pitch: string[];
  accent: Accent;
  rating: number;
  reviewCount: number;
  sku: string;
  availability: "stock" | "commande";
  variants: ProductVariant[];
  sizes?: number[];
  highlights: string[];
  features: string[];
  specs: ProductSpec[];
  offer?: {
    type: "bogo3plus1";
    badge: string;
  };
}

export interface CartItem {
  productId: string;
  variantId: string;
  size?: number;
  quantity: number;
}
