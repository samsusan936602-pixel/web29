import type { Metadata } from "next";
import HeroSection from "@/components/home/HeroSection";
import CategoryGrid from "@/components/home/CategoryGrid";
import BestSellers from "@/components/home/BestSellers";
import BrandStory from "@/components/home/BrandStory";
import BatchNotes from "@/components/home/BatchNotes";
import Newsletter from "@/components/home/Newsletter";
import { getBestSellers } from "@/lib/data/products";

export const metadata: Metadata = {
  title: "BrewCraft Lab — Home Brewing Tools for Better Batches",
  description:
    "Dependable fermentation equipment, testing tools, starter kits, and practical guidance for small-batch home brewers.",
  alternates: { canonical: "/" },
};

export default function Home() {
  const bestSellers = getBestSellers();

  return (
    <main className="home-batch-ledger">
      <HeroSection />
      <CategoryGrid />
      <BestSellers products={bestSellers} />
      <BrandStory />
      <BatchNotes />
      <Newsletter />
    </main>
  );
}
