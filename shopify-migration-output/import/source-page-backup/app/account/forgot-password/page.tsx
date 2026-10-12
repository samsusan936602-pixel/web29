"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Mail } from "lucide-react";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="bg-[#0F0B08] min-h-screen flex items-center justify-center px-4 py-12">
      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="w-full max-w-md">
        <div className="bg-[#2B2318] rounded-2xl border border-[#3A3028] p-8">
          <div className="text-center mb-8">
            <h1 className="text-2xl font-bold text-[#F5F0E6] mb-1">Reset Password</h1>
            <p className="text-[#9A9A9A] text-sm">Enter your email to receive reset instructions.</p>
          </div>
          {sent ? (
            <div className="text-center py-8">
              <div className="w-16 h-16 rounded-full bg-[#4A7C59]/20 border-2 border-[#4A7C59] flex items-center justify-center mx-auto mb-4">
                <Mail className="w-8 h-8 text-[#4A7C59]" />
              </div>
              <h3 className="text-[#F5F0E6] font-bold text-lg mb-2">Check Your Email</h3>
              <p className="text-[#9A9A9A] text-sm mb-6">If an account exists for {email}, you'll receive reset instructions shortly.</p>
              <Link href="/account/login" className="btn-copper px-6 py-3 rounded-lg text-sm font-medium inline-block">Back to Login</Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-[#F5F0E6] text-sm font-medium mb-1.5 block">Email</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8A8A8A]" />
                  <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required placeholder="your@email.com" className="w-full bg-[#1A1410] border border-[#3A3028] rounded-lg pl-10 pr-4 py-3 text-[#F5F0E6] text-sm focus:outline-none focus:border-[#B87333] transition-all" />
                </div>
              </div>
              <button type="submit" className="btn-copper w-full py-3 rounded-lg font-semibold text-sm">Send Reset Link</button>
            </form>
          )}
          <div className="mt-6 pt-6 border-t border-[#3A3028] text-center">
            <Link href="/account/login" className="text-[#B87333] hover:text-[#D4924A] text-sm">Back to Login</Link>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
