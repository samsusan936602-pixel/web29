"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { X, Cookie } from "lucide-react";

export default function CookieConsent() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const accepted = localStorage.getItem("bcl-cookie-consent");
    if (!accepted) {
      const timer = setTimeout(() => setShow(true), 1500);
      return () => clearTimeout(timer);
    }
  }, []);

  const accept = () => {
    localStorage.setItem("bcl-cookie-consent", "accepted");
    setShow(false);
  };

  const decline = () => {
    localStorage.setItem("bcl-cookie-consent", "declined");
    setShow(false);
  };

  if (!show) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-[60] animate-fade-in-up">
      <div className="bg-[#1A1410] border-t-2 border-[#B87333] shadow-2xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <Cookie className="w-6 h-6 text-[#B87333] flex-shrink-0" />
            <p className="text-[#9A9A9A] text-xs sm:text-sm flex-1 text-center sm:text-left">
              We use cookies to enhance your browsing experience, analyze traffic, and serve relevant content.
              By clicking "Accept All", you consent to our use of cookies. See our{" "}
              <Link href="/policies/privacy" className="text-[#B87333] hover:underline">Privacy Policy</Link> and{" "}
              <Link href="/policies/cookie" className="text-[#B87333] hover:underline">Cookie Policy</Link>.
            </p>
            <div className="flex gap-2 flex-shrink-0">
              <button
                onClick={decline}
                className="px-4 py-2 rounded-lg border border-[#3A3028] text-[#9A9A9A] text-xs font-medium hover:border-[#8A8A8A] hover:text-[#F5F0E6] transition-all"
              >
                Decline
              </button>
              <button
                onClick={accept}
                className="btn-copper px-5 py-2 rounded-lg text-xs font-medium"
              >
                Accept All
              </button>
            </div>
            <button
              onClick={decline}
              className="absolute top-2 right-2 sm:hidden text-[#8A8A8A] hover:text-[#F5F0E6]"
              aria-label="Close"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
