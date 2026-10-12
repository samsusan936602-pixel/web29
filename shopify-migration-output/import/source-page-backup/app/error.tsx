"use client";

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="bg-[#0F0B08] min-h-screen flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <div className="w-20 h-20 rounded-full bg-[#B87333]/20 border-2 border-[#B87333] flex items-center justify-center mx-auto mb-6">
          <svg className="w-10 h-10 text-[#B87333]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
        </div>
        <h1 className="text-2xl font-bold text-[#F5F0E6] mb-3">Something Went Wrong</h1>
        <p className="text-[#9A9A9A] mb-6">An unexpected error occurred. Please try again.</p>
        <button onClick={reset} className="btn-copper px-6 py-3 rounded-lg font-semibold text-sm">Try Again</button>
      </div>
    </div>
  );
}
