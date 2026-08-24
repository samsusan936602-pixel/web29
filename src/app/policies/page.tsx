import Link from "next/link";

const policies = [
  { slug: "shipping", title: "Shipping Policy", desc: "Processing times, shipping rates, and delivery information." },
  { slug: "returns", title: "Return & Exchange Policy", desc: "7-day return window, eligibility, and return process." },
  { slug: "refund", title: "Refund Policy", desc: "Refund timeline, eligibility, and non-refundable items." },
  { slug: "privacy", title: "Privacy Policy", desc: "How we collect, use, and protect your information (CCPA & Colorado Privacy Act)." },
  { slug: "cookie", title: "Cookie Policy", desc: "Types of cookies we use and how to manage them." },
  { slug: "terms", title: "Terms of Service", desc: "Terms and conditions for using our website and products." },
  { slug: "accessibility", title: "Accessibility Statement", desc: "Our commitment to ADA and WCAG 2.1 AA compliance." },
  { slug: "faq", title: "FAQ", desc: "Frequently asked questions about our products and policies." },
];

export default function PoliciesPage() {
  return (
    <div className="bg-[#0F0B08] min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-3xl lg:text-4xl font-bold text-[#F5F0E6] mb-2">Policies</h1>
        <p className="text-[#9A9A9A] mb-8">BrewCraft Lab policies and customer information.</p>

        <div className="grid gap-4">
          {policies.map((p) => (
            <Link
              key={p.slug}
              href={`/policies/${p.slug}`}
              className="bg-[#2B2318] rounded-xl border border-[#3A3028] p-5 hover:border-[#B87333]/50 transition-all group"
            >
              <h2 className="text-[#F5F0E6] font-bold text-lg group-hover:text-[#B87333] transition-colors">{p.title}</h2>
              <p className="text-[#9A9A9A] text-sm mt-1">{p.desc}</p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
