"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

const collectionLinks = [
  { label: "Starter systems", href: "/shop/starter-kits" },
  { label: "Measurement", href: "/shop/testing-tools" },
  { label: "Fermentation", href: "/shop/fermentation" },
];

export default function HeroSection() {
  return (
    <section
      aria-labelledby="home-hero-title"
      className="overflow-hidden bg-[#F3EEE3] text-[#172B31]"
    >
      <div className="mx-auto max-w-[1440px] px-4 py-5 sm:px-6 sm:py-8 lg:px-10 lg:py-10">
        <div className="grid overflow-hidden border border-[#C9C0B2] lg:grid-cols-[1.04fr_0.96fr]">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="relative flex min-h-[600px] flex-col justify-between border-b border-[#C9C0B2] p-7 sm:min-h-[650px] sm:p-12 lg:min-h-[720px] lg:border-b-0 lg:border-r lg:p-16"
          >
            <div className="flex items-center justify-between gap-6 font-mono text-[10px] font-bold uppercase tracking-[0.16em]">
              <span className="text-[#A9472B]">Built for the next batch</span>
              <span className="text-[#6C7774]">Log no. 001—2026</span>
            </div>

            <div className="my-14">
              <p className="mb-7 text-[11px] font-bold uppercase tracking-[0.18em] text-[#53666A]">
                Equipment for small-batch makers
              </p>
              <h1
                id="home-hero-title"
                className="max-w-[760px] font-serif text-[clamp(4.1rem,8.4vw,8.3rem)] leading-[0.82] tracking-[-0.065em]"
              >
                Make something
                <em className="mt-2 block font-normal text-[#A9472B]">
                  worth sharing.
                </em>
              </h1>
              <p className="mt-9 max-w-xl text-base leading-7 text-[#465A5E] sm:text-lg">
                Dependable tools, useful specifications, and clear guidance for
                brewers who care about every decision from setup to pour.
              </p>

              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/shop/starter-kits"
                  className="group inline-flex min-h-13 items-center justify-center gap-3 bg-[#A9472B] px-6 py-4 text-[12px] font-bold uppercase tracking-[0.12em] text-[#FFF8ED] transition-colors hover:bg-[#873620]"
                >
                  Build your setup
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </Link>
                <Link
                  href="/shop"
                  className="group inline-flex min-h-13 items-center justify-center gap-3 border border-[#87928E] px-6 py-4 text-[12px] font-bold uppercase tracking-[0.12em] transition-colors hover:border-[#172B31] hover:bg-[#172B31] hover:text-[#F4EDDF]"
                >
                  Shop equipment
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>

            <div className="border-t border-[#C9C0B2] pt-6">
              <p className="font-mono text-[9px] font-bold uppercase tracking-[0.17em] text-[#7A817D]">
                Start with a system
              </p>
              <div className="mt-4 flex flex-wrap gap-x-6 gap-y-3">
                {collectionLinks.map((collection) => (
                  <Link
                    key={collection.href}
                    href={collection.href}
                    className="group inline-flex items-center gap-2 text-sm font-bold transition-colors hover:text-[#A9472B]"
                  >
                    {collection.label}
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </Link>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.985 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, ease: "easeOut" }}
            className="relative min-h-[520px] overflow-hidden bg-[#D8D3C7] sm:min-h-[620px] lg:min-h-0"
          >
            <div className="absolute inset-0 grid grid-cols-[0.44fr_0.56fr]">
              <div className="bg-[#C8D0CA]" />
              <div className="bg-[#E5E0D5]" />
            </div>

            <div className="absolute left-5 top-5 z-20 border border-[#172B31]/25 bg-[#F3EEE3]/90 px-3 py-2 font-mono text-[9px] font-bold uppercase tracking-[0.16em] backdrop-blur-sm sm:left-8 sm:top-8">
              Apparatus / fermentation
            </div>

            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/products/5df9a1b5.jpg"
              alt="Stainless steel fermentation vessel"
              className="absolute inset-0 z-10 h-full w-full object-contain p-9 mix-blend-multiply sm:p-14 lg:p-16"
            />

            <div className="absolute inset-x-5 bottom-5 z-20 bg-[#16363C] p-5 text-[#F4EDDF] sm:inset-x-auto sm:bottom-8 sm:right-8 sm:w-[270px] sm:p-6">
              <p className="font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-[#E4A087]">
                Featured equipment
              </p>
              <h2 className="mt-3 font-serif text-2xl leading-tight">
                Stainless fermentation vessel
              </h2>
              <dl className="mt-5 grid grid-cols-2 gap-px border border-white/20 bg-white/20 font-mono text-[9px] uppercase tracking-[0.1em]">
                <div className="bg-[#16363C] p-3">
                  <dt className="text-[#9FB0AC]">Capacity</dt>
                  <dd className="mt-1 text-[#F4EDDF]">8 gallon</dd>
                </div>
                <div className="bg-[#16363C] p-3">
                  <dt className="text-[#9FB0AC]">Material</dt>
                  <dd className="mt-1 text-[#F4EDDF]">Stainless</dd>
                </div>
              </dl>
              <Link
                href="/shop/fermentation"
                className="group mt-5 inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.11em] text-[#F4EDDF]"
              >
                Explore fermentation equipment
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
