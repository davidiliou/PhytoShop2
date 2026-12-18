import type { Product } from "../types";

export interface CatalogQuery {
  text: string;
  category: string;
  brand: string;
}

export function normalizeSearch(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{M}/gu, "");
}

export function filterProducts(products: Product[], query: CatalogQuery): Product[] {
  const text = normalizeSearch(query.text.trim());
  return products.filter((product) => {
    if (query.category !== "tous" && product.category !== query.category) return false;
    if (query.brand !== "toutes" && product.brand !== query.brand) return false;
    if (!text) return true;
    const haystack = normalizeSearch(
      [
        product.name,
        product.brand,
        product.tagline,
        product.categoryLabel,
        product.summary,
        ...product.highlights,
      ].join(" "),
    );
    return haystack.includes(text);
  });
}
