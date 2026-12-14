import { useEffect } from "react";
import { Link } from "react-router-dom";
import { RotateCcw } from "lucide-react";
import { useUser } from "@/store/user";
import { useUi } from "@/store/ui";
import { useNow } from "@/hooks/useNow";
import { progressOf } from "@/lib/tracking";
import { reorder } from "@/features/cart/actions";
import { AccountTabs } from "@/features/account/AccountTabs";
import { EmptyState } from "@/components/ui/EmptyState";
import { NoOrdersArt } from "@/components/ui/Illustrations";
import { SmartImage } from "@/components/ui/SmartImage";
import { Badge } from "@/components/ui/Badge";
import { Button, buttonStyles } from "@/components/ui/Button";
import { rupee, timeAgo } from "@/lib/format";

export default function OrdersPage() {
  const { loggedIn, orders, refreshOrders } = useUser();
  const setAuthOpen = useUi((s) => s.setAuthOpen);
  const now = useNow(5000);

  useEffect(() => {
    if (loggedIn) {
      refreshOrders().catch(() => {});
    }
  }, [loggedIn, refreshOrders]);

  return (
    <div className="mx-auto max-w-page space-y-8 px-gutter pt-8 lg:pt-12">
      <AccountTabs />
      {!loggedIn ? (
        <EmptyState art={<NoOrdersArt />} title="Login karo, orders dikhenge" text="Purane orders aur reorder ek tap door hain." action={{ label: "Login karo", onClick: () => setAuthOpen(true) }} />
      ) : orders.length === 0 ? (
        <EmptyState art={<NoOrdersArt />} title="Abhi tak kuch order nahi kiya?" text="Pehla order sabse yaadgaar hota hai." action={{ label: "Khana dhundo", to: "/" }} />
      ) : (
        <ul className="grid gap-5 lg:grid-cols-2">
          {orders.map((o) => {
            const p = progressOf(o, now);
            const delivered = p.delivered;
            const cancelled = !!p.cancelled;
            return (
              <li key={o.id} className="rounded-card border border-line bg-surface p-4 shadow-soft sm:p-5">
                <div className="flex items-start gap-4">
                  <SmartImage photo={o.restaurantPhoto} alt="" width={160} height={160} sizes="80px" className="w-20 shrink-0 rounded-md" />
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="truncate text-h3">{o.restaurantName}</h2>
                      <Badge tone={delivered ? "pudina" : cancelled ? "chili" : "haldi"}>
                        {cancelled ? "Cancelled" : delivered ? "Delivered" : o.backendStatus || "Live"}
                      </Badge>
                    </div>
                    <p className="mt-1 text-small text-muted">
                      {timeAgo(o.placedAt, now)} · {o.id}
                    </p>
                    <p className="mt-2 line-clamp-2 text-small">{o.items.map((l) => `${l.qty} × ${l.name}`).join(", ")}</p>
                  </div>
                </div>
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-dashed border-line-strong pt-4">
                  <p className="font-display text-h3 font-bold tabular-nums">{rupee(o.bill.total)}</p>
                  <div className="flex gap-2">
                    {!delivered && (
                      <Link to={`/order/${o.id}`} className={buttonStyles({ variant: "dark" })}>
                        Track karo
                      </Link>
                    )}
                    <Button variant={delivered ? "primary" : "outline"} onClick={() => reorder(o.items, o.restaurantId)}>
                      <RotateCcw className="size-4" aria-hidden /> Reorder
                    </Button>
                    {delivered && (
                      <Link to={`/order/${o.id}`} className={buttonStyles({ variant: "outline" })}>
                        Details
                      </Link>
                    )}
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
