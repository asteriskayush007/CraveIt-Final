import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Search, X } from "lucide-react";
import { resolveRestaurantSync, search } from "@/lib/api";
import { useAsync } from "@/hooks/useAsync";
import { categories } from "@/data/categories";
import { RestaurantCard } from "@/features/restaurants/RestaurantCard";
import { DishCard } from "@/features/menu/DishCard";
import { gridClass } from "@/features/home/RestaurantGrid";
import { DishCardSkeleton, RestaurantCardSkeleton } from "@/components/ui/Skeleton";
import { EmptyState, ErrorState } from "@/components/ui/EmptyState";
import { NoResultsArt } from "@/components/ui/Illustrations";

export default function SearchPage() {
  const [params, setParams] = useSearchParams();
  const q = params.get("q") ?? "";
  const [text, setText] = useState(q);
  const { data, loading, error, reload } = useAsync(() => search(q), [q]);

  useEffect(() => {
    setText(q);
  }, [q]);

  useEffect(() => {
    if (text.trim() === q) return;
    const id = setTimeout(() => setParams(text.trim() ? { q: text.trim() } : {}, { replace: true }), 300);
    return () => clearTimeout(id);
  }, [text, q, setParams]);

  const empty = !!data && data.restaurants.length === 0 && data.dishes.length === 0;

  return (
    <div className="mx-auto max-w-page space-y-10 px-gutter pt-8 lg:pt-12">
      <div role="search" className="mx-auto flex min-h-14 max-w-2xl items-center gap-3 rounded-card border-2 border-ink bg-surface px-4 shadow-pop focus-within:ring-2 focus-within:ring-haldi">
        <Search className="size-5 shrink-0" aria-hidden />
        <label htmlFor="search-page-input" className="sr-only">
          Search dishes and restaurants
        </label>
        <input
          id="search-page-input"
          value={text}
          onChange={(e) => setText(e.target.value)}
          autoFocus={!q}
          placeholder="Biryani, momos, chai, ya kuch aur"
          className="min-h-12 min-w-0 flex-1 bg-transparent text-body outline-none placeholder:text-muted"
        />
        {text && (
          <button type="button" onClick={() => setText("")} aria-label="Clear search" className="grid size-11 place-items-center rounded-full hover:bg-cream-deep">
            <X className="size-5" aria-hidden />
          </button>
        )}
      </div>

      {!q ? (
        <ul className="mx-auto flex max-w-2xl flex-wrap gap-2">
          {categories.map((c) => (
            <li key={c.key}>
              <Link to={`/search?q=${encodeURIComponent(c.label.split(" ")[0])}`} className="inline-flex min-h-11 items-center rounded-full border border-line-strong bg-surface px-4 text-small font-semibold hover:border-ink">
                {c.label}
              </Link>
            </li>
          ))}
        </ul>
      ) : error ? (
        <ErrorState onRetry={reload} />
      ) : loading || !data ? (
        <div className="space-y-6" aria-busy>
          <div className={gridClass}>
            {Array.from({ length: 4 }, (_, i) => (
              <RestaurantCardSkeleton key={i} />
            ))}
          </div>
          <div className="grid gap-4 xl:grid-cols-2">
            <DishCardSkeleton />
            <DishCardSkeleton />
          </div>
        </div>
      ) : empty ? (
        <EmptyState art={<NoResultsArt />} title={`“${q}”? Ye toh suna hi nahi`} text="Spelling check karo, ya kuch aur chakho. Biryani hamesha kaam karti hai." action={{ label: "Biryani dhundo", to: "/search?q=biryani" }} />
      ) : (
        <>
          {data.restaurants.length > 0 && (
            <section aria-labelledby="sr-rest" className="space-y-5">
              <h2 id="sr-rest" className="text-h2">
                Restaurants
              </h2>
              <div className={gridClass}>
                {data.restaurants.map((r) => (
                  <RestaurantCard key={r.id} restaurant={r} />
                ))}
              </div>
            </section>
          )}
          {data.dishes.length > 0 && (
            <section aria-labelledby="sr-dish" className="space-y-5">
              <h2 id="sr-dish" className="text-h2">
                Dishes
              </h2>
              <ul className="grid gap-4 xl:grid-cols-2">
                {data.dishes.map((d) => (
                  <li key={d.id}>
                    <DishCard dish={d} restaurantName={resolveRestaurantSync(d.restaurantId)?.name} />
                  </li>
                ))}
              </ul>
            </section>
          )}
        </>
      )}
    </div>
  );
}
