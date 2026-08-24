"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Clock } from "lucide-react";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="bg-[#0F0B08]">
      <div className="relative h-[300px] overflow-hidden">
        <img src="/images/hero/aa2f38e6.jpg" alt="Contact" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 hero-overlay" />
        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-4">
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-4xl lg:text-5xl font-bold text-[#F5F0E6] text-shadow-lg mb-2">Contact Us</motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }} className="text-[#9A9A9A]">We're here to help with your brewing journey.</motion.p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-2 gap-12">
          <div>
            <h2 className="text-2xl font-bold text-[#F5F0E6] mb-6">Get in Touch</h2>
            <div className="space-y-4">
              {[
                { icon: Mail, label: "Email", value: "support@brewcraftlab.com" },
                { icon: Phone, label: "Phone", value: "+1 (303) 555-0142" },
                { icon: MapPin, label: "Address", value: "Denver, Colorado, USA" },
                { icon: Clock, label: "Hours", value: "Mon-Fri 9AM-5PM MT" },
              ].map((item) => (
                <div key={item.label} className="flex items-start gap-4 bg-[#2B2318] rounded-xl border border-[#3A3028] p-4">
                  <item.icon className="w-5 h-5 text-[#B87333] flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="text-[#9A9A9A] text-xs uppercase tracking-wider">{item.label}</div>
                    <div className="text-[#F5F0E6] text-sm font-medium">{item.value}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            {submitted ? (
              <div className="bg-[#2B2318] rounded-2xl border border-[#4A7C59]/40 p-8 text-center">
                <div className="w-16 h-16 rounded-full bg-[#4A7C59]/20 border-2 border-[#4A7C59] flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-[#4A7C59]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                </div>
                <h3 className="text-[#F5F0E6] font-bold text-lg mb-2">Message Sent!</h3>
                <p className="text-[#9A9A9A] text-sm">We'll get back to you within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="bg-[#2B2318] rounded-2xl border border-[#3A3028] p-6 space-y-4">
                <h2 className="text-2xl font-bold text-[#F5F0E6] mb-2">Send a Message</h2>
                <input type="text" name="name" placeholder="Your Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required className="w-full bg-[#1A1410] border border-[#3A3028] rounded-lg px-4 py-3 text-[#F5F0E6] text-sm focus:outline-none focus:border-[#B87333]" />
                <input type="email" name="email" placeholder="Your Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required className="w-full bg-[#1A1410] border border-[#3A3028] rounded-lg px-4 py-3 text-[#F5F0E6] text-sm focus:outline-none focus:border-[#B87333]" />
                <input type="text" name="subject" placeholder="Subject" value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} required className="w-full bg-[#1A1410] border border-[#3A3028] rounded-lg px-4 py-3 text-[#F5F0E6] text-sm focus:outline-none focus:border-[#B87333]" />
                <textarea name="message" placeholder="Your Message" rows={5} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} required className="w-full bg-[#1A1410] border border-[#3A3028] rounded-lg px-4 py-3 text-[#F5F0E6] text-sm focus:outline-none focus:border-[#B87333] resize-none" />
                <button type="submit" className="btn-copper w-full py-3 rounded-lg font-semibold text-sm">Send Message</button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}