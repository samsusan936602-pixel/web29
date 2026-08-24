import type { Category } from "@/lib/types";

export const categories: Category[] = [
  {
    slug: "starter-kits",
    name: "Starter Kits",
    description: "Everything you need to begin your brewing journey. Complete tool sets for beginners to advanced brewers.",
    image: "/images/products/86afde85.jpg",
    subcategories: [
      { slug: "beginner", name: "Beginner Kits" },
      { slug: "advanced", name: "Advanced Kits" },
      { slug: "gift-sets", name: "Gift Sets" },
    ],
  },
  {
    slug: "fermentation",
    name: "Fermentation",
    description: "Professional fermentation vessels, airlocks, tubing, and organization tools for your brew station.",
    image: "/images/products/5df9a1b5.jpg",
    subcategories: [
      { slug: "equipment", name: "Equipment Accessories" },
      { slug: "organization", name: "Organization" },
    ],
  },
  {
    slug: "testing-tools",
    name: "Testing Tools",
    description: "Precision measurement instruments. Hydrometers, refractometers, thermometers, and testing accessories.",
    image: "/images/products/3d80aca2.jpg",
    subcategories: [
      { slug: "testing", name: "Testing Tools" },
      { slug: "temperature", name: "Temperature Control" },
      { slug: "storage", name: "Measurement Storage" },
    ],
  },
  {
    slug: "bottling-accessories",
    name: "Bottling Accessories",
    description: "Bottle labels, carriers, caps organizers, and presentation tools for your finished brew.",
    image: "/images/products/real-ae642646.jpg",
  },
  {
    slug: "cleaning-tools",
    name: "Cleaning Tools",
    description: "Keep your equipment pristine. Brushes, tube cleaners, drying racks, and storage accessories.",
    image: "/images/products/59583c6a.jpg",
  },
];
