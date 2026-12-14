import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { Check, ChefHat, ClipboardCheck, MessageCircle, PackageCheck, Phone, Bike, Star } from "lucide-react";
import { fetchOrderByNumber } from "@/lib/api";
import { useUser } from "@/store/user";
import { useUi } from "@/store/ui";
import { useNow } from "@/hooks/useNow";
import { progressOf, STAGES } from "@/lib/tracking";
import { partners } from "@/data/seed";
import { MapPlaceholder } from "@/features/tracking/MapPlaceholder";
import { BillBreakdown } from "@/features/cart/BillBreakdown";
import { reorder } from "@/features/cart/actions";
import { EmptyState } from "@/components/ui/EmptyState";
import { NotFoundArt } from "@/components/ui/Illustrations";
import { Button, buttonStyles } from "@/components/ui/Button";
import { VegMark } from "@/components/ui/VegMark";
import { rupee } from "@/lib/format";
import { cn } from "@/lib/cn";

const icons = [ClipboardCheck, ChefHat, Bike, PackageCheck];

export default function TrackingPage() {
  const { id } = useParams();
  const accessToken = useUser((s) => s.accessToken);
  const upsertOrder = useUser((s) => s.upsertOrder);
  const order = useUser((s) => s.orders.find((o) => o.id === id));
  const toast = useUi((s) => s.toast);
  const now = useNow(5000);

  useEffect(() => {
    if (!id) return;
    let cancelled = false;
    const poll = () => {
      fetchOrderByNumber(id, accessToken)
        .then((fresh) => {
          if (!cancelled && fresh) upsertOrder(fresh);
        })
        .catch(() => {});
    };
    poll();
    const timer = setInterval(poll, 10000);
    return () => {
      cancelled = true;
      clearInterval(timer);
    };
  }, [id, accessToken, upsertOrder]);

  if (!order) {
    return (
      <EmptyState
        art={<NotFoundArt />}
        title="Ye order mila hi nahi"
        text="Shayad login nahi hai, ya order kisi aur phone se hua tha."
        action={{ label: "Mere orders", to: "/orders" }}
        className="py-24"
      />
    );
  }

  const p = progressOf(order, now);
  const partner = partners[order.id.charCodeAt(order.id.length - 1) % partners.length];
  const riderT = p.stage < 2 ? 0 : p.stage === 2 ? p.within : 1;

  return (
    <div className="mx-auto grid max-w-page gap-10 px-gutter pb-6 pt-8 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:gap-14 lg:pt-12">
      <div className="space-y-8">
        <div>
          <p className="text-small font-semibold text-muted">
            Order {order.id} · {order.restaurantName}
          </p>
          <h1 className="mt-2 text-h1" aria-live="polite">
            {p.cancelled ? "Ye order cancel ho gaya" : p.delivered ? "Pahunch gaya. Ab kha lo." : p.stage === 2 ? "Rider nikal chuka hai" : p.stage === 1 ? "Kitchen mein bawaal" : "Order pakka ho gaya"}
          </h1>
          <p className="mt-3 inline-flex items-center gap-3 rounded-md bg-haldi px-4 py-2 font-display text-h3 font-bold">
            {p.cancelled ? "Cancelled" : p.delivered ? "Delivered" : `${p.minutesLeft} min mein pahunchega`}
          </p>
        </div>

        <MapPlaceholder progress={riderT} />

        {p.delivered && (
          <div className="flex flex-wrap gap-3">
            <Button onClick={() => reorder(order.items, order.restaurantId)}>Wahi dobara mangao</Button>
            <Link to="/" className={buttonStyles({ variant: "outline" })}>
              Home chalo
            </Link>
          </div>
        )}
      </div>

      <div className="space-y-6">
        <ol className="relative space-y-7 rounded-xl border border-line bg-surface p-6 shadow-soft" aria-label="Order progress">
          {STAGES.map((s, i) => {
            const done = i < p.stage || p.delivered;
            const current = i === p.stage && !p.delivered;
            const Icon = icons[i];
            return (
              <li key={s.key} className="relative flex items-start gap-4" aria-current={current ? "step" : undefined}>
                {i < STAGES.length - 1 && (
                  <span className="absolute -bottom-7 left-[20px] top-11 w-1 rounded-full bg-line" aria-hidden>
                    <motion.span
                      className="block size-full origin-top rounded-full bg-ink"
                      animate={{ scaleY: done ? 1 : current ? p.within : 0 }}
                      transition={{ duration: 0.9, ease: "linear" }}
                    />
                  </span>
                )}
                <span
                  className={cn(
                    "relative z-10 grid size-11 shrink-0 place-items-center rounded-full border-2 border-ink transition-colors duration-500",
                    done ? "bg-ink text-haldi" : current ? "bg-haldi" : "bg-surface text-muted"
                  )}
                >
                  {done ? <Check className="size-5" aria-hidden /> : <Icon className="size-5" aria-hidden />}
                  {current && <span className="absolute inset-0 animate-ping rounded-full border-2 border-haldi-deep motion-reduce:hidden" aria-hidden />}
                </span>
                <div className={cn("pt-1.5", !done && !current && "text-muted")}>
                  <p className="font-display text-h3 font-bold">{s.label}</p>
                  <p className="text-small">{s.note}</p>
                </div>
              </li>
            );
          })}
        </ol>

        {p.stage >= 1 && (
          <div className="flex items-center gap-4 rounded-card border border-line bg-surface p-4 shadow-soft">
            <span className="grid size-14 shrink-0 place-items-center rounded-full bg-gulabi font-display text-h3 font-extrabold">{partner.name.charAt(0)}</span>
            <div className="min-w-0 flex-1">
              <p className="truncate font-display font-bold">{partner.name}</p>
              <p className="flex items-center gap-1 text-small text-muted">
                <Star className="size-3.5 fill-haldi stroke-ink" aria-hidden /> {partner.rating} · {partner.trips} deliveries
              </p>
              <p className="truncate text-tiny text-muted">{partner.vehicle}</p>
            </div>
            <a href={`tel:${partner.phone}`} aria-label={`Call ${partner.name}`} className={buttonStyles({ variant: "dark", size: "icon" })}>
              <Phone className="size-5" aria-hidden />
            </a>
            <button type="button" aria-label={`Message ${partner.name}`} onClick={() => toast("Rider ko message bhej diya.")} className={buttonStyles({ variant: "outline", size: "icon" })}>
              <MessageCircle className="size-5" aria-hidden />
            </button>
          </div>
        )}

        <div className="space-y-4 rounded-card border border-line bg-surface p-5">
          <ul className="space-y-2">
            {order.items.map((l) => (
              <li key={l.key} className="flex items-start gap-3 text-small">
                <VegMark veg={l.veg} className="mt-0.5" />
                <span className="flex-1 font-semibold">
                  {l.qty} × {l.name}
                </span>
                <span className="font-display font-bold tabular-nums">{rupee(l.unitPrice * l.qty)}</span>
              </li>
            ))}
          </ul>
          <BillBreakdown bill={order.bill} />
          <p className="border-t border-line pt-4 text-small text-muted">
            {order.address.label}: {order.address.line1}, {order.address.area}. Payment: {order.payment}.
          </p>
        </div>
      </div>
    </div>
  );
}
