import { create } from "zustand";
import type { CategoryKey } from "@/types";
import type { PriceBand, SortKey } from "@/lib/api";

interface FilterState {
  cat: CategoryKey | null;
  veg: boolean;
  rating4: boolean;
  fast: boolean;
  offers: boolean;
  price: PriceBand | null;
  sort: SortKey;
  setCat: (cat: CategoryKey | null) => void;
  toggle: (key: "veg" | "rating4" | "fast" | "offers") => void;
  setPrice: (price: PriceBand | null) => void;
  setSort: (sort: SortKey) => void;
  reset: () => void;
}

const initial = { cat: null, veg: false, rating4: false, fast: false, offers: false, price: null, sort: "relevance" as SortKey };

export const useFilters = create<FilterState>((set) => ({
  ...initial,
  setCat: (cat) => set({ cat }),
  toggle: (key) => set((s) => ({ [key]: !s[key] }) as Pick<FilterState, typeof key>),
  setPrice: (price) => set({ price }),
  setSort: (sort) => set({ sort }),
  reset: () => set({ ...initial }),
}));
