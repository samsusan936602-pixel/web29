"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Product, CartItem } from "@/lib/types";

interface CartState {
  items: CartItem[];
  isOpen: boolean;
  addItem: (product: Product, quantity?: number, selectedVariant?: Record<string, string>) => void;
  removeItem: (productId: string, selectedVariant?: Record<string, string>) => void;
  updateQuantity: (productId: string, quantity: number, selectedVariant?: Record<string, string>) => void;
  clearCart: () => void;
  toggleCart: () => void;
  openCart: () => void;
  closeCart: () => void;
  getTotalItems: () => number;
  getTotalPrice: () => number;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,
      addItem: (product, quantity = 1, selectedVariant) => {
        const existing = get().items.find(
          (item) =>
            item.product.id === product.id &&
            JSON.stringify(item.selectedVariant) === JSON.stringify(selectedVariant)
        );
        if (existing) {
          set({
            items: get().items.map((item) =>
              item.product.id === product.id &&
              JSON.stringify(item.selectedVariant) === JSON.stringify(selectedVariant)
                ? { ...item, quantity: item.quantity + quantity }
                : item
            ),
          });
        } else {
          set({
            items: [...get().items, { product, quantity, selectedVariant }],
          });
        }
        get().openCart();
      },
      removeItem: (productId, selectedVariant) => {
        set({
          items: get().items.filter(
            (item) =>
              !(
                item.product.id === productId &&
                JSON.stringify(item.selectedVariant) === JSON.stringify(selectedVariant)
              )
          ),
        });
      },
      updateQuantity: (productId, quantity, selectedVariant) => {
        if (quantity <= 0) {
          get().removeItem(productId, selectedVariant);
          return;
        }
        set({
          items: get().items.map((item) =>
            item.product.id === productId &&
            JSON.stringify(item.selectedVariant) === JSON.stringify(selectedVariant)
              ? { ...item, quantity }
              : item
          ),
        });
      },
      clearCart: () => set({ items: [] }),
      toggleCart: () => set({ isOpen: !get().isOpen }),
      openCart: () => set({ isOpen: true }),
      closeCart: () => set({ isOpen: false }),
      getTotalItems: () => get().items.reduce((total, item) => total + item.quantity, 0),
      getTotalPrice: () =>
        get().items.reduce((total, item) => total + item.product.price * item.quantity, 0),
    }),
    { name: "brewcraft-cart" }
  )
);

interface UserState {
  user: { id: string; email: string; firstName: string; lastName: string } | null;
  setUser: (user: { id: string; email: string; firstName: string; lastName: string } | null) => void;
  logout: () => void;
}

export const useUserStore = create<UserState>()(
  persist(
    (set) => ({
      user: null,
      setUser: (user) => set({ user }),
      logout: () => set({ user: null }),
    }),
    { name: "brewcraft-user" }
  )
);
