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
      className="overflow-hidden bg-[#F3EEE3] text-[#F4EDDF]"
    >
      <div className="mx-auto max-w-[1440px] lg:px-0">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="relative isolate overflow-hidden border-y border-[#314B50] lg:min-h-[720px]"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/brand/hero-batch-ledger-workshop-v1.png"
            alt="Home brewer recording a batch in a workshop"
            className="absolute inset-0 -z-20 h-full w-full object-cover object-[72%_center] sm:object-[68%_center]"
          />
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[#0D2429]/25" />

          <div className="grid min-h-[670px] lg:min-h-[720px] lg:grid-cols-[0.52fr_0.48fr]">
            <motion.div
              initial={{ opacity: 0, x: -18 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.08, duration: 0.55, ease: "easeOut" }}
              className="flex min-h-[670px] flex-col justify-between bg-[#10262C]/90 p-7 backdrop-blur-[2px] sm:p-12 lg:min-h-[720px] lg:p-16"
            >
              <div className="flex items-center justify-between gap-6 font-mono text-[10px] font-bold uppercase tracking-[0.16em]">
                <span className="text-[#E4A087]">Built for the next batch</span>
                <span className="text-[#AEBDB9]">Log no. 001—2026</span>
              </div>

              <div className="my-14">
                <p className="mb-7 text-[11px] font-bold uppercase tracking-[0.18em] text-[#BFCBC7]">
                  Equipment for small-batch makers
                </p>
                <h1
                  id="home-hero-title"
                  className="max-w-[760px] font-serif text-[clamp(4rem,7vw,7.6rem)] leading-[0.82] tracking-[-0.065em]"
                >
                  Make something
                  <em className="mt-2 block font-normal text-[#E4A087]">worth sharing.</em>
                </h1>
                <p className="mt-9 max-w-xl text-base leading-7 text-[#D3DEDA] sm:text-lg">
                  Dependable tools, useful specifications, and clear guidance for brewers who care
                  about every decision from setup to pour.
                </p>

                <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                  <Link
                    href="/shop/starter-kits"
                    className="group inline-flex min-h-[52px] items-center justify-center gap-3 bg-[#A9472B] px-6 py-4 text-[12px] font-bold uppercase tracking-[0.12em] text-[#FFF8ED] transition-colors hover:bg-[#C35B3B]"
                  >
                    Build your setup
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </Link>
                  <Link
                    href="/shop"
                    className="group inline-flex min-h-[52px] items-center justify-center gap-3 border border-[#93A5A0] px-6 py-4 text-[12px] font-bold uppercase tracking-[0.12em] text-[#F4EDDF] transition-colors hover:border-[#F4EDDF] hover:bg-[#F4EDDF] hover:text-[#16363C]"
                  >
                    Shop equipment
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </div>

              <div className="border-t border-[#607770] pt-6">
                <p className="mb-4 font-mono text-[9px] font-bold uppercase tracking-[0.15em] text-[#AEBDB9]">
                  Start with a system
                </p>
                <div className="grid gap-2 sm:grid-cols-3">
                  {collectionLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="group flex items-center justify-between border-b border-[#456068] py-2.5 text-[12px] font-bold text-[#F4EDDF] transition-colors hover:border-[#E4A087] hover:text-[#E4A087] sm:border-b-0 sm:py-0"
                    >
                      {link.label}
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </Link>
                  ))}
                </div>
              </div>
            </motion.div>

            <motion.aside
              initial={{ opacity: 0, scale: 0.985 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.15, duration: 0.55, ease: "easeOut" }}
              className="relative flex min-h-[290px] items-end justify-end p-5 sm:p-8 lg:min-h-0"
            >
              <div className="max-w-[290px] border border-white/25 bg-[#10262C]/93 p-5 backdrop-blur-sm sm:p-6">
                <p className="font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-[#E4A087]">
                  The Batch Ledger
                </p>
                <h2 className="mt-4 font-serif text-3xl leading-[0.98] tracking-[-0.04em] text-[#F4EDDF]">
                  Good tools. Clear notes. Better batches.
                </h2>
                <p className="mt-4 text-sm leading-6 text-[#CBD8D4]">
                  A considered workbench for the next small-batch experiment.
                </p>
                <Link
                  href="/shop/fermentation"
                  className="group mt-6 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.12em] text-[#F4EDDF] transition-colors hover:text-[#E4A087]"
                >
                  Explore fermentation equipment
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </Link>
              </div>
            </motion.aside>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
