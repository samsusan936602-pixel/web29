import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import CartDrawer from "@/components/layout/CartDrawer";
import CookieConsent from "@/components/layout/CookieConsent";

export const metadata: Metadata = {
  metadataBase: new URL("https://brewcraftlab.com"),
  title: {
    default: "BrewCraft Lab — Tools For Small Batch Creators",
    template: "%s — BrewCraft Lab",
  },
  description:
    "Professional brewing tools, fermentation equipment, and workspace accessories for home brewers. Build, ferment, and perfect your craft.",
  keywords: [
    "home brewing",
    "brewing equipment",
    "fermentation tools",
    "brewing starter kit",
    "home brew supplies",
    "small batch brewing",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    title: "BrewCraft Lab — Tools For Small Batch Creators",
    description: "Professional brewing tools, fermentation equipment, and workspace accessories for home brewers.",
    type: "website",
    locale: "en_US",
    siteName: "BrewCraft Lab",
    images: [{ url: "/images/hero/hero-workspace.jpg", width: 1200, height: 630, alt: "BrewCraft Lab" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "BrewCraft Lab — Tools For Small Batch Creators",
    description: "Professional brewing tools, fermentation equipment, and workspace accessories for home brewers.",
    images: ["/images/hero/hero-workspace.jpg"],
  },
  robots: { index: true, follow: true },
  category: "shopping",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "BrewCraft Lab",
              url: "https://brewcraftlab.com",
              logo: "https://brewcraftlab.com/images/hero/hero-workspace.jpg",
              description: "Professional brewing tools, fermentation equipment, and workspace accessories for home brewers.",
              address: {
                "@type": "PostalAddress",
                addressLocality: "Denver",
                addressRegion: "CO",
                addressCountry: "US",
              },
              contactPoint: {
                "@type": "ContactPoint",
                telephone: "+1-303-555-0142",
                contactType: "customer service",
                email: "support@brewcraftlab.com",
              },
              sameAs: [],
            }),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: "BrewCraft Lab",
              url: "https://brewcraftlab.com",
              potentialAction: {
                "@type": "SearchAction",
                target: "https://brewcraftlab.com/shop?search={search_term_string}",
                "query-input": "required name=search_term_string",
              },
            }),
          }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-[#0F0B08]">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <CartDrawer />
        <CookieConsent />
      </body>
    </html>
  );
}
