import { useEffect, useState, type FormEvent } from "react";
import { Check, Tag, X } from "lucide-react";
import { getCachedCoupons, getOffers } from "@/lib/api";
import { checkCoupon } from "@/lib/pricing";
import { useCart } from "@/store/cart";
import { useUi } from "@/store/ui";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";
import { rupee } from "@/lib/format";
import { useBill } from "./useBill";
import type { Coupon } from "@/types";

export function CouponBox() {
  const applied = useCart((s) => s.coupon);
  const setCoupon = useCart((s) => s.setCoupon);
  const toast = useUi((s) => s.toast);
  const { bill, quoting, quoteError } = useBill();
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [availableCoupons, setAvailableCoupons] = useState<Coupon[]>(getCachedCoupons);

  useEffect(() => {
    if (availableCoupons.length === 0) {
      getOffers()
        .then(setAvailableCoupons)
        .catch(() => {});
    }
  }, [availableCoupons.length]);

  const apply = (value: string) => {
    const clean = value.trim().toUpperCase();
    if (!clean) return;
    const precheck = checkCoupon(clean, bill.itemTotal, bill.delivery);
    if (getCachedCoupons().some((c) => c.code === clean) && !precheck.ok) {
      setError(precheck.message);
      return;
    }
    setError("");
    setCode("");
    setCoupon(clean);
    toast(`${clean} server par apply ho raha hai...`, "success");
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (code.trim()) apply(code);
  };

  if (applied) {
    const stillValid = bill.couponCode === applied && bill.discount > 0 && !quoteError;
    return (
      <div className={cn("flex items-center gap-3 rounded-card border-[1.5px] border-dashed p-3", stillValid ? "border-pudina bg-pudina-soft" : "border-chili bg-chili-soft")}>
        <span className={cn("grid size-9 shrink-0 place-items-center rounded-full text-surface", stillValid ? "bg-pudina-deep" : "bg-chili-deep")}>
          {stillValid ? <Check className="size-4" aria-hidden /> : <Tag className="size-4" aria-hidden />}
        </span>
        <div className="min-w-0 flex-1 text-small">
          <p className="font-bold">
            {applied} {quoting ? "verify ho raha hai..." : stillValid ? "laga hua hai" : "abhi lagu nahi"}
          </p>
          <p className="text-muted">
            {stillValid
              ? `Aap ${rupee(bill.discount)} bacha rahe ho`
              : quoteError || checkCoupon(applied, bill.itemTotal, bill.delivery).message}
          </p>
        </div>
        <button type="button" onClick={() => setCoupon(null)} aria-label="Remove coupon" className="grid size-11 shrink-0 place-items-center rounded-full hover:bg-surface">
          <X className="size-4" aria-hidden />
        </button>
      </div>
    );
  }

  return (
    <div>
      <form onSubmit={onSubmit} className="flex gap-2">
        <label className="sr-only" htmlFor="coupon-input">
          Coupon code
        </label>
        <div className={cn("flex min-h-12 min-w-0 flex-1 items-center gap-2 rounded-md border bg-surface px-3 focus-within:ring-2 focus-within:ring-haldi", error ? "border-chili" : "border-line-strong")}>
          <Tag className="size-4 shrink-0 text-muted" aria-hidden />
          <input
            id="coupon-input"
            value={code}
            onChange={(e) => {
              setCode(e.target.value.toUpperCase());
              setError("");
            }}
            placeholder="Coupon code"
            autoCapitalize="characters"
            className="min-w-0 flex-1 bg-transparent text-small font-semibold uppercase outline-none placeholder:font-normal placeholder:normal-case"
          />
        </div>
        <Button type="submit" variant="dark" disabled={!code.trim() || quoting}>
          Apply
        </Button>
      </form>
      {(error || quoteError) && (
        <p className="mt-2 text-small font-medium text-chili-deep" role="alert">
          {error || quoteError}
        </p>
      )}
      {availableCoupons.length > 0 && (
        <div className="no-scrollbar -mx-5 mt-3 flex gap-2 overflow-x-auto px-5">
          {availableCoupons.slice(0, 4).map((c) => (
            <button
              key={c.code}
              type="button"
              onClick={() => apply(c.code)}
              className="min-h-11 shrink-0 rounded-md border border-dashed border-line-strong px-3 text-tiny font-bold hover:border-ink"
            >
              {c.code}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
