import type { Bill, CartLine, MenuDish, Restaurant } from "@/types";
import { getCachedCouponByCode } from "@/lib/api";

export const FREE_DELIVERY_ABOVE = 499;
const GST_RATE = 0.05;

export interface CouponCheck {
  ok: boolean;
  discount: number;
  message: string;
}

export function checkCoupon(code: string, itemTotal: number, delivery: number): CouponCheck {
  const coupon = getCachedCouponByCode(code);
  if (!coupon) return { ok: false, discount: 0, message: "Server pe verify hoga — Apply dabao." };
  if (itemTotal < coupon.min) {
    return { ok: false, discount: 0, message: `${coupon.code} ke liye ₹${coupon.min - itemTotal} ka aur order chahiye.` };
  }
  let discount = 0;
  if (coupon.kind === "percent") discount = Math.min(Math.round((itemTotal * coupon.value) / 100), coupon.cap ?? Infinity);
  if (coupon.kind === "flat") discount = coupon.value;
  if (coupon.kind === "delivery") discount = delivery;
  return { ok: true, discount, message: `${coupon.code} valid lagta hai.` };
}

export function computeBill(items: CartLine[], restaurant: Restaurant | undefined, couponCode: string | null): Bill {
  const itemTotal = items.reduce((sum, l) => sum + l.unitPrice * l.qty, 0);
  const baseDelivery = restaurant && itemTotal > 0 ? restaurant.deliveryFee : 0;
  const delivery = itemTotal >= FREE_DELIVERY_ABOVE ? 0 : baseDelivery;
  const taxes = itemTotal > 0 ? Math.round(itemTotal * GST_RATE) : 0;
  const check = couponCode ? checkCoupon(couponCode, itemTotal, delivery) : null;
  const discount = check?.ok ? check.discount : 0;
  return {
    itemTotal,
    delivery,
    taxes,
    discount,
    total: Math.max(0, itemTotal + delivery + taxes - discount),
    couponCode: couponCode ?? undefined,
  };
}

/** Turns a dish and its chosen option ids into a cart line with backend product/variant/addon IDs. */
export function lineFromDish(dish: MenuDish, selected: string[] = []): Omit<CartLine, "qty"> {
  const picked = (dish.groups ?? []).flatMap((g) =>
    g.options.filter((o) => selected.includes(`${g.id}:${o.id}`)).map((o) => ({ ...o, group: g.id }))
  );
  const variantPick = picked.find((o) => o.group === "variant");
  const addonIds = picked.filter((o) => o.group !== "variant").map((o) => o.id);
  const extra = picked.reduce((sum, o) => sum + o.price, 0);
  return {
    key: [dish.id, ...[...selected].sort()].join("|"),
    dishId: dish.id,
    backendProductId: dish.backendProductId,
    variantId: variantPick?.id ?? dish.variantId,
    addonIds,
    restaurantId: dish.restaurantId,
    name: dish.name,
    veg: dish.veg,
    unitPrice: dish.price + extra,
    optionsLabel: picked.map((o) => o.name).join(", "),
    photo: dish.photo,
  };
}
