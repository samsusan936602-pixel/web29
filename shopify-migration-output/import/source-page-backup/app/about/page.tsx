"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { Target, Heart, Wrench, Users } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="bg-[#0F0B08]">
      {/* Hero */}
      <div className="relative h-[400px] overflow-hidden">
        <img src="/images/hero/hero-about.jpg" alt="About BrewCraft Lab" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 hero-overlay" />
        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-4">
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-4xl lg:text-5xl font-bold text-[#F5F0E6] text-shadow-lg mb-4">
            About BrewCraft Lab
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }} className="text-[#9A9A9A] text-lg max-w-2xl">
            Tools for small batch creators. Born in Denver, Colorado.
          </motion.p>
        </div>
      </div>

      {/* Story */}
      <section className="py-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
          <span className="text-[#B87333] text-xs font-medium tracking-[0.3em] uppercase mb-3 block">Our Story</span>
          <h2 className="text-3xl font-bold text-[#F5F0E6] mb-6">From Garage Brewers to Tool Crafters</h2>
          <div className="space-y-4 text-[#9A9A9A] text-base leading-relaxed">
            <p>BrewCraft Lab started in a Denver garage, just like many of your brewing setups. We were tired of piecing together tools from a dozen different places, never quite finding equipment that felt professional without costing a fortune.</p>
            <p>So we built what we couldn't find: a curated collection of brewing tools, fermentation equipment, and workspace solutions designed specifically for small batch creators. No fluff, no gimmicks — just quality tools that make your brewing better.</p>
            <p>Today, we serve thousands of home brewers across the United States, from first-timers to seasoned experimenters. Every product we carry is tested in our own workshop before it reaches your bench.</p>
          </div>
        </motion.div>
      </section>

      {/* Values */}
      <section className="py-20 bg-[#1A1410]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-[#B87333] text-xs font-medium tracking-[0.3em] uppercase mb-3 block">What We Stand For</span>
            <h2 className="text-3xl font-bold text-[#F5F0E6]">Our Values</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Target, title: "Precision", desc: "Tools that deliver accurate results, every time." },
              { icon: Heart, title: "Passion", desc: "We brew too. We get it. We're here to help." },
              { icon: Wrench, title: "Quality", desc: "Built to last, not to throw away." },
              { icon: Users, title: "Community", desc: "We're all in this craft together." },
            ].map((val, i) => (
              <motion.div key={val.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.1 }} className="bg-[#2B2318] rounded-2xl border border-[#3A3028] p-6 text-center">
                <val.icon className="w-10 h-10 text-[#B87333] mx-auto mb-4" />
                <h3 className="text-[#F5F0E6] font-bold mb-2">{val.title}</h3>
                <p className="text-[#9A9A9A] text-sm">{val.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 text-center">
        <div className="max-w-2xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-[#F5F0E6] mb-4">Ready to Start Brewing?</h2>
          <p className="text-[#9A9A9A] mb-8">Explore our collection of professional brewing tools.</p>
          <Link href="/shop" className="btn-copper px-8 py-4 rounded-lg font-semibold text-sm inline-block">Shop Now</Link>
        </div>
      </section>
    </div>
  );
}