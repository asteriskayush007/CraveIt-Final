import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Copy, Sparkles, Tag, X } from "lucide-react";
import { getLiveCoupons, getOffers, subscribeLiveOffers } from "@/lib/api";
import { useUi } from "@/store/ui";
import type { Coupon } from "@/types";

const DISMISSED_KEY = "craveit_dismissed_offer_popups_v1";

function getDismissedSet(): Set<string> {
  try {
    const raw = sessionStorage.getItem(DISMISSED_KEY);
    return new Set<string>(raw ? (JSON.parse(raw) as string[]) : []);
  } catch {
    return new Set();
  }
}

function addDismissedCode(code: string) {
  try {
    const set = getDismissedSet();
    set.add(code);
    sessionStorage.setItem(DISMISSED_KEY, JSON.stringify(Array.from(set)));
  } catch {
    // ignore
  }
}

function useLiveBackendOffers() {
  const [liveOffers, setLiveOffers] = useState<Coupon[]>(() => getLiveCoupons());

  useEffect(() => {
    const sync = () => {
      void getOffers().then(() => {
        setLiveOffers(getLiveCoupons());
      });
    };
    const unsub = subscribeLiveOffers(() => {
      setLiveOffers(getLiveCoupons());
    });
    sync();
    window.addEventListener("focus", sync);
    const id = window.setInterval(() => {
      if (document.visibilityState === "visible") {
        sync();
      }
    }, 15000);
    return () => {
      unsub();
      window.removeEventListener("focus", sync);
      window.clearInterval(id);
    };
  }, []);

  return liveOffers;
}

export function CraveItLiveOfferBanner() {
  const offers = useLiveBackendOffers();
  const toast = useUi((s) => s.toast);

  if (offers.length === 0) return null;
  const primary = offers[0];

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(primary.code);
    } catch {
      // ignore
    }
    toast(`${primary.code} copy ho gaya. Cart mein lagao.`, "success");
  };

  return (
    <div className="mx-auto mt-6 max-w-page px-gutter">
      <div className="flex flex-col gap-4 rounded-card border-2 border-ink bg-haldi p-4 text-ink shadow-pop sm:flex-row sm:items-center sm:justify-between sm:p-5">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-ink px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-haldi">
            <Sparkles className="size-3" aria-hidden /> Live Crave It Deal
          </div>
          <p className="font-display text-lg font-extrabold leading-snug sm:text-xl">
            {primary.shortLabel} — {primary.title}
          </p>
          <p className="text-small text-ink/80">{primary.desc}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={copy}
            className="inline-flex min-h-10 items-center gap-1.5 rounded-pill border-2 border-dashed border-ink bg-cream px-3.5 py-1.5 font-display text-small font-extrabold tracking-wider text-ink transition hover:bg-white cursor-pointer"
          >
            <Tag className="size-3.5" aria-hidden />
            {primary.code}
            <Copy className="size-3.5" aria-hidden />
          </button>
          <Link
            to="/offers"
            className="inline-flex min-h-10 items-center rounded-pill bg-ink px-4 py-1.5 font-display text-small font-bold text-cream hover:bg-ink-soft"
          >
            All Offers ({offers.length})
          </Link>
        </div>
      </div>
    </div>
  );
}

export function CraveItLiveOfferPopup() {
  const offers = useLiveBackendOffers();
  const toast = useUi((s) => s.toast);
  const [version, setVersion] = useState(0);

  useEffect(() => {
    setVersion((v) => v + 1);
  }, [offers]);

  const activeOffer = useMemo(() => {
    const dismissed = getDismissedSet();
    return offers.find((o) => !dismissed.has(o.code)) ?? null;
  }, [offers, version]);

  if (!activeOffer) return null;

  const dismiss = () => {
    addDismissedCode(activeOffer.code);
    setVersion((v) => v + 1);
  };

  const copyAndDismiss = async () => {
    try {
      await navigator.clipboard.writeText(activeOffer.code);
    } catch {
      // ignore
    }
    toast(`${activeOffer.code} copy ho gaya! Checkout mein lagao.`, "success");
    dismiss();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="crave-offer-popup-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/60 p-4 backdrop-blur-xs"
    >
      <div className="relative w-full max-w-md overflow-hidden rounded-card border-2 border-ink bg-cream text-ink shadow-pop">
        <div className="border-b-2 border-ink bg-haldi px-6 py-5">
          <button
            type="button"
            onClick={dismiss}
            aria-label="Close offer popup"
            className="absolute right-3.5 top-3.5 grid size-8 place-items-center rounded-full bg-ink text-haldi cursor-pointer"
          >
            <X className="size-4" />
          </button>
          <div className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-ink px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-haldi">
            <Sparkles className="size-3" aria-hidden /> Aaj Ka Special Offer
          </div>
          <h3 id="crave-offer-popup-title" className="font-display text-2xl font-extrabold leading-tight">
            {activeOffer.shortLabel}
          </h3>
          <p className="mt-1 text-small font-semibold text-ink/80">{activeOffer.title}</p>
        </div>

        <div className="space-y-4 p-6">
          <p className="text-small text-muted">{activeOffer.desc}</p>

          <div className="flex items-center justify-between rounded-md border-2 border-dashed border-ink/50 bg-surface px-4 py-3">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-muted">Promo Code</p>
              <p className="font-display text-xl font-extrabold tracking-widest text-ink">
                {activeOffer.code}
              </p>
            </div>
            {activeOffer.min > 0 && (
              <span className="rounded-pill border border-line-strong bg-haldi-soft px-3 py-1 text-tiny font-bold">
                Min ₹{activeOffer.min}
              </span>
            )}
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={copyAndDismiss}
              className="flex-1 rounded-pill bg-ink px-4 py-3 font-display text-small font-bold text-haldi hover:bg-ink-soft cursor-pointer"
            >
              Code Copy Karo
            </button>
            <Link
              to="/offers"
              onClick={dismiss}
              className="rounded-pill border-2 border-ink bg-surface px-4 py-2.5 font-display text-small font-bold text-ink hover:bg-haldi-soft"
            >
              Offers
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
