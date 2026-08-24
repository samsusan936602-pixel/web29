import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us — BrewCraft Lab",
  description: "BrewCraft Lab was born from a simple idea: home brewers deserve professional-grade tools. Learn our story from a Denver garage to serving thousands of brewers.",
  alternates: { canonical: "/about" },
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return children;
}
