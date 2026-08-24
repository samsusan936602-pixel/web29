"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

const stages = [
  {
    number: "01",
    label: "Prepare",
    detail: "Starter kits and the essentials that make brew day easier to organize.",
    href: "/shop/starter-kits",
    image: "/images/products/86afde85.jpg",
    count: "19 tools",
  },
  {
    number: "02",
    label: "Measure",
    detail: "Testing tools for temperature, gravity, and the readings that guide a batch.",
    href: "/shop/testing-tools",
    image: "/images/products/3d80aca2.jpg",
    count: "20 tools",
  },
  {
    number: "03",
    label: "Ferment",
    detail: "Vessels and accessories for the stage where time does the important work.",
    href: "/shop/fermentation",
    image: "/images/products/5df9a1b5.jpg",
    count: "20 tools",
  },
  {
    number: "04",
    label: "Package",
    detail: "Bottling and presentation tools for a clean, considered finish.",
    href: "/shop/bottling-accessories",
    image: "/images/products/real-ae642646.jpg",
    count: "21 tools",
  },
];

export default function CategoryGrid() {
  return (
    <section
      aria-labelledby="shop-by-stage-title"
      className="border-y border-[#C9C0B2] bg-[#ECE5D9] py-20 text-[#172B31] lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="mb-12 grid gap-8 lg:grid-cols-[1fr_0.48fr] lg:items-end">
          <div>
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#A9472B]">
              Choose by process
            </p>
            <h2
              id="shop-by-stage-title"
              className="mt-4 max-w-4xl font-serif text-[clamp(2.8rem,5vw,5.5rem)] leading-[0.92] tracking-[-0.055em]"
            >
              Shop the way you brew,
              <span className="block italic text-[#A9472B]">
                not the way a catalog is filed.
              </span>
            </h2>
          </div>
          <p className="max-w-lg text-sm leading-7 text-[#526267] lg:justify-self-end">
            Start with the job in front of you. Each stage brings together the
            equipment that supports the next clear decision.
          </p>
        </div>

        <div className="grid border-l border-t border-[#BDB4A6] sm:grid-cols-2 xl:grid-cols-4">
          {stages.map((stage, index) => (
            <motion.article
              key={stage.href}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: index * 0.06, duration: 0.45 }}
              className="group border-b border-r border-[#BDB4A6] bg-[#F3EEE3]"
            >
              <Link href={stage.href} className="block h-full">
                <div className="flex items-center justify-between border-b border-[#C9C0B2] px-5 py-4 font-mono text-[9px] font-bold uppercase tracking-[0.15em]">
                  <span className="text-[#A9472B]">{stage.number} / Stage</span>
                  <span className="text-[#77817D]">{stage.count}</span>
                </div>
                <div className="relative h-56 overflow-hidden bg-[#D8D3C7] sm:h-64">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={stage.image}
                    alt=""
                    className="h-full w-full object-contain p-7 mix-blend-multiply transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="p-5 sm:p-6">
                  <div className="flex items-start justify-between gap-5">
                    <h3 className="font-serif text-3xl tracking-[-0.035em]">
                      {stage.label}
                    </h3>
                    <ArrowUpRight className="mt-1 h-5 w-5 shrink-0 text-[#A9472B] transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
                  </div>
                  <p className="mt-4 min-h-[66px] text-sm leading-6 text-[#58676A]">
                    {stage.detail}
                  </p>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>

        <div className="mt-5 flex flex-col justify-between gap-5 border border-[#BDB4A6] bg-[#DDD5C8] px-6 py-5 sm:flex-row sm:items-center">
          <div>
            <p className="font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-[#6C7774]">
              Between every batch
            </p>
            <p className="mt-1 font-serif text-xl">
              Keep the bench clean, dry, and ready.
            </p>
          </div>
          <Link
            href="/shop/cleaning-tools"
            className="group inline-flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.12em]"
          >
            Shop cleaning tools
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
