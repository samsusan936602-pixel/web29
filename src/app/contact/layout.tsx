import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us — BrewCraft Lab",
  description: "Get in touch with BrewCraft Lab. We're here to help with your brewing journey. Email, phone, and support hours.",
  alternates: { canonical: "/contact" },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
