import { BadgePercent, Leaf, Star, X, Zap } from "lucide-react";
import { listRestaurants, type PriceBand, type SortKey } from "@/lib/api";
import { useAsync } from "@/hooks/useAsync";
import { useFilters } from "@/store/filters";
import { useUser } from "@/store/user";
import { useUi } from "@/store/ui";
import { categories } from "@/data/categories";
import { Chip } from "@/components/ui/Chip";
import { RestaurantCardSkeleton } from "@/components/ui/Skeleton";
import { EmptyState, ErrorState } from "@/components/ui/EmptyState";
import { NoResultsArt } from "@/components/ui/Illustrations";
import { RestaurantCard } from "@/features/restaurants/RestaurantCard";
import { cn } from "@/lib/cn";

const prices: { key: PriceBand; label: string }[] = [
  { key: "low", label: "Under ₹300" },
  { key: "mid", label: "₹300 – ₹600" },
  { key: "high", label: "₹600+" },
];

const sorts: { key: SortKey; label: string }[] = [
  { key: "relevance", label: "Relevance" },
  { key: "rating", label: "Rating" },
  { key: "time", label: "Delivery time" },
  { key: "cost", label: "Cost: low to high" },
];

export const gridClass = "grid grid-cols-[repeat(auto-fill,minmax(min(100%,17.5rem),1fr))] gap-x-5 gap-y-8";

export function RestaurantGrid() {
  const f = useFilters();
  const city = useUser((s) => s.city);
  const setCityOpen = useUi((s) => s.setCityOpen);
  const { cat, veg, rating4, fast, offers, price, sort } = f;
  const { data, loading, error, reload } = useAsync(
    () => listRestaurants({ cat, veg, rating4, fast, offers, price, sort }),
    [cat, veg, rating4, fast, offers, price, sort]
  );

  const dirty = !!(cat || veg || rating4 || fast || offers || price || sort !== "relevance");
  const catLabel = categories.find((c) => c.key === cat)?.label;

  return (
    <section id="restaurants" aria-labelledby="grid-title" className="mx-auto mt-section max-w-page scroll-mt-20">
      <div className="flex flex-wrap items-end justify-between gap-4 px-gutter">
        <h2 id="grid-title" className="text-h2" aria-live="polite">
          {data ? `${data.length} ${data.length === 1 ? "thikana" : "thikaane"}` : "Dhundh rahe hain"}
          <span className="text-muted">
            {" "}
            ·{" "}
            <button
              type="button"
              onClick={() => setCityOpen(true)}
              className="underline decoration-haldi decoration-[3px] underline-offset-4 transition hover:text-ink"
            >
              {city}
            </button>
          </span>
        </h2>
        <label className="flex min-h-11 items-center gap-2 text-small font-semibold">
          Sort
          <select
            value={sort}
            onChange={(e) => f.setSort(e.target.value as SortKey)}
            className="min-h-11 rounded-md border border-line-strong bg-surface px-3 font-semibold outline-none focus:border-ink focus:ring-2 focus:ring-haldi"
          >
            {sorts.map((s) => (
              <option key={s.key} value={s.key}>
                {s.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="sticky top-[calc(64px+env(safe-area-inset-top))] z-30 mt-4 border-b border-line/70 bg-cream/95 py-3 backdrop-blur-sm">
        <div className="no-scrollbar flex gap-2 overflow-x-auto px-gutter py-1" role="group" aria-label="Filters">
          {catLabel && (
            <Chip selected onClick={() => f.setCat(null)} icon={<X className="size-4" aria-hidden />} aria-label={`Remove ${catLabel} filter`}>
              {catLabel}
            </Chip>
          )}
          <Chip selected={veg} onClick={() => f.toggle("veg")} icon={<Leaf className="size-4 text-pudina-deep" aria-hidden />}>
            Pure veg
          </Chip>
          <Chip selected={rating4} onClick={() => f.toggle("rating4")} icon={<Star className="size-4" aria-hidden />}>
            Rating 4.0+
          </Chip>
          <Chip selected={fast} onClick={() => f.toggle("fast")} icon={<Zap className="size-4" aria-hidden />}>
            Fast delivery
          </Chip>
          <Chip selected={offers} onClick={() => f.toggle("offers")} icon={<BadgePercent className="size-4" aria-hidden />}>
            Offers
          </Chip>
          <span className="mx-1 w-px shrink-0 self-stretch bg-line-strong" aria-hidden />
          {prices.map((p) => (
            <Chip key={p.key} selected={price === p.key} onClick={() => f.setPrice(price === p.key ? null : p.key)}>
              {p.label}
            </Chip>
          ))}
          {dirty && (
            <button type="button" onClick={f.reset} className="min-h-11 shrink-0 px-3 text-small font-bold underline underline-offset-4">
              Sab hatao
            </button>
          )}
        </div>
      </div>

      <div className="mt-4 px-gutter">
        {error ? (
          <ErrorState onRetry={reload} />
        ) : loading && !data ? (
          <div className={gridClass} aria-busy>
            {Array.from({ length: 8 }, (_, i) => (
              <RestaurantCardSkeleton key={i} />
            ))}
          </div>
        ) : data && data.length === 0 ? (
          <EmptyState
            art={<NoResultsArt />}
            title="Itne filters? Thoda rehem karo"
            text="Is combination mein koi restaurant nahi mila. Ek-do filter hata ke dekho."
            action={{ label: "Filters hatao", onClick: f.reset }}
          />
        ) : (
          <div className={cn(gridClass, "transition-opacity", loading && "opacity-50")}>
            {data?.map((r, i) => (
              <RestaurantCard key={r.id} restaurant={r} priority={i < 4} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
