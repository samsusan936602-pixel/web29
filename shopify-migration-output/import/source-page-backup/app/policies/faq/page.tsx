"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  { q: "Do you sell alcohol or brewing ingredients?", a: "No. BrewCraft Lab sells tools, equipment, and accessories for home brewing. We do not sell alcohol, alcoholic beverages, or raw materials such as grain or hops." },
  { q: "What's included in a starter kit?", a: "Our starter kits include essential tools like fermentation vessels, measuring instruments, hydrometers, thermometers, and cleaning supplies. Each kit page has a detailed list of included items." },
  { q: "How long does shipping take?", a: "Standard shipping takes 3-5 business days within the contiguous United States. Express shipping (1-2 business days) is also available. Orders over $75 ship free." },
  { q: "What is your return policy?", a: "We accept returns within 7 days of delivery for unused items in original packaging. Contact support@brewcraftlab.com to initiate a return." },
  { q: "Do you ship internationally?", a: "Currently, we ship to all 50 United States only. International shipping is not available at this time." },
  { q: "Which payment methods do you accept?", a: "We accept Visa, Mastercard, American Express, Discover, PayPal, Apple Pay, and Google Pay." },
  { q: "Are your products dishwasher safe?", a: "It depends on the product. Check the product page for specific care instructions. Most glass and stainless steel components are dishwasher safe, but precision instruments should be hand-washed." },
  { q: "Do you offer warranty on products?", a: "Yes, most products come with a 1-year manufacturer warranty against defects. Contact us if you experience any issues." },
  { q: "Can I cancel or modify my order?", a: "Orders can be modified or cancelled within 12 hours of placement. Contact support@brewcraftlab.com as soon as possible." },
  { q: "Do you offer bulk discounts?", a: "Yes, we offer discounts for bulk orders. Contact us at support@brewcraftlab.com for a custom quote." },
];

export default function FAQPage() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="bg-[#0F0B08] min-h-screen">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-3xl lg:text-4xl font-bold text-[#F5F0E6] mb-2 text-center">Frequently Asked Questions</h1>
        <p className="text-[#9A9A9A] text-center mb-10">Find answers to common questions about our products and policies.</p>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div key={i} className="bg-[#2B2318] rounded-xl border border-[#3A3028] overflow-hidden">
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between p-5 text-left"
              >
                <span className="text-[#F5F0E6] font-medium text-sm">{faq.q}</span>
                <ChevronDown className={`w-5 h-5 text-[#B87333] flex-shrink-0 ml-4 transition-transform ${open === i ? "rotate-180" : ""}`} />
              </button>
              {open === i && (
                <div className="px-5 pb-5 text-[#9A9A9A] text-sm leading-relaxed animate-fade-in">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <p className="text-[#9A9A9A] text-sm mb-4">Still have questions?</p>
          <a href="/contact" className="btn-copper px-6 py-3 rounded-lg font-semibold text-sm inline-block">Contact Us</a>
        </div>
      </div>
    </div>
  );
}
