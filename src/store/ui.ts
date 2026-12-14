import { create } from "zustand";
import type { MenuDish } from "@/types";

export interface Toast {
  id: number;
  text: string;
  tone: "default" | "success" | "error";
}

interface ReplacePrompt {
  restaurantName: string;
  confirm: () => void;
}

interface UiState {
  cartOpen: boolean;
  authOpen: boolean;
  cityOpen: boolean;
  customizing: MenuDish | null;
  replacePrompt: ReplacePrompt | null;
  toasts: Toast[];
  setCartOpen: (open: boolean) => void;
  setAuthOpen: (open: boolean) => void;
  setCityOpen: (open: boolean) => void;
  customize: (dish: MenuDish | null) => void;
  askReplace: (prompt: ReplacePrompt | null) => void;
  toast: (text: string, tone?: Toast["tone"]) => void;
  dismissToast: (id: number) => void;
}

let toastId = 0;

export const useUi = create<UiState>((set, get) => ({
  cartOpen: false,
  authOpen: false,
  cityOpen: false,
  customizing: null,
  replacePrompt: null,
  toasts: [],
  setCartOpen: (cartOpen) => set({ cartOpen }),
  setAuthOpen: (authOpen) => set({ authOpen }),
  setCityOpen: (cityOpen) => set({ cityOpen }),
  customize: (customizing) => set({ customizing }),
  askReplace: (replacePrompt) => set({ replacePrompt }),
  toast: (text, tone = "default") => {
    const id = ++toastId;
    set((s) => ({ toasts: [...s.toasts.slice(-2), { id, text, tone }] }));
    setTimeout(() => get().dismissToast(id), 3200);
  },
  dismissToast: (id) => set((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) })),
}));
