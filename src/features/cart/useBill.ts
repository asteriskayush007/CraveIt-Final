import { useEffect, useMemo, useState } from "react";
import { quoteCart, resolveRestaurantSync } from "@/lib/api";
import { computeBill } from "@/lib/pricing";
import { useCart } from "@/store/cart";
import type { Bill } from "@/types";

export function useBill() {
  const items = useCart((s) => s.items);
  const coupon = useCart((s) => s.coupon);
  const restaurantId = useCart((s) => s.restaurantId);
  const restaurant = useMemo(() => resolveRestaurantSync(restaurantId ?? ""), [restaurantId]);

  const optimisticBill = useMemo(() => computeBill(items, restaurant, coupon), [items, restaurant, coupon]);
  const [serverBill, setServerBill] = useState<Bill | null>(null);
  const [quoting, setQuoting] = useState(false);
  const [quoteError, setQuoteError] = useState<string | null>(null);

  useEffect(() => {
    if (items.length === 0) {
      setServerBill(null);
      setQuoteError(null);
      return;
    }

    let cancelled = false;
    setQuoting(true);
    setQuoteError(null);

    quoteCart(items, coupon)
      .then((res) => {
        if (cancelled) return;
        const itemTotal = Math.round(res.subtotalPaise / 100);
        const taxes = Math.round(res.taxPaise / 100);
        const delivery = Math.round(res.deliveryChargePaise / 100);
        const discount = Math.round(res.discountPaise / 100);
        const total = Math.round(res.totalPaise / 100);
        const appliedCode = res.appliedOffer?.code || (discount > 0 && coupon ? coupon : undefined);
        setServerBill({
          itemTotal,
          taxes,
          delivery,
          discount,
          total,
          couponCode: appliedCode,
        });
      })
      .catch((err) => {
        if (cancelled) return;
        setServerBill(null);
        setQuoteError((err as Error).message || "Quote calculate nahi ho paya.");
      })
      .finally(() => {
        if (!cancelled) setQuoting(false);
      });

    return () => {
      cancelled = true;
    };
  }, [items, coupon, restaurantId]);

  return {
    restaurant,
    bill: serverBill ?? optimisticBill,
    quoting,
    quoteError,
  };
}
