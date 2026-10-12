"use client";

import Link from "next/link";
import { useUserStore } from "@/lib/stores/cart-store";
import { Package, MapPin, Heart, Settings, LogOut } from "lucide-react";

export default function AccountPage() {
  const { user, logout } = useUserStore();

  if (!user) {
    return (
      <div className="bg-[#0F0B08] min-h-screen flex items-center justify-center px-4">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-[#F5F0E6] mb-3">Please Sign In</h1>
          <p className="text-[#9A9A9A] mb-6">You need to be logged in to view your account.</p>
          <div className="flex gap-3 justify-center">
            <Link href="/account/login" className="btn-copper px-6 py-3 rounded-lg font-semibold text-sm">Sign In</Link>
            <Link href="/account/register" className="px-6 py-3 rounded-lg border border-[#3A3028] text-[#9A9A9A] text-sm font-medium hover:border-[#B87333] hover:text-[#B87333] transition-all">Register</Link>
          </div>
        </div>
      </div>
    );
  }

  const menuItems = [
    { icon: Package, label: "Orders", desc: "View your order history and track shipments." },
    { icon: MapPin, label: "Addresses", desc: "Manage your saved shipping addresses." },
    { icon: Heart, label: "Wishlist", desc: "Your saved favorite products." },
    { icon: Settings, label: "Settings", desc: "Update your account preferences." },
  ];

  return (
    <div className="bg-[#0F0B08] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-[#F5F0E6]">My Account</h1>
            <p className="text-[#9A9A9A] text-sm mt-1">Welcome back, {user.firstName}!</p>
          </div>
          <button onClick={logout} className="flex items-center gap-2 text-[#9A9A9A] hover:text-red-500 text-sm transition-colors">
            <LogOut className="w-4 h-4" /> Sign Out
          </button>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {menuItems.map((item) => (
            <div key={item.label} className="bg-[#2B2318] rounded-2xl border border-[#3A3028] p-6 hover:border-[#B87333]/50 transition-all">
              <item.icon className="w-8 h-8 text-[#B87333] mb-3" />
              <h3 className="text-[#F5F0E6] font-medium mb-1">{item.label}</h3>
              <p className="text-[#9A9A9A] text-xs">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 bg-[#2B2318] rounded-2xl border border-[#3A3028] p-6">
          <h2 className="text-[#F5F0E6] font-bold text-lg mb-4">Account Details</h2>
          <div className="space-y-2">
            <div className="flex justify-between text-sm"><span className="text-[#9A9A9A]">Name</span><span className="text-[#F5F0E6]">{user.firstName} {user.lastName}</span></div>
            <div className="flex justify-between text-sm"><span className="text-[#9A9A9A]">Email</span><span className="text-[#F5F0E6]">{user.email}</span></div>
            <div className="flex justify-between text-sm"><span className="text-[#9A9A9A]">Member Since</span><span className="text-[#F5F0E6]">2024</span></div>
          </div>
        </div>
      </div>
    </div>
  );
}
