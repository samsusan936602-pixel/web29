"use client";

export default function PolicyLayout({
  title,
  lastUpdated,
  children,
}: {
  title: string;
  lastUpdated: string;
  children: React.ReactNode;
}) {
  return (
    <div className="bg-[#0F0B08] min-h-screen">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-3xl lg:text-4xl font-bold text-[#F5F0E6] mb-2">{title}</h1>
        <p className="text-[#8A8A8A] text-sm mb-8">Last Updated: {lastUpdated}</p>
        <div className="prose prose-invert max-w-none">
          <style jsx>{`
            h2 { color: #F5F0E6; font-size: 1.25rem; font-weight: 700; margin-top: 2rem; margin-bottom: 0.75rem; }
            h3 { color: #D4924A; font-size: 1rem; font-weight: 600; margin-top: 1.5rem; margin-bottom: 0.5rem; }
            p { color: #9A9A9A; font-size: 0.875rem; line-height: 1.7; margin-bottom: 1rem; }
            ul { color: #9A9A9A; font-size: 0.875rem; line-height: 1.7; margin-bottom: 1rem; padding-left: 1.5rem; list-style: disc; }
            ol { color: #9A9A9A; font-size: 0.875rem; line-height: 1.7; margin-bottom: 1rem; padding-left: 1.5rem; list-style: decimal; }
            li { margin-bottom: 0.25rem; }
            strong { color: #F5F0E6; }
          `}</style>
          {children}
        </div>
      </div>
    </div>
  );
}
