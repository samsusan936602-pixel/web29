"use client";

import { useState, useMemo, useEffect } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Star, ShoppingBag, SlidersHorizontal } from "lucide-react";
import { products, searchProducts } from "@/lib/data/products";
import { categories } from "@/lib/data/categories";
import { useCartStore } from "@/lib/stores/cart-store";

const sortOptions = [
  { value: "featured", label: "Featured" },
  { value: "price-low", label: "Price: Low to High" },
  { value: "price-high", label: "Price: High to Low" },
  { value: "rating", label: "Top Rated" },
];

export default function ShopPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [sortBy, setSortBy] = useState("featured");
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 350]);
  const [showFilters, setShowFilters] = useState(false);
  const addItem = useCartStore((s) => s.addItem);

  // Check URL for search query on mount
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const q = params.get("search");
    if (q) setSearchQuery(q);
  }, []);

  const filteredProducts = useMemo(() => {
    let result = searchQuery ? searchProducts(searchQuery) : [...products];
    if (selectedCategory !== "all") {
      result = result.filter((p) => p.category === selectedCategory);
    }
    result = result.filter((p) => p.price >= priceRange[0] && p.price <= priceRange[1]);
    switch (sortBy) {
      case "price-low":
        result.sort((a, b) => a.price - b.price);
        break;
      case "price-high":
        result.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        result.sort((a, b) => b.rating - a.rating);
        break;
    }
    return result;
  }, [selectedCategory, sortBy, priceRange, searchQuery]);

  return (
    <div className="bg-[#0F0B08] min-h-screen">
      {/* Hero */}
      <div className="relative h-64 lg:h-80 overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/hero/hero-shop.jpg"
          alt="Shop"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 hero-overlay" />
        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-4">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl lg:text-5xl font-bold text-[#F5F0E6] text-shadow-lg mb-2"
          >
            All Products
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-[#9A9A9A] text-sm lg:text-base"
          >
            {filteredProducts.length} products available
          </motion.p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-8">
          {/* Sidebar Filters */}
          <aside className={`${showFilters ? "block" : "hidden"} lg:block w-full lg:w-64 flex-shrink-0`}>
            <div className="sticky top-24 space-y-6">
              <div>
                <h3 className="text-[#F5F0E6] font-semibold text-sm mb-3 uppercase tracking-wider">Categories</h3>
                <div className="space-y-1">
                  <button
                    onClick={() => setSelectedCategory("all")}
                    className={`block w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                      selectedCategory === "all" ? "bg-[#B87333]/20 text-[#B87333]" : "text-[#9A9A9A] hover:bg-[#2B2318] hover:text-[#F5F0E6]"
                    }`}
                  >
                    All Products
                  </button>
                  {categories.map((cat) => (
                    <button
                      key={cat.slug}
                      onClick={() => setSelectedCategory(cat.slug)}
                      className={`block w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                        selectedCategory === cat.slug ? "bg-[#B87333]/20 text-[#B87333]" : "text-[#9A9A9A] hover:bg-[#2B2318] hover:text-[#F5F0E6]"
                      }`}
                    >
                      {cat.name}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-[#F5F0E6] font-semibold text-sm mb-3 uppercase tracking-wider">Price Range</h3>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-[#9A9A9A] text-sm">
                    <span>${priceRange[0]}</span>
                    <span>—</span>
                    <span>${priceRange[1]}</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="350"
                    value={priceRange[1]}
                    onChange={(e) => setPriceRange([0, Number(e.target.value)])}
                    className="w-full accent-[#B87333]"
                  />
                </div>
              </div>
            </div>
          </aside>

          {/* Products Grid */}
          <div className="flex-1">
            {/* Toolbar */}
            <div className="flex items-center justify-between mb-6 gap-4">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="lg:hidden flex items-center gap-2 text-[#F5F0E6] text-sm"
              >
                <SlidersHorizontal className="w-4 h-4" />
                Filters
              </button>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-[#2B2318] border border-[#3A3028] rounded-lg px-4 py-2 text-[#F5F0E6] text-sm focus:outline-none focus:border-[#B87333] ml-auto"
              >
                {sortOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
              </select>
            </div>

            {/* Grid */}
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
              {filteredProducts.map((product, i) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: Math.min(i * 0.03, 0.6) }}
                  className="product-card group"
                >
                  <div className="product-card-gradient rounded-2xl overflow-hidden border border-[#3D342B] hover:border-[#B87333]/50 transition-all flex flex-col h-full">
                    <Link href={`/product/${product.slug}`} className="block relative aspect-square overflow-hidden bg-[#1A1410] flex-shrink-0">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={product.images[0]} alt={product.name} className="product-image w-full h-full object-cover" />
                      {product.compareAtPrice && (
                        <span className="absolute top-3 left-3 bg-[#B87333] text-[#F5F0E6] text-[10px] font-bold px-2 py-1 rounded">SALE</span>
                      )}
                    </Link>
                    <div className="p-3 lg:p-4 flex flex-col flex-1">
                      <span className="text-[#8A8A8A] text-[10px] uppercase tracking-wider">{product.category.replace(/-/g, " ")}</span>
                      <Link href={`/product/${product.slug}`}>
                        <h3 className="text-[#F5F0E6] text-sm font-medium mb-1 line-clamp-2 group-hover:text-[#B87333] transition-colors min-h-[2.5rem]">
                          {product.name}
                        </h3>
                      </Link>
                      <div className="flex items-center gap-1 mb-2">
                        <Star className="w-3 h-3 fill-[#D4924A] text-[#D4924A]" />
                        <span className="text-[#9A9A9A] text-xs">{product.rating.toFixed(1)}</span>
                        <span className="text-[#8A8A8A] text-xs">({product.reviewCount})</span>
                      </div>
                      <div className="flex items-center justify-between mt-auto">
                        <div className="flex items-center gap-1">
                          <span className="text-[#F5F0E6] font-bold text-base">${product.price.toFixed(2)}</span>
                          {product.compareAtPrice && (
                            <span className="text-[#8A8A8A] text-xs line-through">${product.compareAtPrice.toFixed(2)}</span>
                          )}
                        </div>
                        <button
                          onClick={() => addItem(product, 1)}
                          className="w-8 h-8 rounded-lg bg-[#1A1410] border border-[#3A3028] flex items-center justify-center text-[#9A9A9A] hover:text-[#F5F0E6] hover:bg-[#B87333] hover:border-[#B87333] transition-all"
                        >
                          <ShoppingBag className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {filteredProducts.length === 0 && (
              <div className="text-center py-20">
                <p className="text-[#9A9A9A] mb-4">No products found matching your criteria.</p>
                <button
                  onClick={() => { setSelectedCategory("all"); setPriceRange([0, 350]); }}
                  className="btn-copper px-6 py-3 rounded-lg text-sm font-medium"
                >
                  Reset Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
