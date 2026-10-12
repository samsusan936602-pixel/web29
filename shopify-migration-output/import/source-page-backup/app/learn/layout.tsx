import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Learn — Brewing Guides & Tips — BrewCraft Lab",
  description: "Guides, tips, and inspiration for your brewing journey. Beginner guides, advanced techniques, and workspace setup ideas for home brewers.",
  alternates: { canonical: "/learn" },
};

export default function LearnLayout({ children }: { children: React.ReactNode }) {
  return children;
}
