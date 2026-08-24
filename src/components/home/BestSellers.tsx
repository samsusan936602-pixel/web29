"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Plus, Star } from "lucide-react";
import { useCartStore } from "@/lib/stores/cart-store";
import type { Product } from "@/lib/types";

function formatCategory(category: string) {
  return category
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

export default function BestSellers({ products }: { products: Product[] }) {
  const addItem = useCartStore((state) => state.addItem);
  const featuredProducts = products.slice(0, 3);

  if (!featuredProducts.length) return null;

  return (
    <section
      aria-labelledby="core-tools-title"
      className="bg-[#F3EEE3] py-20 text-[#172B31] lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-[0.72fr_repeat(3,1fr)] lg:gap-0">
          <div className="flex flex-col justify-between border-[#C5BCAF] lg:border-y lg:border-l lg:p-7 xl:p-9">
            <div>
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#A9472B]">
                Bench-tested favorites
              </p>
              <h2
                id="core-tools-title"
                className="mt-5 font-serif text-[clamp(2.8rem,4.2vw,4.7rem)] leading-[0.9] tracking-[-0.055em]"
              >
                The useful core of a serious setup.
              </h2>
              <p className="mt-6 max-w-sm text-sm leading-7 text-[#58676A]">
                Practical equipment selected from the catalog for clear purpose,
                useful detail, and a permanent place on the bench.
              </p>
            </div>
            <Link
              href="/shop"
              className="group mt-8 inline-flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.12em]"
            >
              View all 100 tools
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          {featuredProducts.map((product, index) => (
            <motion.article
              key={product.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: index * 0.07, duration: 0.45 }}
              className="group flex h-full flex-col border border-[#C5BCAF] bg-[#ECE6DA] lg:border-l-0"
            >
              <Link
                href={`/product/${product.slug}`}
                className="relative block aspect-square overflow-hidden border-b border-[#C5BCAF] bg-[#DDD6CA]"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={product.images[0]}
                  alt={product.name}
                  className="h-full w-full object-contain p-7 mix-blend-multiply transition-transform duration-500 group-hover:scale-[1.045]"
                />
                <span className="absolute left-4 top-4 bg-[#F3EEE3]/90 px-2.5 py-2 font-mono text-[8px] font-bold uppercase tracking-[0.15em] text-[#536267] backdrop-blur-sm">
                  Tool / 0{index + 1}
                </span>
              </Link>

              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <div className="flex items-center justify-between gap-3">
                  <p className="font-mono text-[9px] font-bold uppercase tracking-[0.13em] text-[#A9472B]">
                    {formatCategory(product.category)}
                  </p>
                  <div className="flex items-center gap-1 text-[#A9472B]">
                    <Star className="h-3 w-3 fill-current" />
                    <span className="font-mono text-[9px] font-bold">
                      {product.rating.toFixed(1)}
                    </span>
                  </div>
                </div>

                <Link href={`/product/${product.slug}`} className="mt-4 block">
                  <h3 className="line-clamp-3 min-h-[66px] text-[15px] font-bold leading-[1.45] transition-colors group-hover:text-[#A9472B]">
                    {product.name}
                  </h3>
                </Link>

                <p className="mt-3 font-mono text-[9px] uppercase tracking-[0.1em] text-[#737E7A]">
                  {product.reviewCount} catalog reviews
                </p>

                <div className="mt-auto flex items-end justify-between gap-4 border-t border-[#C5BCAF] pt-5">
                  <div>
                    <p className="font-serif text-2xl tracking-[-0.025em]">
                      ${product.price.toFixed(2)}
                    </p>
                    {product.compareAtPrice && (
                      <p className="mt-1 text-xs text-[#7A817D] line-through">
                        ${product.compareAtPrice.toFixed(2)}
                      </p>
                    )}
                  </div>
                  <button
                    type="button"
                    aria-label={`Add ${product.name} to cart`}
                    onClick={() => addItem(product, 1)}
                    className="inline-flex h-11 items-center gap-2 bg-[#172B31] px-4 text-[10px] font-bold uppercase tracking-[0.11em] text-[#F4EDDF] transition-colors hover:bg-[#A9472B]"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    Add
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
