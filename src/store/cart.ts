import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { CartLine } from "@/types";

interface CartState {
  restaurantId: string | null;
  items: CartLine[];
  instructions: string;
  coupon: string | null;
  add: (line: Omit<CartLine, "qty">, qty?: number) => void;
  inc: (key: string) => void;
  dec: (key: string) => void;
  remove: (key: string) => void;
  replaceWith: (restaurantId: string, lines: CartLine[]) => void;
  setInstructions: (text: string) => void;
  setCoupon: (code: string | null) => void;
  clear: () => void;
}

const empty = { restaurantId: null, items: [], instructions: "", coupon: null };

export const useCart = create<CartState>()(
  persist(
    (set) => ({
      ...empty,
      add: (line, qty = 1) =>
        set((s) => {
          const found = s.items.find((i) => i.key === line.key);
          const items = found
            ? s.items.map((i) => (i.key === line.key ? { ...i, qty: i.qty + qty } : i))
            : [...s.items, { ...line, qty }];
          return { items, restaurantId: line.restaurantId };
        }),
      inc: (key) => set((s) => ({ items: s.items.map((i) => (i.key === key ? { ...i, qty: i.qty + 1 } : i)) })),
      dec: (key) =>
        set((s) => {
          const items = s.items.flatMap((i) => (i.key !== key ? [i] : i.qty > 1 ? [{ ...i, qty: i.qty - 1 }] : []));
          return items.length ? { items } : { ...empty };
        }),
      remove: (key) =>
        set((s) => {
          const items = s.items.filter((i) => i.key !== key);
          return items.length ? { items } : { ...empty };
        }),
      replaceWith: (restaurantId, lines) => set({ ...empty, restaurantId, items: lines }),
      setInstructions: (instructions) => set({ instructions }),
      setCoupon: (coupon) => set({ coupon }),
      clear: () => set({ ...empty }),
    }),
    { name: "craveit-cart" }
  )
);

export const cartCount = (s: CartState) => s.items.reduce((n, i) => n + i.qty, 0);
export const dishQty = (dishId: string) => (s: CartState) =>
  s.items.reduce((n, i) => (i.dishId === dishId ? n + i.qty : n), 0);
