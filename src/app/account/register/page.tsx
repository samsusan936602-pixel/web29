"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Mail, Lock, User, Eye, EyeOff } from "lucide-react";
import { useUserStore } from "@/lib/stores/cart-store";

export default function RegisterPage() {
  const [formData, setFormData] = useState({ firstName: "", lastName: "", email: "", password: "", confirmPassword: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();
  const setUser = useUserStore((s) => s.setUser);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match");
      return;
    }
    setError("");
    setLoading(true);
    setTimeout(() => {
      setUser({ id: "user-" + Date.now(), email: formData.email, firstName: formData.firstName, lastName: formData.lastName });
      router.push("/account");
      setLoading(false);
    }, 1000);
  };

  return (
    <div className="bg-[#0F0B08] min-h-screen flex items-center justify-center px-4 py-12">
      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="w-full max-w-md">
        <div className="bg-[#2B2318] rounded-2xl border border-[#3A3028] p-8">
          <div className="text-center mb-8">
            <Link href="/" className="inline-flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#B87333] to-[#D4924A] flex items-center justify-center">
                <span className="text-[#F5F0E6] font-bold text-xl">B</span>
              </div>
            </Link>
            <h1 className="text-2xl font-bold text-[#F5F0E6] mb-1">Create Account</h1>
            <p className="text-[#9A9A9A] text-sm">Join the BrewCraft Lab community</p>
          </div>

          {error && <div className="bg-red-500/10 border border-red-500/30 text-red-400 text-sm rounded-lg px-4 py-3 mb-4">{error}</div>}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-[#F5F0E6] text-sm font-medium mb-1.5 block">First Name</label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8A8A8A]" />
                  <input type="text" name="firstName" value={formData.firstName} onChange={handleChange} required placeholder="John" className="w-full bg-[#1A1410] border border-[#3A3028] rounded-lg pl-10 pr-4 py-3 text-[#F5F0E6] text-sm focus:outline-none focus:border-[#B87333] transition-all" />
                </div>
              </div>
              <div>
                <label className="text-[#F5F0E6] text-sm font-medium mb-1.5 block">Last Name</label>
                <input type="text" name="lastName" value={formData.lastName} onChange={handleChange} required placeholder="Doe" className="w-full bg-[#1A1410] border border-[#3A3028] rounded-lg px-4 py-3 text-[#F5F0E6] text-sm focus:outline-none focus:border-[#B87333] transition-all" />
              </div>
            </div>
            <div>
              <label className="text-[#F5F0E6] text-sm font-medium mb-1.5 block">Email</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8A8A8A]" />
                <input type="email" name="email" value={formData.email} onChange={handleChange} required placeholder="your@email.com" className="w-full bg-[#1A1410] border border-[#3A3028] rounded-lg pl-10 pr-4 py-3 text-[#F5F0E6] text-sm focus:outline-none focus:border-[#B87333] transition-all" />
              </div>
            </div>
            <div>
              <label className="text-[#F5F0E6] text-sm font-medium mb-1.5 block">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8A8A8A]" />
                <input type={showPassword ? "text" : "password"} name="password" value={formData.password} onChange={handleChange} required placeholder="••••••••" className="w-full bg-[#1A1410] border border-[#3A3028] rounded-lg pl-10 pr-10 py-3 text-[#F5F0E6] text-sm focus:outline-none focus:border-[#B87333] transition-all" />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8A8A8A] hover:text-[#9A9A9A]">{showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}</button>
              </div>
            </div>
            <div>
              <label className="text-[#F5F0E6] text-sm font-medium mb-1.5 block">Confirm Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8A8A8A]" />
                <input type={showPassword ? "text" : "password"} name="confirmPassword" value={formData.confirmPassword} onChange={handleChange} required placeholder="••••••••" className="w-full bg-[#1A1410] border border-[#3A3028] rounded-lg pl-10 pr-4 py-3 text-[#F5F0E6] text-sm focus:outline-none focus:border-[#B87333] transition-all" />
              </div>
            </div>

            <label className="flex items-start gap-2 text-[#9A9A9A] text-xs cursor-pointer">
              <input type="checkbox" required className="accent-[#B87333] mt-0.5" />
              <span>I agree to the <Link href="/policies/terms" className="text-[#B87333]">Terms of Service</Link> and <Link href="/policies/privacy" className="text-[#B87333]">Privacy Policy</Link></span>
            </label>

            <button type="submit" disabled={loading} className="btn-copper w-full py-3 rounded-lg font-semibold text-sm disabled:opacity-50">{loading ? "Creating account..." : "Create Account"}</button>
          </form>

          <div className="mt-6 pt-6 border-t border-[#3A3028]">
            <p className="text-center text-[#9A9A9A] text-sm">Already have an account? <Link href="/account/login" className="text-[#B87333] hover:text-[#D4924A] font-medium">Sign in</Link></p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}