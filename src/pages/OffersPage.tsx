import { Link } from "react-router-dom";
import { BadgePercent, Sparkles } from "lucide-react";
import { getOffers, listRestaurants } from "@/lib/api";
import { useAsync } from "@/hooks/useAsync";
import { CouponTicket } from "@/features/home/OfferCarousel";
import { RestaurantCard } from "@/features/restaurants/RestaurantCard";
import { gridClass } from "@/features/home/RestaurantGrid";
import { Sticker } from "@/components/ui/Badge";
import { buttonStyles } from "@/components/ui/Button";
import { ErrorState } from "@/components/ui/EmptyState";
import { RestaurantCardSkeleton, Skeleton } from "@/components/ui/Skeleton";

export default function OffersPage() {
  const offers = useAsync(getOffers, []);
  const places = useAsync(() => listRestaurants({ offers: true, sort: "rating" }), []);

  return (
    <div className="mx-auto max-w-page space-y-section px-gutter pt-8 lg:pt-12">
      <header className="flex flex-wrap items-end justify-between gap-6">
        <div className="max-w-2xl">
          <Sticker tone="gulabi" tilt={-2}>
            <BadgePercent className="size-3.5" aria-hidden /> Bawaal Deals
          </Sticker>
          <h1 className="mt-4 text-h1">Pet bharo, jeb bachao.</h1>
          <p className="mt-3 text-body text-muted">
            Koi bhi code copy karo aur cart mein lagao. ₹499 se upar order par delivery waise bhi free milti hai.
          </p>
        </div>
        <Link to="/search" className={buttonStyles({ variant: "outline" })}>
          <Sparkles className="size-4" aria-hidden /> Dish search karo
        </Link>
      </header>

      <section aria-labelledby="coupons-heading" className="space-y-5">
        <h2 id="coupons-heading" className="text-h2">
          Active coupons
        </h2>
        {offers.error ? (
          <ErrorState onRetry={offers.reload} />
        ) : offers.loading && !offers.data ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 5 }, (_, i) => (
              <Skeleton key={i} className="h-[172px] w-full rounded-card" />
            ))}
          </div>
        ) : (
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {offers.data?.map((c) => (
              <li key={c.code}>
                <CouponTicket coupon={c} className="w-full" />
              </li>
            ))}
          </ul>
        )}
      </section>

      <section aria-labelledby="offer-restaurants-heading" className="space-y-5">
        <div>
          <h2 id="offer-restaurants-heading" className="text-h2">
            Thikaane jinpe offers chal rahe hain
          </h2>
          <p className="mt-1 text-muted">Top-rated kitchens jahan ye deals seedha kaam karengi.</p>
        </div>
        {places.error ? (
          <ErrorState onRetry={places.reload} />
        ) : places.loading && !places.data ? (
          <div className={gridClass} aria-busy>
            {Array.from({ length: 8 }, (_, i) => (
              <RestaurantCardSkeleton key={i} />
            ))}
          </div>
        ) : (
          <div className={gridClass}>
            {places.data?.map((r, i) => (
              <RestaurantCard key={r.id} restaurant={r} priority={i < 4} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
