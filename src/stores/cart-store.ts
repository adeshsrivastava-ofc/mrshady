import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Course } from "@/types";

interface CartItem {
  course: Course;
  addedAt: string;
}

interface CartState {
  items: CartItem[];
  
  // Computed
  itemCount: number;
  subtotal: number;
  discount: number;
  total: number;
  
  // Coupon
  appliedCoupon: string | null;
  couponDiscount: number;
  
  // Actions
  addItem: (course: Course) => void;
  removeItem: (courseId: string) => void;
  clearCart: () => void;
  isInCart: (courseId: string) => boolean;
  
  applyCoupon: (code: string) => Promise<boolean>;
  removeCoupon: () => void;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      itemCount: 0,
      subtotal: 0,
      discount: 0,
      total: 0,
      appliedCoupon: null,
      couponDiscount: 0,

      addItem: (course) => {
        const currentItems = get().items;
        const exists = currentItems.some((item) => item.course.id === course.id);
        
        if (!exists) {
          const newItems = [
            ...currentItems,
            { course, addedAt: new Date().toISOString() },
          ];
          
          const subtotal = newItems.reduce((acc, item) => acc + item.course.price, 0);
          const couponDiscount = get().couponDiscount;
          
          set({
            items: newItems,
            itemCount: newItems.length,
            subtotal,
            discount: couponDiscount,
            total: Math.max(0, subtotal - couponDiscount),
          });
        }
      },

      removeItem: (courseId) => {
        const newItems = get().items.filter((item) => item.course.id !== courseId);
        const subtotal = newItems.reduce((acc, item) => acc + item.course.price, 0);
        const couponDiscount = get().couponDiscount;
        
        set({
          items: newItems,
          itemCount: newItems.length,
          subtotal,
          discount: couponDiscount,
          total: Math.max(0, subtotal - couponDiscount),
        });
      },

      clearCart: () => {
        set({
          items: [],
          itemCount: 0,
          subtotal: 0,
          discount: 0,
          total: 0,
          appliedCoupon: null,
          couponDiscount: 0,
        });
      },

      isInCart: (courseId) => {
        return get().items.some((item) => item.course.id === courseId);
      },

      applyCoupon: async (code) => {
        // Mock coupon validation - replace with real API
        await new Promise((resolve) => setTimeout(resolve, 500));
        
        // Mock valid coupons
        const validCoupons: Record<string, number> = {
          "SAVE10": 0.10,  // 10% off
          "SAVE20": 0.20,  // 20% off
          "LAUNCH50": 0.50, // 50% off
        };
        
        const discountPercent = validCoupons[code.toUpperCase()];
        
        if (discountPercent) {
          const subtotal = get().subtotal;
          const couponDiscount = subtotal * discountPercent;
          
          set({
            appliedCoupon: code.toUpperCase(),
            couponDiscount,
            discount: couponDiscount,
            total: Math.max(0, subtotal - couponDiscount),
          });
          
          return true;
        }
        
        return false;
      },

      removeCoupon: () => {
        const subtotal = get().subtotal;
        
        set({
          appliedCoupon: null,
          couponDiscount: 0,
          discount: 0,
          total: subtotal,
        });
      },
    }),
    {
      name: "mrshady-cart-storage",
      partialize: (state) => ({
        items: state.items,
        appliedCoupon: state.appliedCoupon,
      }),
    }
  )
);
