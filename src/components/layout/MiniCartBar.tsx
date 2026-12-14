import { AnimatePresence, motion } from "framer-motion";
import { useLocation } from "react-router-dom";
import { ChevronRight, ShoppingBag } from "lucide-react";
import { cartCount, useCart } from "@/store/cart";
import { useUi } from "@/store/ui";
import { useBill } from "@/features/cart/useBill";
import { rupee } from "@/lib/format";

/** Sticky mobile summary that sits above the bottom navigation. */
export function MiniCartBar() {
  const count = useCart(cartCount);
  const setCartOpen = useUi((s) => s.setCartOpen);
  const { restaurant, bill } = useBill();
  const { pathname } = useLocation();
  const show = count > 0 && !pathname.startsWith("/checkout");

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ type: "spring", damping: 28, stiffness: 320 }}
          className="fixed inset-x-3 bottom-[calc(72px+env(safe-area-inset-bottom))] z-40 md:hidden"
        >
          <button
            type="button"
            onClick={() => setCartOpen(true)}
            className="flex min-h-14 w-full items-center gap-3 rounded-card bg-ink px-4 text-left text-cream shadow-lift"
          >
            <span className="grid size-9 shrink-0 place-items-center rounded-full bg-haldi text-ink">
              <ShoppingBag className="size-4" aria-hidden />
            </span>
            <span className="min-w-0 flex-1 leading-tight">
              <span className="block font-display font-bold">
                {count} {count === 1 ? "item" : "items"} · {rupee(bill.itemTotal)}
              </span>
              <span className="block truncate text-tiny text-cream/70">{restaurant?.name}</span>
            </span>
            <span className="flex items-center font-display text-small font-bold text-haldi">
              Cart dekho
              <ChevronRight className="size-4" aria-hidden />
            </span>
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
