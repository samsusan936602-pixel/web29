"use client";

import { useState, use } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Star, ShoppingBag, Minus, Plus, Check, Truck, RotateCcw, Shield } from "lucide-react";
import { getProductBySlug, getRelatedProducts } from "@/lib/data/products";
import { useCartStore } from "@/lib/stores/cart-store";
import { notFound } from "next/navigation";

export default function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const product = getProductBySlug(slug);
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [selectedVariants, setSelectedVariants] = useState<Record<string, string>>({});
  const [addedToCart, setAddedToCart] = useState(false);
  const addItem = useCartStore((s) => s.addItem);

  if (!product) notFound();

  const relatedProducts = getRelatedProducts(product, 4);

  const handleAddToCart = () => {
    addItem(product, quantity, selectedVariants);
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  // JSON-LD Product structured data
  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    sku: product.sku,
    image: product.images.map(img => `https://brewcraftlab.com${img}`),
    offers: {
      "@type": "Offer",
      price: product.price.toFixed(2),
      priceCurrency: "USD",
      availability: "https://schema.org/InStock",
      url: `https://brewcraftlab.com/product/${product.slug}`,
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: product.rating,
      reviewCount: product.reviewCount,
    },
  };

  // JSON-LD BreadcrumbList
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://brewcraftlab.com" },
      { "@type": "ListItem", position: 2, name: "Shop", item: "https://brewcraftlab.com/shop" },
      { "@type": "ListItem", position: 3, name: product.category.replace(/-/g, " "), item: `https://brewcraftlab.com/shop/${product.category}` },
      { "@type": "ListItem", position: 4, name: product.name, item: `https://brewcraftlab.com/product/${product.slug}` },
    ],
  };

  return (
    <div className="bg-[#0F0B08] min-h-screen">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />

      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <nav className="text-[#8A8A8A] text-xs flex items-center gap-2" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-[#B87333]">Home</Link>
          <span>/</span>
          <Link href="/shop" className="hover:text-[#B87333]">Shop</Link>
          <span>/</span>
          <Link href={`/shop/${product.category}`} className="hover:text-[#B87333] capitalize">{product.category.replace(/-/g, " ")}</Link>
          <span>/</span>
          <span className="text-[#B87333]">{product.name}</span>
        </nav>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Images */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="rounded-2xl overflow-hidden bg-[#2B2318] border border-[#3A3028] aspect-square mb-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={product.images[selectedImage]} alt={product.name} className="w-full h-full object-cover" />
            </div>
            {product.images.length > 1 && (
              <div className="flex gap-3">
                {product.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedImage(i)}
                    aria-label={`View image ${i + 1}`}
                    className={`w-20 h-20 rounded-lg overflow-hidden border-2 transition-all ${
                      selectedImage === i ? "border-[#B87333]" : "border-[#3A3028] hover:border-[#8A8A8A]"
                    }`}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={img} alt={`${product.name} ${i + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </motion.div>

          {/* Details */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-2 mb-3">
              <div className="flex items-center gap-0.5">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    className={`w-4 h-4 ${star <= Math.floor(product.rating) ? "fill-[#D4924A] text-[#D4924A]" : "text-[#3A3028]"}`}
                  />
                ))}
              </div>
              <span className="text-[#9A9A9A] text-sm">{product.rating.toFixed(1)} ({product.reviewCount} reviews)</span>
            </div>

            <h1 className="text-2xl lg:text-3xl font-bold text-[#F5F0E6] mb-3">{product.name}</h1>
            <p className="text-[#9A9A9A] text-sm mb-4">{product.description}</p>

            <div className="flex items-center gap-3 mb-6">
              <span className="text-3xl font-bold text-[#F5F0E6]">${product.price.toFixed(2)}</span>
              {product.compareAtPrice && (
                <>
                  <span className="text-[#8A8A8A] text-lg line-through">${product.compareAtPrice.toFixed(2)}</span>
                  <span className="bg-[#B87333]/20 text-[#D4924A] text-xs font-bold px-2 py-1 rounded">
                    Save ${(product.compareAtPrice - product.price).toFixed(2)}
                  </span>
                </>
              )}
            </div>

            {/* SKU */}
            <div className="flex items-center gap-4 mb-6 text-sm">
              <span className="text-[#8A8A8A]">SKU: <span className="text-[#9A9A9A]">{product.sku}</span></span>
              {product.material && (
                <span className="text-[#8A8A8A]">Material: <span className="text-[#9A9A9A]">{product.material}</span></span>
              )}
            </div>

            {/* Variants */}
            {product.variants?.map((variant) => (
              <div key={variant.name} className="mb-5">
                <label className="text-[#F5F0E6] text-sm font-medium mb-2 block">{variant.name}</label>
                <div className="flex flex-wrap gap-2">
                  {variant.options.map((option) => (
                    <button
                      key={option}
                      onClick={() => setSelectedVariants({ ...selectedVariants, [variant.name]: option })}
                      className={`px-4 py-2 rounded-lg text-sm border transition-all ${
                        selectedVariants[variant.name] === option
                          ? "bg-[#B87333] text-[#F5F0E6] border-[#B87333]"
                          : "bg-[#2B2318] text-[#9A9A9A] border-[#3A3028] hover:border-[#B87333]"
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>
            ))}

            {/* Quantity */}
            <div className="mb-6">
              <label className="text-[#F5F0E6] text-sm font-medium mb-2 block">Quantity</label>
              <div className="flex items-center gap-3">
                <button
                  aria-label="Decrease quantity"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-10 h-10 rounded-lg bg-[#2B2318] border border-[#3A3028] flex items-center justify-center text-[#9A9A9A] hover:text-[#B87333] hover:border-[#B87333] transition-all"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="text-[#F5F0E6] text-lg w-12 text-center">{quantity}</span>
                <button
                  aria-label="Increase quantity"
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-10 h-10 rounded-lg bg-[#2B2318] border border-[#3A3028] flex items-center justify-center text-[#9A9A9A] hover:text-[#B87333] hover:border-[#B87333] transition-all"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Add to Cart */}
            <button
              onClick={handleAddToCart}
              className={`w-full py-4 rounded-xl font-semibold text-base flex items-center justify-center gap-2 mb-6 transition-all ${
                addedToCart
                  ? "bg-[#4A7C59] text-[#F5F0E6]"
                  : "btn-copper"
              }`}
            >
              {addedToCart ? (
                <>
                  <Check className="w-5 h-5" />
                  Added to Cart!
                </>
              ) : (
                <>
                  <ShoppingBag className="w-5 h-5" />
                  Add to Cart — ${(product.price * quantity).toFixed(2)}
                </>
              )}
            </button>

            {/* Trust badges */}
            <div className="grid grid-cols-3 gap-4 py-6 border-y border-[#3A3028]">
              {[
                { icon: Truck, label: "Free Shipping", sub: "On orders over $75" },
                { icon: RotateCcw, label: "7-Day Returns", sub: "No questions asked" },
                { icon: Shield, label: "Secure Checkout", sub: "SSL encrypted" },
              ].map((item, i) => (
                <div key={i} className="text-center">
                  <item.icon className="w-6 h-6 text-[#B87333] mx-auto mb-2" />
                  <div className="text-[#F5F0E6] text-xs font-medium">{item.label}</div>
                  <div className="text-[#8A8A8A] text-[10px]">{item.sub}</div>
                </div>
              ))}
            </div>

            {/* Specs */}
            {product.specs.length > 0 && (
              <div className="mt-6">
                <h3 className="text-[#F5F0E6] font-semibold text-sm mb-3">Specifications</h3>
                <div className="space-y-2">
                  {product.specs.map((spec, i) => (
                    <div key={i} className="flex justify-between text-sm border-b border-[#3A3028] pb-2">
                      <span className="text-[#9A9A9A]">{spec.label}</span>
                      <span className="text-[#F5F0E6] font-medium">{spec.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Long description */}
            {product.longDescription && (
              <div className="mt-6">
                <h3 className="text-[#F5F0E6] font-semibold text-sm mb-3">Description</h3>
                <p className="text-[#9A9A9A] text-sm leading-relaxed">{product.longDescription}</p>
              </div>
            )}
          </motion.div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-20">
            <h2 className="text-2xl font-bold text-[#F5F0E6] mb-8">You May Also Like</h2>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
              {relatedProducts.map((rp, i) => (
                <motion.div
                  key={rp.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  className="product-card group"
                >
                  <div className="product-card-gradient rounded-2xl overflow-hidden border border-[#3D342B] hover:border-[#B87333]/50 transition-all flex flex-col h-full">
                    <Link href={`/product/${rp.slug}`} className="block relative aspect-square overflow-hidden bg-[#1A1410] flex-shrink-0">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={rp.images[0]} alt={rp.name} className="product-image w-full h-full object-cover" />
                    </Link>
                    <div className="p-3 lg:p-4 flex flex-col flex-1">
                      <Link href={`/product/${rp.slug}`}>
                        <h3 className="text-[#F5F0E6] text-sm font-medium mb-1 line-clamp-2 group-hover:text-[#B87333] transition-colors min-h-[2.5rem]">{rp.name}</h3>
                      </Link>
                      <span className="text-[#F5F0E6] font-bold text-base mt-auto">${rp.price.toFixed(2)}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
