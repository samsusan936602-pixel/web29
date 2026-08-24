"use client";

import Link from "next/link";
import { Plus, Minus, Trash2, ShoppingBag, ArrowRight } from "lucide-react";
import { useCartStore } from "@/lib/stores/cart-store";

export default function CartPage() {
  const { items, updateQuantity, removeItem, getTotalPrice, clearCart } = useCartStore();

  if (items.length === 0) {
    return (
      <div className="bg-[#0F0B08] min-h-screen flex items-center justify-center">
        <div className="text-center">
          <ShoppingBag className="w-20 h-20 text-[#3A3028] mx-auto mb-6" />
          <h1 className="text-2xl font-bold text-[#F5F0E6] mb-3">Your Cart is Empty</h1>
          <p className="text-[#9A9A9A] mb-6">Looks like you haven't added anything yet.</p>
          <Link href="/shop" className="btn-copper px-8 py-4 rounded-lg font-semibold text-sm inline-block">
            Browse Products
          </Link>
        </div>
      </div>
    );
  }

  const subtotal = getTotalPrice();
  const shipping = subtotal >= 75 ? 0 : 8.99;
  const tax = subtotal * 0.075;
  const total = subtotal + shipping + tax;

  return (
    <div className="bg-[#0F0B08] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-[#F5F0E6] mb-8">Shopping Cart</h1>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Items */}
          <div className="lg:col-span-2 space-y-4">
            {items.map((item) => (
              <div key={item.product.id} className="flex gap-4 bg-[#2B2318] rounded-2xl p-4 border border-[#3A3028]">
                <div className="w-24 h-24 rounded-lg overflow-hidden bg-[#1A1410] flex-shrink-0">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={item.product.images[0]} alt={item.product.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <Link href={`/product/${item.product.slug}`}>
                    <h3 className="text-[#F5F0E6] font-medium text-sm mb-1 hover:text-[#B87333] transition-colors">{item.product.name}</h3>
                  </Link>
                  <p className="text-[#8A8A8A] text-xs mb-1">SKU: {item.product.sku}</p>
                  {item.selectedVariant && Object.entries(item.selectedVariant).map(([k, v]) => (
                    <p key={k} className="text-[#9A9A9A] text-xs">{k}: {v}</p>
                  ))}
                  <div className="flex items-center justify-between mt-3">
                    <div className="flex items-center gap-2">
                      <button aria-label="Decrease quantity" onClick={() => updateQuantity(item.product.id, item.quantity - 1, item.selectedVariant)} className="w-8 h-8 rounded-lg bg-[#1A1410] border border-[#3A3028] flex items-center justify-center text-[#9A9A9A] hover:text-[#B87333] hover:border-[#B87333] transition-all">
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="text-[#F5F0E6] text-sm w-10 text-center">{item.quantity}</span>
                      <button aria-label="Increase quantity" onClick={() => updateQuantity(item.product.id, item.quantity + 1, item.selectedVariant)} className="w-8 h-8 rounded-lg bg-[#1A1410] border border-[#3A3028] flex items-center justify-center text-[#9A9A9A] hover:text-[#B87333] hover:border-[#B87333] transition-all">
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="text-[#F5F0E6] font-bold">${(item.product.price * item.quantity).toFixed(2)}</span>
                      <button aria-label="Remove item" onClick={() => removeItem(item.product.id, item.selectedVariant)} className="text-[#8A8A8A] hover:text-red-500 transition-colors">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}

            <div className="flex justify-between items-center pt-4">
              <button onClick={clearCart} className="text-[#9A9A9A] hover:text-red-500 text-sm transition-colors">
                Clear Cart
              </button>
              <Link href="/shop" className="text-[#B87333] hover:text-[#D4924A] text-sm font-medium flex items-center gap-1">
                Continue Shopping
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Summary */}
          <div className="lg:col-span-1">
            <div className="bg-[#2B2318] rounded-2xl border border-[#3A3028] p-6 sticky top-24">
              <h2 className="text-[#F5F0E6] font-bold text-lg mb-4">Order Summary</h2>
              <div className="space-y-3 mb-4">
                <div className="flex justify-between text-sm">
                  <span className="text-[#9A9A9A]">Subtotal</span>
                  <span className="text-[#F5F0E6]">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-[#9A9A9A]">Shipping</span>
                  <span className="text-[#F5F0E6]">{shipping === 0 ? "FREE" : `$${shipping.toFixed(2)}`}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-[#9A9A9A]">Tax (7.5%)</span>
                  <span className="text-[#F5F0E6]">${tax.toFixed(2)}</span>
                </div>
                <div className="border-t border-[#3A3028] pt-3 flex justify-between">
                  <span className="text-[#F5F0E6] font-bold">Total</span>
                  <span className="text-[#F5F0E6] font-bold text-xl">${total.toFixed(2)}</span>
                </div>
              </div>
              <Link href="/checkout" className="btn-copper w-full py-4 rounded-xl font-semibold text-sm text-center block mb-4">
                Proceed to Checkout
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
