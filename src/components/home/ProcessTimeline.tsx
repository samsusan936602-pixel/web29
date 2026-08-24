"use client";

import { motion } from "framer-motion";
import { Archive, Beaker, CircleCheck, Thermometer } from "lucide-react";

const steps = [
  { icon: Beaker, number: "01", title: "Set the bench", copy: "Start clean and organize the tools you touch most." },
  { icon: Thermometer, number: "02", title: "Watch the work", copy: "Track temperature and gravity with calm precision." },
  { icon: Archive, number: "03", title: "Finish well", copy: "Bottle, label, store, and make your process repeatable." },
];

export default function ProcessTimeline() {
  return (
    <section className="bg-[#6A7B5E] py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-[#F8F5ED]">
        <div className="flex flex-col md:flex-row gap-6 md:items-end md:justify-between border-b border-[#D6DEC7]/40 pb-10"><div><p className="text-xs font-bold tracking-[0.2em] uppercase text-[#D6DEC7]">A useful ritual</p><h2 className="mt-3 text-4xl sm:text-5xl font-serif tracking-[-0.04em]">Good batches begin with good habits.</h2></div><div className="flex items-center gap-2 text-sm text-[#E8EDE1]"><CircleCheck className="w-4 h-4" /> Tools for every stage</div></div>
        <div className="grid md:grid-cols-3 gap-0 mt-2">
          {steps.map((step, index) => { const Icon = step.icon; return <motion.div key={step.number} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.1 }} className="py-10 md:pr-9 md:mr-9 border-b md:border-b-0 md:border-r last:border-r-0 border-[#D6DEC7]/30"><span className="text-xs font-bold tracking-[0.18em] text-[#D6DEC7]">{step.number}</span><Icon className="w-7 h-7 mt-7 text-[#F2C39A]" /><h3 className="mt-5 text-2xl font-serif">{step.title}</h3><p className="mt-3 max-w-xs text-sm leading-relaxed text-[#E8EDE1]">{step.copy}</p></motion.div>; })}
        </div>
      </div>
    </section>
  );
}
