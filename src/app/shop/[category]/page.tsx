"use client";

import { useState, useMemo, use } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Star, ShoppingBag } from "lucide-react";
import { products } from "@/lib/data/products";
import { categories } from "@/lib/data/categories";
import { useCartStore } from "@/lib/stores/cart-store";

export default function CategoryPage({ params }: { params: Promise<{ category: string }> }) {
  const { category } = use(params);
  const [sortBy, setSortBy] = useState("featured");
  const addItem = useCartStore((s) => s.addItem);

  const categoryData = categories.find((c) => c.slug === category);

  if (!categoryData) {
    return (
      <div className="bg-[#0F0B08] min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-[#F5F0E6] mb-3">Category Not Found</h1>
          <p className="text-[#9A9A9A] mb-6">The category you're looking for doesn't exist.</p>
          <Link href="/shop" className="btn-copper px-6 py-3 rounded-lg text-sm font-medium inline-block">Browse All Products</Link>
        </div>
      </div>
    );
  }

  const filteredProducts = useMemo(() => {
    let result = products.filter((p) => p.category === category);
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
  }, [category, sortBy]);

  return (
    <div className="bg-[#0F0B08] min-h-screen">
      <div className="relative h-64 lg:h-80 overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={categoryData?.image || "/images/hero/hero-shop.jpg"}
          alt={categoryData?.name || category}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 hero-overlay" />
        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-4">
          <nav className="text-[#9A9A9A] text-xs mb-3">
            <Link href="/" className="hover:text-[#B87333]">Home</Link>
            <span className="mx-2">/</span>
            <Link href="/shop" className="hover:text-[#B87333]">Shop</Link>
            <span className="mx-2">/</span>
            <span className="text-[#B87333]">{categoryData?.name || category}</span>
          </nav>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl lg:text-5xl font-bold text-[#F5F0E6] text-shadow-lg mb-2"
          >
            {categoryData?.name || category}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-[#9A9A9A] text-sm lg:text-base max-w-xl"
          >
            {categoryData?.description}
          </motion.p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {categoryData?.subcategories && (
          <div className="flex flex-wrap gap-2 mb-8">
            <Link href={`/shop/${category}`} className="px-4 py-2 rounded-lg bg-[#B87333] text-[#F5F0E6] text-sm font-medium">All</Link>
              {categoryData.subcategories.map((sub) => (
              <button
                key={sub.slug}
                onClick={() => {
                  const event = new CustomEvent('filter-subcategory', { detail: sub.slug });
                  window.dispatchEvent(event);
                }}
                className="px-4 py-2 rounded-lg bg-[#2B2318] border border-[#3A3028] text-[#9A9A9A] text-sm hover:border-[#B87333] hover:text-[#B87333] transition-all cursor-pointer"
              >
                {sub.name}
              </button>
            ))}
          </div>
        )}

        <div className="flex items-center justify-between mb-6">
          <span className="text-[#9A9A9A] text-sm">{filteredProducts.length} products</span>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="bg-[#2B2318] border border-[#3A3028] rounded-lg px-4 py-2 text-[#F5F0E6] text-sm focus:outline-none focus:border-[#B87333]"
          >
            <option value="featured">Featured</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="rating">Top Rated</option>
          </select>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 lg:gap-6">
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
                  <Link href={`/product/${product.slug}`}>
                    <h3 className="text-[#F5F0E6] text-sm font-medium mb-1 line-clamp-2 group-hover:text-[#B87333] transition-colors min-h-[2.5rem]">{product.name}</h3>
                  </Link>
                  <div className="flex items-center gap-1 mb-2">
                    <Star className="w-3 h-3 fill-[#D4924A] text-[#D4924A]" />
                    <span className="text-[#9A9A9A] text-xs">{product.rating.toFixed(1)}</span>
                  </div>
                  <div className="flex items-center justify-between mt-auto">
                    <span className="text-[#F5F0E6] font-bold text-base">${product.price.toFixed(2)}</span>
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
      </div>
    </div>
  );
}
