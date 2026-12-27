"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { AppliedCoupon } from "@/modules/coupons/types";
import type { CartProduct, GuestCartItem } from "./types";

interface GuestCartStore {
  items: GuestCartItem[];
  appliedCoupon: AppliedCoupon | null;
  addItem: (perfumeId: string, perfume: CartProduct) => void;
  removeItem: (id: string) => void;
  increaseQuantity: (id: string) => void;
  decreaseQuantity: (id: string) => void;
  setAppliedCoupon: (coupon: AppliedCoupon) => void;
  removeCoupon: () => void;
  clearCart: () => void;
}

export const useCartStore = create<GuestCartStore>()(
  persist(
    (set, get) => ({
      items: [],
      appliedCoupon: null,

      addItem: (perfumeId, perfume) => {
        const itemKey = perfume.decantId ?? perfumeId;
        const existing = get().items.find(
          (i) => (i.perfume.decantId ?? i.perfumeId) === itemKey
        );
        if (existing) {
          set((s) => ({
            items: s.items.map((i) =>
              (i.perfume.decantId ?? i.perfumeId) === itemKey
                ? { ...i, quantity: i.quantity + 1 }
                : i
            ),
          }));
        } else {
          set((s) => ({
            items: [
              ...s.items,
              { id: crypto.randomUUID(), perfumeId, quantity: 1, perfume },
            ],
          }));
        }
      },

      removeItem: (id) =>
        set((s) => ({ items: s.items.filter((i) => i.id !== id) })),

      increaseQuantity: (id) =>
        set((s) => ({
          items: s.items.map((i) =>
            i.id === id ? { ...i, quantity: i.quantity + 1 } : i
          ),
        })),

      decreaseQuantity: (id) =>
        set((s) => ({
          items: s.items.flatMap((i) => {
            if (i.id !== id) return [i];
            if (i.quantity > 1) return [{ ...i, quantity: i.quantity - 1 }];
            return [];
          }),
        })),

      setAppliedCoupon: (appliedCoupon) => set({ appliedCoupon }),
      removeCoupon: () => set({ appliedCoupon: null }),
      clearCart: () => set({ items: [], appliedCoupon: null }),
    }),
    {
      name: "aura_guest_cart",
    }
  )
);
