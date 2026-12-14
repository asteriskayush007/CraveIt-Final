import type { Bill } from "@/types";
import { rupee } from "@/lib/format";
import { cn } from "@/lib/cn";

function Row({ label, value, tone, strong }: { label: string; value: string; tone?: "good"; strong?: boolean }) {
  return (
    <div className={cn("flex items-center justify-between gap-4", strong ? "text-body font-extrabold" : "text-small", tone === "good" && "font-semibold text-pudina-deep")}>
      <dt className={cn(!strong && !tone && "text-muted")}>{label}</dt>
      <dd className="font-display tabular-nums">{value}</dd>
    </div>
  );
}

export function BillBreakdown({ bill, className }: { bill: Bill; className?: string }) {
  return (
    <dl className={cn("space-y-2.5", className)}>
      <Row label="Item total" value={rupee(bill.itemTotal)} />
      <Row label="Delivery" value={bill.delivery === 0 ? "Free" : rupee(bill.delivery)} tone={bill.delivery === 0 ? "good" : undefined} />
      <Row label="GST & platform fee" value={rupee(bill.taxes)} />
      {bill.discount > 0 && <Row label={`Discount (${bill.couponCode})`} value={`− ${rupee(bill.discount)}`} tone="good" />}
      <div className="border-t border-dashed border-line-strong pt-3">
        <Row label="To pay" value={rupee(bill.total)} strong />
      </div>
    </dl>
  );
}
