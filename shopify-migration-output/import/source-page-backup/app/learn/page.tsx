"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { BookOpen, Lightbulb, Wrench } from "lucide-react";

const guides = [
  { icon: BookOpen, title: "Beginner's Guide to Home Brewing", desc: "Everything you need to know to start your first batch.", href: "/learn/beginner-guide", image: "/images/hero/learn-beginner.jpg" },
  { icon: Lightbulb, title: "Brewing Tips & Techniques", desc: "Advanced tips to elevate your brewing game.", href: "/learn/brewing-tips", image: "/images/hero/learn-tips.jpg" },
  { icon: Wrench, title: "Setting Up Your Brew Station", desc: "Workspace ideas and organization tips.", href: "/learn/setup-ideas", image: "/images/hero/learn-setup.jpg" },
];

export default function LearnPage() {
  return (
    <div className="bg-[#0F0B08]">
      <div className="relative h-[300px] overflow-hidden">
        <img src="/images/hero/aa2f38e6.jpg" alt="Learn" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 hero-overlay" />
        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-4">
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-4xl lg:text-5xl font-bold text-[#F5F0E6] text-shadow-lg mb-2">Learn</motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }} className="text-[#9A9A9A]">Guides, tips, and inspiration for your brewing journey.</motion.p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-3 gap-6">
          {guides.map((guide, i) => (
            <motion.div key={guide.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.1 }}>
              <Link href={guide.href} className="category-card group block rounded-2xl overflow-hidden bg-[#2B2318] border border-[#3A3028] hover:border-[#B87333]/50 transition-all">
                <div className="aspect-video overflow-hidden">
                  <img src={guide.image} alt={guide.title} className="w-full h-full object-cover" />
                </div>
                <div className="p-6">
                  <guide.icon className="w-8 h-8 text-[#B87333] mb-3" />
                  <h3 className="text-[#F5F0E6] font-bold text-lg mb-2 group-hover:text-[#B87333] transition-colors">{guide.title}</h3>
                  <p className="text-[#9A9A9A] text-sm">{guide.desc}</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}