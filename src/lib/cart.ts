import { getProduct, POWER_ADE_ID } from "../data/products";
import type { CartItem } from "../types";
import { LOYALTY_ID, memberUnitPrice, offerFor } from "./loyalty";
import { computePowerAdeOffer, type PowerAdeOffer, type PowerAdeUnit } from "./promo";

export const MAX_QTY = 48;

export interface PricedLine {
  key: string;
  productId: string;
  variantId: string;
  size?: number;
  quantity: number;
  unitPrice: number;
  lineTotal: number;
  name: string;
  brand: string;
  variantLabel: string;
  accent: string;
}

export interface CartSummary {
  lines: PricedLine[];
  itemCount: number;
  subtotal: number;
  discount: number;
  loyaltyDiscount: number;
  memberActive: boolean;
  total: number;
  powerAde: PowerAdeOffer;
}

export interface SummaryOptions {
  member?: boolean;
  now?: Date;
}

export interface AddInput {
  productId: string;
  variantId: string;
  size?: number;
  quantity?: number;
}

export function lineKey(item: Pick<CartItem, "productId" | "variantId" | "size">): string {
  return `${item.productId}::${item.variantId}::${item.size ?? ""}`;
}

export function addItem(items: CartItem[], input: AddInput): CartItem[] {
  const product = getProduct(input.productId);
  if (!product) return items;
  const variant = product.variants.find((entry) => entry.id === input.variantId);
  if (!variant) return items;

  let size: number | undefined;
  if (product.sizes) {
    if (input.size == null || !product.sizes.includes(input.size)) return items;
    size = input.size;
  }

  const qty = Math.floor(input.quantity ?? 1);
  if (!Number.isFinite(qty) || qty < 1) return items;

  const key = lineKey({ productId: product.id, variantId: variant.id, size });
  const existing = items.find((item) => lineKey(item) === key);
  const nextQty = Math.min(MAX_QTY, (existing?.quantity ?? 0) + qty);

  if (existing) {
    return items.map((item) => (lineKey(item) === key ? { ...item, quantity: nextQty } : item));
  }

  return [
    ...items,
    { productId: product.id, variantId: variant.id, size, quantity: nextQty },
  ];
}

export function setQuantity(items: CartItem[], key: string, quantity: number): CartItem[] {
  const qty = Math.floor(quantity);
  if (!Number.isFinite(qty) || qty <= 0) {
    return items.filter((item) => lineKey(item) !== key);
  }
  return items.map((item) =>
    lineKey(item) === key ? { ...item, quantity: Math.min(MAX_QTY, qty) } : item,
  );
}

export function removeItem(items: CartItem[], key: string): CartItem[] {
  return items.filter((item) => lineKey(item) !== key);
}

export function summarizeCart(items: CartItem[], options: SummaryOptions = {}): CartSummary {
  const lines: PricedLine[] = [];
  const now = options.now ?? new Date();

  for (const item of items) {
    if (!Number.isFinite(item.quantity) || item.quantity <= 0) continue;
    const product = getProduct(item.productId);
    if (!product) continue;
    const variant = product.variants.find((entry) => entry.id === item.variantId);
    if (!variant) continue;

    let size: number | undefined;
    if (product.sizes) {
      if (item.size == null || !product.sizes.includes(item.size)) continue;
      size = item.size;
    }

    const quantity = Math.min(MAX_QTY, Math.floor(item.quantity));
    lines.push({
      key: lineKey({ productId: product.id, variantId: variant.id, size }),
      productId: product.id,
      variantId: variant.id,
      size,
      quantity,
      unitPrice: variant.price,
      lineTotal: variant.price * quantity,
      name: product.name,
      brand: product.brand,
      variantLabel: variant.label,
      accent: product.accent,
    });
  }

  const memberActive = Boolean(options.member) || lines.some((line) => line.productId === LOYALTY_ID);
  const payable = new Map<string, number>();
  let loyaltyDiscount = 0;

  for (const line of lines) {
    const offer = memberActive ? offerFor(line.productId, now) : undefined;
    const unit = memberUnitPrice(line.unitPrice, offer?.percent, memberActive && line.productId !== LOYALTY_ID);
    payable.set(line.key, unit);
    loyaltyDiscount += (line.unitPrice - unit) * line.quantity;
  }

  const units: PowerAdeUnit[] = [];
  for (const line of lines) {
    if (line.productId !== POWER_ADE_ID) continue;
    const unitPrice = payable.get(line.key) ?? line.unitPrice;
    for (let index = 0; index < line.quantity; index += 1) {
      units.push({
        variantId: line.variantId,
        unitPrice,
        label: line.variantLabel,
      });
    }
  }

  const powerAde = computePowerAdeOffer(units);
  const subtotal = lines.reduce((sum, line) => sum + line.lineTotal, 0);
  const discount = Math.min(subtotal, powerAde.discount);
  const loyalty = Math.min(Math.max(0, subtotal - discount), loyaltyDiscount);

  return {
    lines,
    itemCount: lines.reduce((sum, line) => sum + line.quantity, 0),
    subtotal,
    discount,
    loyaltyDiscount: loyalty,
    memberActive,
    total: Math.max(0, subtotal - discount - loyalty),
    powerAde,
  };
}

export function sanitizeCart(value: unknown): CartItem[] {
  if (!Array.isArray(value)) return [];
  return value.reduce<CartItem[]>((items, entry) => {
    if (!entry || typeof entry !== "object") return items;
    const record = entry as Record<string, unknown>;
    if (typeof record.productId !== "string" || typeof record.variantId !== "string") return items;
    if (typeof record.quantity !== "number" || !Number.isFinite(record.quantity)) return items;
    const size = typeof record.size === "number" && Number.isFinite(record.size) ? record.size : undefined;
    return addItem(items, {
      productId: record.productId,
      variantId: record.variantId,
      size,
      quantity: record.quantity,
    });
  }, []);
}
