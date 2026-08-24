import Link from "next/link";

export default function NotFound() {
  return (
    <div className="bg-[#0F0B08] min-h-screen flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <div className="text-8xl font-bold copper-text-gradient mb-4">404</div>
        <h1 className="text-2xl font-bold text-[#F5F0E6] mb-3">Page Not Found</h1>
        <p className="text-[#9A9A9A] mb-8">The page you're looking for doesn't exist or has been moved.</p>
        <Link href="/" className="btn-copper px-8 py-4 rounded-lg font-semibold text-sm inline-block">Back to Home</Link>
      </div>
    </div>
  );
}
