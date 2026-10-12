import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Shop All Products — BrewCraft Lab",
  description: "Browse 114+ professional brewing tools, fermentation equipment, testing instruments, and workspace accessories. Free shipping on orders over $75.",
  alternates: { canonical: "/shop" },
};

export default function ShopLayout({ children }: { children: React.ReactNode }) {
  return children;
}
