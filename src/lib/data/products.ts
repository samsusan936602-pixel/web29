import type { Product } from "@/lib/types";
import scrapedData from "@/lib/data/scraped-products.json";

export const products: Product[] = scrapedData as Product[];

export function getBestSellers(): Product[] {
  const bestSellers = products.filter((p) => p.bestSeller);
  if (bestSellers.length >= 5) return bestSellers.slice(0, 5);
  // Fallback: return top-rated products
  return [...products].sort((a, b) => b.rating - a.rating).slice(0, 5);
}

export function getProductsByCategory(category: string): Product[] {
  return products.filter((p) => p.category === category);
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  return products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, limit);
}

export function searchProducts(query: string): Product[] {
  const q = query.toLowerCase();
  return products.filter(
    (p) =>
      p.name.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.tags.some((t) => t.includes(q))
  );
}
