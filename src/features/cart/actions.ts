import type { CartLine } from "@/types";
import { resolveRestaurantSync } from "@/lib/api";
import { useCart } from "@/store/cart";
import { useUi } from "@/store/ui";

/** Adds to the cart; if the cart belongs to another restaurant, asks before replacing it. */
export function addToCart(line: Omit<CartLine, "qty">, qty = 1): boolean {
  const cart = useCart.getState();
  if (cart.items.length && cart.restaurantId !== line.restaurantId) {
    useUi.getState().askReplace({
      restaurantName: resolveRestaurantSync(cart.restaurantId ?? "")?.name ?? "pichhle restaurant",
      confirm: () => useCart.getState().replaceWith(line.restaurantId, [{ ...line, qty }]),
    });
    return false;
  }
  cart.add(line, qty);
  return true;
}

export function reorder(lines: CartLine[], restaurantId: string) {
  const cart = useCart.getState();
  const apply = () => {
    cart.replaceWith(restaurantId, lines);
    useUi.getState().setCartOpen(true);
  };
  if (cart.items.length && cart.restaurantId !== restaurantId) {
    useUi.getState().askReplace({
      restaurantName: resolveRestaurantSync(cart.restaurantId ?? "")?.name ?? "pichhle restaurant",
      confirm: apply,
    });
  } else apply();
}
