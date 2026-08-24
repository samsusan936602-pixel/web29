"use client";

import Link from "next/link";
import PaymentIcons from "@/components/ui/PaymentIcons";

const footerLinks = {
  Shop: [{ href: "/shop/starter-kits", label: "Starter Kits" }, { href: "/shop/fermentation", label: "Fermentation" }, { href: "/shop/testing-tools", label: "Testing Tools" }, { href: "/shop/cleaning-tools", label: "Cleaning Tools" }],
  Company: [{ href: "/about", label: "About Us" }, { href: "/community", label: "Community" }, { href: "/learn", label: "Learn" }, { href: "/contact", label: "Contact" }],
  Support: [{ href: "/policies/shipping", label: "Shipping Policy" }, { href: "/policies/returns", label: "Return Policy" }, { href: "/policies/refund", label: "Refund Policy" }, { href: "/policies/privacy", label: "Privacy Policy" }, { href: "/policies/cookie", label: "Cookie Policy" }, { href: "/policies/terms", label: "Terms of Service" }, { href: "/policies/accessibility", label: "Accessibility" }, { href: "/policies/faq", label: "FAQ" }],
};

export default function Footer() {
  return (
    <footer className="mt-auto bg-[#101B23] text-[#EEF0E9] border-t border-[#344650]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-10">
          <div className="col-span-2 md:col-span-1"><Link href="/" className="inline-flex items-center gap-3"><span className="flex w-9 h-9 items-center justify-center bg-[#B3693B] font-serif text-xl">B</span><span className="leading-none"><b className="block text-lg tracking-tight">BrewCraft</b><small className="block mt-1 text-[9px] tracking-[0.26em] uppercase text-[#D8A072]">Lab</small></span></Link><p className="mt-5 max-w-xs text-sm leading-relaxed text-[#A9B4B2]">Tools for small batch creators. Designed to make the work more precise, organized, and enjoyable.</p></div>
          {Object.entries(footerLinks).map(([title, links]) => <div key={title}><h4 className="text-xs font-bold uppercase tracking-[0.15em] text-[#D8A072]">{title}</h4><ul className="mt-5 space-y-2.5">{links.map((link) => <li key={link.href}><Link href={link.href} className="text-sm text-[#BFC8C5] hover:text-[#FFF9F1] transition-colors">{link.label}</Link></li>)}</ul></div>)}
        </div>
        <div className="mt-12 pt-7 border-t border-[#344650] flex flex-col lg:flex-row gap-6 lg:items-end lg:justify-between">
          <div><p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#8F9C9B]">Payment methods</p><div className="mt-3"><PaymentIcons /></div></div>
          <div className="text-left lg:text-right"><p className="text-xs text-[#899796]">© {new Date().getFullYear()} BrewCraft Lab. All rights reserved. Denver, Colorado.</p><Link href="/policies/privacy" className="inline-block mt-2 text-xs text-[#899796] hover:text-[#D8A072] transition-colors">Do Not Sell My Personal Information</Link></div>
        </div>
      </div>
    </footer>
  );
}
