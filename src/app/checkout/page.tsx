"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import Link from "next/link";
import { useCartStore } from "@/lib/stores/cart-store";

export default function CheckoutPage() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    email: "", firstName: "", lastName: "", address: "", city: "", state: "", zip: "", phone: "",
  });
  const [orderComplete, setOrderComplete] = useState(false);
  const { items, getTotalPrice, clearCart } = useCartStore();

  const subtotal = getTotalPrice();
  const shipping = subtotal >= 75 ? 0 : 8.99;
  const tax = subtotal * 0.075;
  const total = subtotal + shipping + tax;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 3) {
      setStep(step + 1);
    } else {
      setOrderComplete(true);
      clearCart();
    }
  };

  if (orderComplete) {
    return (
      <div className="bg-[#0F0B08] min-h-screen flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-md"
        >
          <div className="w-20 h-20 rounded-full bg-[#4A7C59]/20 border-2 border-[#4A7C59] flex items-center justify-center mx-auto mb-6">
            <Check className="w-10 h-10 text-[#4A7C59]" />
          </div>
          <h1 className="text-3xl font-bold text-[#F5F0E6] mb-3">Order Confirmed</h1>
          <p className="text-[#9A9A9A] mb-6">
            Thanks for your order. We&apos;ll send confirmation and shipping updates to your email address.
          </p>
          <p className="text-[#B87333] font-bold text-lg mb-6">We&apos;re preparing your order details.</p>
          <Link href="/shop" className="btn-copper px-8 py-4 rounded-lg font-semibold text-sm inline-block">
            Continue Shopping
          </Link>
        </motion.div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="bg-[#0F0B08] min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-[#F5F0E6] mb-4">Your cart is empty</h1>
          <Link href="/shop" className="btn-copper px-8 py-4 rounded-lg font-semibold text-sm inline-block">
            Browse Products
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#0F0B08] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-[#F5F0E6] mb-8">Checkout</h1>

        {/* Steps */}
        <div className="flex items-center justify-center mb-10">
          {["Information", "Shipping", "Review"].map((label, i) => (
            <div key={label} className="flex items-center">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold transition-all ${
                step > i ? "bg-[#4A7C59] text-[#F5F0E6]" : step === i + 1 ? "bg-[#B87333] text-[#F5F0E6]" : "bg-[#2B2318] text-[#8A8A8A]"
              }`}>
                {step > i ? <Check className="w-5 h-5" /> : i + 1}
              </div>
              <span className={`ml-2 text-sm ${step >= i + 1 ? "text-[#F5F0E6]" : "text-[#8A8A8A]"}`}>{label}</span>
              {i < 2 && <div className={`w-16 h-[2px] mx-4 ${step > i + 1 ? "bg-[#4A7C59]" : "bg-[#3A3028]"}`} />}
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <form onSubmit={handleSubmit} className="lg:col-span-2">
            <div className="bg-[#2B2318] rounded-2xl border border-[#3A3028] p-6">
              {step === 1 && (
                <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.4 }}>
                  <h2 className="text-[#F5F0E6] font-bold text-lg mb-4">Contact Information</h2>
                  <div className="space-y-4">
                    <Input name="email" label="Email Address" type="email" value={formData.email} onChange={handleChange} required />
                    <Input name="firstName" label="First Name" value={formData.firstName} onChange={handleChange} required />
                    <Input name="lastName" label="Last Name" value={formData.lastName} onChange={handleChange} required />
                    <Input name="phone" label="Phone Number" type="tel" value={formData.phone} onChange={handleChange} required />
                  </div>
                  <button type="submit" className="btn-copper w-full py-3 rounded-lg font-semibold text-sm mt-6">
                    Continue to Shipping
                  </button>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.4 }}>
                  <h2 className="text-[#F5F0E6] font-bold text-lg mb-4">Shipping Address</h2>
                  <div className="space-y-4">
                    <Input name="address" label="Street Address" value={formData.address} onChange={handleChange} required />
                    <div className="grid grid-cols-2 gap-4">
                      <Input name="city" label="City" value={formData.city} onChange={handleChange} required />
                      <Input name="state" label="State" value={formData.state} onChange={handleChange} required />
                    </div>
                    <Input name="zip" label="ZIP Code" value={formData.zip} onChange={handleChange} required />
                  </div>
                  <div className="flex gap-3 mt-6">
                    <button type="button" onClick={() => setStep(1)} className="px-6 py-3 rounded-lg border border-[#3A3028] text-[#9A9A9A] text-sm font-medium hover:border-[#8A8A8A] transition-all">
                      Back
                    </button>
                    <button type="submit" className="btn-copper flex-1 py-3 rounded-lg font-semibold text-sm">
                      Continue to Review
                    </button>
                  </div>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.4 }}>
                  <h2 className="text-[#F5F0E6] font-bold text-lg mb-2">Review Order</h2>
                  <p className="text-[#9A9A9A] text-sm mb-6">Review your contact and delivery details before placing your order.</p>
                  <div className="flex gap-3 mt-6">
                    <button type="button" onClick={() => setStep(2)} className="px-6 py-3 rounded-lg border border-[#3A3028] text-[#9A9A9A] text-sm font-medium hover:border-[#8A8A8A] transition-all">
                      Back
                    </button>
                    <button type="submit" className="btn-copper flex-1 py-3 rounded-lg font-semibold text-sm flex items-center justify-center gap-2">
                      <Check className="w-4 h-4" />
                      Place Order — ${total.toFixed(2)}
                    </button>
                  </div>
                </motion.div>
              )}
            </div>
          </form>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-[#2B2318] rounded-2xl border border-[#3A3028] p-6 sticky top-24">
              <h2 className="text-[#F5F0E6] font-bold text-lg mb-4">Order Summary</h2>
              <div className="space-y-3 mb-4 max-h-60 overflow-y-auto">
                {items.map((item) => (
                  <div key={item.product.id} className="flex gap-3">
                    <div className="w-14 h-14 rounded-lg overflow-hidden bg-[#1A1410] flex-shrink-0">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={item.product.images[0]} alt={item.product.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-[#F5F0E6] text-xs font-medium truncate">{item.product.name}</p>
                      <p className="text-[#9A9A9A] text-xs">Qty: {item.quantity}</p>
                    </div>
                    <span className="text-[#F5F0E6] text-sm font-medium">${(item.product.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>
              <div className="border-t border-[#3A3028] pt-4 space-y-2">
                <div className="flex justify-between text-sm"><span className="text-[#9A9A9A]">Subtotal</span><span className="text-[#F5F0E6]">${subtotal.toFixed(2)}</span></div>
                <div className="flex justify-between text-sm"><span className="text-[#9A9A9A]">Shipping</span><span className="text-[#F5F0E6]">{shipping === 0 ? "FREE" : `$${shipping.toFixed(2)}`}</span></div>
                <div className="flex justify-between text-sm"><span className="text-[#9A9A9A]">Tax</span><span className="text-[#F5F0E6]">${tax.toFixed(2)}</span></div>
                <div className="border-t border-[#3A3028] pt-2 flex justify-between"><span className="text-[#F5F0E6] font-bold">Total</span><span className="text-[#F5F0E6] font-bold text-xl">${total.toFixed(2)}</span></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Input({ name, label, type = "text", value, onChange, required, placeholder }: {
  name: string; label: string; type?: string; value: string; onChange: (e: React.ChangeEvent<HTMLInputElement>) => void; required?: boolean; placeholder?: string;
}) {
  return (
    <div>
      <label className="text-[#F5F0E6] text-sm font-medium mb-1.5 block">{label}{required && <span className="text-[#B87333]">*</span>}</label>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        required={required}
        placeholder={placeholder}
        className="w-full bg-[#1A1410] border border-[#3A3028] rounded-lg px-4 py-3 text-[#F5F0E6] text-sm focus:outline-none focus:border-[#B87333] focus:ring-2 focus:ring-[#B87333]/20 transition-all"
      />
    </div>
  );
}
