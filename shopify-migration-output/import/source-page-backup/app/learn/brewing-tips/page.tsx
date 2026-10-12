"use client";
import { motion } from "framer-motion";
import Link from "next/link";

const tips = [
  { title: "Temperature Control is Everything", body: "Keep your fermentation between 65-72°F for ales. Temperature swings stress yeast and create off-flavors. Use temperature strips on your vessel." },
  { title: "Take Gravity Readings Regularly", body: "Don't guess — measure. Take original gravity (OG) before fermentation and final gravity (FG) after. The difference tells you your ABV." },
  { title: "Oxygenate Your Wort", body: "Yeast needs oxygen to reproduce. Aerate your wort well before pitching yeast. Shake the fermenter vigorously or use an aeration stone." },
  { title: "Keep a Brewing Journal", body: "Record every batch: recipe, gravity readings, temperatures, tasting notes. You can't improve what you don't track." },
  { title: "Clean Immediately", body: "Don't let residue dry on your equipment. Rinse and clean everything right after use. Dried krausen is notoriously hard to remove." },
  { title: "Patience Pays Off", body: "Rushing fermentation or conditioning leads to inferior brews. Give your beer the time it needs. Good things come to those who wait." },
];

export default function BrewingTipsPage() {
  return (
    <div className="bg-[#0F0B08] min-h-screen">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Link href="/learn" className="text-[#B87333] hover:text-[#D4924A] text-sm mb-6 inline-block">&larr; Back to Learn</Link>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <h1 className="text-3xl lg:text-4xl font-bold text-[#F5F0E6] mb-4">Brewing Tips & Techniques</h1>
          <p className="text-[#9A9A9A] mb-8">Advanced tips to elevate your brewing game.</p>
          <div className="space-y-6">
            {tips.map((tip, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.05 }} className="bg-[#2B2318] border border-[#3A3028] rounded-xl p-6">
                <h2 className="text-lg font-bold text-[#B87333] mb-2">{i + 1}. {tip.title}</h2>
                <p className="text-[#9A9A9A] text-sm leading-relaxed">{tip.body}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
