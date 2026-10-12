import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Community — BrewCraft Lab",
  description: "Join thousands of home brewers. Share your craft, learn from others, and connect with the brewing community.",
  alternates: { canonical: "/community" },
};

export default function CommunityLayout({ children }: { children: React.ReactNode }) {
  return children;
}
