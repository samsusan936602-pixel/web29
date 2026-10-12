"use client";
import { motion } from "framer-motion";
import Link from "next/link";

export default function BeginnerGuidePage() {
  return (
    <div className="bg-[#0F0B08] min-h-screen">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Link href="/learn" className="text-[#B87333] hover:text-[#D4924A] text-sm mb-6 inline-block">&larr; Back to Learn</Link>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <h1 className="text-3xl lg:text-4xl font-bold text-[#F5F0E6] mb-4">Beginner's Guide to Home Brewing</h1>
          <p className="text-[#9A9A9A] mb-8">Everything you need to know to start your first batch.</p>
          <div className="space-y-6 text-[#9A9A9A] text-base leading-relaxed">
            <section>
              <h2 className="text-xl font-bold text-[#F5F0E6] mb-3">1. Gather Your Tools</h2>
              <p>Before you begin, you'll need a starter kit with a fermentation vessel, hydrometer, thermometer, airlock, and cleaning supplies. Check out our <Link href="/shop/starter-kits" className="text-[#B87333]">Starter Kits</Link> to get everything in one package.</p>
            </section>
            <section>
              <h2 className="text-xl font-bold text-[#F5F0E6] mb-3">2. Sanitize Everything</h2>
              <p>The #1 rule of home brewing: cleanliness is king. Sanitize all equipment before and after use. A single contaminated batch can ruin weeks of work.</p>
            </section>
            <section>
              <h2 className="text-xl font-bold text-[#F5F0E6] mb-3">3. Measure Your Ingredients</h2>
              <p>Use precise measurements for all ingredients. Your hydrometer will help you track sugar content and potential alcohol by volume (ABV).</p>
            </section>
            <section>
              <h2 className="text-xl font-bold text-[#F5F0E6] mb-3">4. Ferment with Patience</h2>
              <p>Transfer your mixture to the fermentation vessel, seal with an airlock, and wait. Most brews take 1-2 weeks for primary fermentation. Monitor temperature regularly.</p>
            </section>
            <section>
              <h2 className="text-xl font-bold text-[#F5F0E6] mb-3">5. Bottle and Enjoy</h2>
              <p>Once fermentation is complete (check with your hydrometer), bottle your brew and let it condition. Then chill, pour, and enjoy your creation!</p>
            </section>
            <div className="bg-[#2B2318] border border-[#3A3028] rounded-xl p-6 mt-8">
              <h3 className="text-[#B87333] font-bold mb-2">Ready to Start?</h3>
              <p className="text-[#9A9A9A] text-sm mb-4">Get everything you need in one of our complete starter kits.</p>
              <Link href="/shop/starter-kits" className="btn-copper px-6 py-3 rounded-lg text-sm font-medium inline-block">Shop Starter Kits</Link>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
