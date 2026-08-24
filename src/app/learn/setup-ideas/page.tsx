"use client";
import { motion } from "framer-motion";
import Link from "next/link";

export default function SetupIdeasPage() {
  return (
    <div className="bg-[#0F0B08] min-h-screen">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Link href="/learn" className="text-[#B87333] hover:text-[#D4924A] text-sm mb-6 inline-block">&larr; Back to Learn</Link>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <h1 className="text-3xl lg:text-4xl font-bold text-[#F5F0E6] mb-4">Setting Up Your Brew Station</h1>
          <p className="text-[#9A9A9A] mb-8">Workspace ideas and organization tips for home brewers.</p>
          <div className="space-y-6 text-[#9A9A9A] text-base leading-relaxed">
            <section>
              <h2 className="text-xl font-bold text-[#F5F0E6] mb-3">Choose Your Space</h2>
              <p>A dedicated brewing area — whether it's a garage corner, basement shelf, or kitchen counter — keeps you organized and consistent. Look for a spot with stable temperature and easy cleanup access.</p>
            </section>
            <section>
              <h2 className="text-xl font-bold text-[#F5F0E6] mb-3">Organize Your Tools</h2>
              <p>Wall-mounted racks keep frequently-used tools accessible. Drawer organizers for small items like airlocks and stoppers. Label everything — you'll thank yourself later.</p>
            </section>
            <section>
              <h2 className="text-xl font-bold text-[#F5F0E6] mb-3">Protect Your Surfaces</h2>
              <p>A silicone work mat catches spills and protects countertops. A drain tray directs runoff. Trust us — you'll spill, and you'll be glad you prepared.</p>
            </section>
            <section>
              <h2 className="text-xl font-bold text-[#F5F0E6] mb-3">Storage Solutions</h2>
              <p>Stackable storage boxes for bottles and ingredients. A bottle organizer rack for conditioning stock. Clear containers let you see what you have at a glance.</p>
            </section>
            <section>
              <h2 className="text-xl font-bold text-[#F5F0E6] mb-3">Lighting Matters</h2>
              <p>Good lighting helps you spot problems early. A simple LED workbench light makes a world of difference when reading hydrometers or inspecting your brew.</p>
            </section>
            <div className="bg-[#2B2318] border border-[#3A3028] rounded-xl p-6 mt-8">
              <h3 className="text-[#B87333] font-bold mb-2">Build Your Station</h3>
              <p className="text-[#9A9A9A] text-sm mb-4">Explore the tools that support every stage of your brew.</p>
              <Link href="/shop" className="btn-copper px-6 py-3 rounded-lg text-sm font-medium inline-block">Shop Brewing Tools</Link>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
