"use client";

import { X, Plus, Minus, Trash2, ShoppingBag } from "lucide-react";
import Link from "next/link";
import { useCartStore } from "@/lib/stores/cart-store";

export default function CartDrawer() {
  const { isOpen, closeCart, items, updateQuantity, removeItem, getTotalPrice } = useCartStore();

  if (!isOpen) return null;

  return (
    <>
      <div
        className="fixed inset-0 bg-black/60 z-50 animate-fade-in"
        onClick={closeCart}
      />
      <div className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-[#1A1410] z-50 flex flex-col animate-slide-in-right">
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-[#3A3028]">
          <h2 className="text-lg font-bold text-[#F5F0E6] flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-[#B87333]" />
            Your Cart ({items.length})
          </h2>
          <button
            onClick={closeCart}
            className="text-[#9A9A9A] hover:text-[#F5F0E6] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto p-5">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <ShoppingBag className="w-16 h-16 text-[#3A3028] mb-4" />
              <p className="text-[#9A9A9A] mb-4">Your cart is empty</p>
              <Link
                href="/shop"
                onClick={closeCart}
                className="btn-copper px-6 py-3 rounded-lg font-medium text-sm"
              >
                Browse Products
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map((item) => (
                <div
                  key={item.product.id}
                  className="flex gap-3 bg-[#2B2318] rounded-xl p-3 border border-[#3A3028]"
                >
                  <div className="w-20 h-20 rounded-lg overflow-hidden bg-[#1A1410] flex-shrink-0">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={item.product.images[0]}
                      alt={item.product.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-medium text-[#F5F0E6] truncate">
                      {item.product.name}
                    </h3>
                    <p className="text-[#F5F0E6] text-sm font-bold">
                      ${item.product.price.toFixed(2)}
                    </p>
                    <div className="flex items-center gap-2 mt-2">
                      <button
                        aria-label="Decrease quantity"
                        onClick={() => updateQuantity(item.product.id, item.quantity - 1, item.selectedVariant)}
                        className="w-7 h-7 rounded-lg bg-[#1A1410] border border-[#3A3028] flex items-center justify-center text-[#9A9A9A] hover:text-[#B87333] hover:border-[#B87333] transition-all"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="text-[#F5F0E6] text-sm w-8 text-center">{item.quantity}</span>
                      <button
                        aria-label="Increase quantity"
                        onClick={() => updateQuantity(item.product.id, item.quantity + 1, item.selectedVariant)}
                        className="w-7 h-7 rounded-lg bg-[#1A1410] border border-[#3A3028] flex items-center justify-center text-[#9A9A9A] hover:text-[#B87333] hover:border-[#B87333] transition-all"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                      <button
                        aria-label="Remove item"
                        onClick={() => removeItem(item.product.id, item.selectedVariant)}
                        className="ml-auto text-[#8A8A8A] hover:text-red-500 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-[#3A3028] p-5 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[#9A9A9A] text-sm">Subtotal</span>
              <span className="text-[#F5F0E6] text-lg font-bold">
                ${getTotalPrice().toFixed(2)}
              </span>

            </div>
            <p className="text-[#8A8A8A] text-xs">Shipping and taxes calculated at checkout</p>
            <Link
              href="/checkout"
              onClick={closeCart}
              className="btn-copper w-full py-3 rounded-lg font-medium text-sm text-center block"
            >
              Proceed to Checkout
            </Link>
            <Link
              href="/cart"
              onClick={closeCart}
              className="text-center block text-[#9A9A9A] hover:text-[#B87333] text-sm transition-colors"
            >
              View Cart
            </Link>
          </div>
        )}
      </div>
    </>
  );
}
