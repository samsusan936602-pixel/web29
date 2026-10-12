"use client";
import { motion } from "framer-motion";
import { Users, MessageCircle, Share2, Trophy } from "lucide-react";

export default function CommunityPage() {
  return (
    <div className="bg-[#0F0B08]">
      <div className="relative h-[400px] overflow-hidden">
        <img src="/images/hero/aa2f38e6.jpg" alt="Community" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 hero-overlay" />
        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-4">
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-4xl lg:text-5xl font-bold text-[#F5F0E6] text-shadow-lg mb-4">Community</motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }} className="text-[#9A9A9A] text-lg max-w-2xl">Join thousands of home brewers. Share your craft, learn from others.</motion.p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {[
            { icon: Users, label: "Active Members", value: "10,000+" },
            { icon: MessageCircle, label: "Brews Shared", value: "25,000+" },
            { icon: Share2, label: "Recipes Posted", value: "5,000+" },
            { icon: Trophy, label: "Monthly Winners", value: "12" },
          ].map((stat, i) => (
            <motion.div key={stat.label} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.1 }} className="bg-[#2B2318] rounded-2xl border border-[#3A3028] p-6 text-center">
              <stat.icon className="w-8 h-8 text-[#B87333] mx-auto mb-3" />
              <div className="text-2xl font-bold text-[#F5F0E6]">{stat.value}</div>
              <div className="text-[#9A9A9A] text-xs uppercase tracking-wider mt-1">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        <div className="text-center">
          <h2 className="text-2xl font-bold text-[#F5F0E6] mb-4">Share the process</h2>
          <p className="text-[#9A9A9A] mb-8">Swap setup ideas, celebrate a finished batch, and learn from fellow small-batch creators.</p>
        </div>
      </div>
    </div>
  );
}
