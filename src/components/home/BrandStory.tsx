"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const principles = [
  {
    number: "01",
    title: "Choose by the decision",
    copy: "Every tool should make a brewing choice clearer.",
  },
  {
    number: "02",
    title: "Read the useful details",
    copy: "Capacity, material, and use case stay visible.",
  },
  {
    number: "03",
    title: "Improve the next batch",
    copy: "A repeatable process matters more than more gear.",
  },
];

export default function BrandStory() {
  return (
    <section
      aria-labelledby="brewcraft-method-title"
      className="overflow-hidden bg-[#16363C] text-[#F4EDDF]"
    >
      <div className="mx-auto grid max-w-[1440px] lg:grid-cols-[1.02fr_0.98fr]">
        <motion.div
          initial={{ opacity: 0, x: -18 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="px-4 py-20 sm:px-6 lg:px-10 lg:py-28 xl:pr-20"
        >
          <p className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#E4A087]">
            The BrewCraft Method
          </p>
          <h2
            id="brewcraft-method-title"
            className="mt-5 max-w-3xl font-serif text-[clamp(3rem,5.3vw,6rem)] leading-[0.9] tracking-[-0.06em]"
          >
            A better batch starts
            <em className="block font-normal text-[#E4A087]">
              before brew day.
            </em>
          </h2>
          <p className="mt-7 max-w-2xl text-base leading-7 text-[#C2CECA]">
            We organize equipment around the part it plays in your process, so
            the useful details stay visible and the next step stays clear.
          </p>

          <div className="mt-10 border-t border-[#496067]">
            {principles.map((principle) => (
              <div
                key={principle.number}
                className="grid gap-3 border-b border-[#496067] py-5 sm:grid-cols-[56px_0.72fr_1fr] sm:items-start"
              >
                <span className="font-mono text-[9px] font-bold tracking-[0.14em] text-[#E4A087]">
                  {principle.number}
                </span>
                <h3 className="font-serif text-xl">{principle.title}</h3>
                <p className="text-sm leading-6 text-[#AEBDB9]">
                  {principle.copy}
                </p>
              </div>
            ))}
          </div>

          <Link
            href="/about"
            className="group mt-8 inline-flex items-center gap-3 border-b border-[#F4EDDF]/45 pb-1 text-[11px] font-bold uppercase tracking-[0.12em] transition-colors hover:border-[#E4A087] hover:text-[#E4A087]"
          >
            Read our method
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.985 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="relative min-h-[520px] overflow-hidden border-t border-[#496067] bg-[#B9B0A1] lg:min-h-0 lg:border-l lg:border-t-0"
        >
          <div className="absolute inset-0 grid grid-rows-[1fr_0.42fr]">
            <div className="bg-[#D8D3C7]" />
            <div className="bg-[#A9472B]" />
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/products/186acb60.jpg"
            alt="Home brewing equipment selected for a repeatable process"
            className="absolute inset-0 z-10 h-full w-full object-contain p-10 mix-blend-multiply sm:p-16"
          />
          <div className="absolute left-5 top-5 z-20 border border-[#172B31]/25 bg-[#F3EEE3]/90 px-3 py-2 font-mono text-[9px] font-bold uppercase tracking-[0.15em] text-[#172B31] sm:left-8 sm:top-8">
            Method / equipment with purpose
          </div>
          <div className="absolute inset-x-5 bottom-5 z-20 grid grid-cols-3 border border-white/30 bg-[#16363C] font-mono text-[8px] font-bold uppercase tracking-[0.11em] text-[#F4EDDF] sm:inset-x-8 sm:bottom-8">
            <div className="p-4">
              <span className="block text-[#8FA5A0]">Catalog</span>
              <strong className="mt-1 block text-xs font-bold text-[#F4EDDF]">
                100 tools
              </strong>
            </div>
            <div className="border-x border-white/20 p-4">
              <span className="block text-[#8FA5A0]">Categories</span>
              <strong className="mt-1 block text-xs font-bold text-[#F4EDDF]">
                5 stages
              </strong>
            </div>
            <div className="p-4">
              <span className="block text-[#8FA5A0]">Focus</span>
              <strong className="mt-1 block text-xs font-bold text-[#F4EDDF]">
                Small batch
              </strong>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
