import { Link } from "react-router-dom";
import { ArrowRight, Copy } from "lucide-react";
import { getOffers } from "@/lib/api";
import { useAsync } from "@/hooks/useAsync";
import { useUi } from "@/store/ui";
import { Skeleton } from "@/components/ui/Skeleton";
import { ErrorState } from "@/components/ui/EmptyState";
import { cn } from "@/lib/cn";
import type { Coupon } from "@/types";

const tints: Record<Coupon["tint"], string> = {
  haldi: "bg-haldi text-ink",
  gulabi: "bg-gulabi text-ink",
  pudina: "bg-pudina text-ink",
  ink: "bg-ink text-cream",
};

export function CouponTicket({ coupon, className }: { coupon: Coupon; className?: string }) {
  const toast = useUi((s) => s.toast);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(coupon.code);
    } catch {
      /* clipboard can be blocked; the toast still confirms the code */
    }
    toast(`${coupon.code} copy ho gaya. Cart mein lagao.`, "success");
  };

  return (
    <div className={cn("ticket flex h-[172px] w-[min(78vw,310px)] shrink-0 flex-col transition duration-200 hover:-translate-y-0.5", tints[coupon.tint], className)}>
      <div className="flex flex-[68] flex-col justify-center px-6">
        <p className="font-display text-[1.65rem] font-extrabold leading-none tracking-tight">{coupon.shortLabel}</p>
        <p className="mt-2 text-small font-semibold">{coupon.title}</p>
        <p className={cn("text-tiny", coupon.tint === "ink" ? "text-cream/75" : "text-ink/75")}>{coupon.desc}</p>
      </div>
      <div className="flex flex-[32] items-center justify-between gap-3 border-t-2 border-dashed border-current/40 px-6">
        <span className="font-display text-small font-extrabold tracking-[0.12em]">{coupon.code}</span>
        <button
          type="button"
          onClick={copy}
          aria-label={`Copy code ${coupon.code}`}
          className="flex min-h-11 items-center gap-1.5 rounded-md px-2 text-small font-bold underline-offset-4 hover:underline"
        >
          <Copy className="size-4" aria-hidden /> Copy
        </button>
      </div>
    </div>
  );
}

export function OfferCarousel() {
  const { data, loading, error, reload } = useAsync(getOffers, []);
  if (error) return <ErrorState onRetry={reload} />;

  return (
    <section aria-labelledby="offers-title" className="mx-auto mt-section max-w-page">
      <div className="flex items-end justify-between gap-4 px-gutter pb-3">
        <div>
          <h2 id="offers-title" className="text-h2">
            Aaj ke bawaal offers
          </h2>
          <p className="mt-1 text-small text-muted">Code copy karo aur cart mein seedha chhoot pao.</p>
        </div>
        <Link to="/offers" className="inline-flex min-h-11 shrink-0 items-center gap-1.5 text-small font-bold underline decoration-haldi decoration-[3px] underline-offset-4 transition hover:text-ink-soft">
          Sab offers <ArrowRight className="size-4" aria-hidden />
        </Link>
      </div>
      <ul className="no-scrollbar snap-rail flex gap-4 overflow-x-auto scroll-px-4 px-gutter py-2">
        {loading && !data
          ? Array.from({ length: 4 }, (_, i) => (
              <li key={i}>
                <Skeleton className="h-[172px] w-[min(78vw,310px)] rounded-card" />
              </li>
            ))
          : data?.map((c) => (
              <li key={c.code} className="shrink-0">
                <CouponTicket coupon={c} />
              </li>
            ))}
      </ul>
    </section>
  );
}
