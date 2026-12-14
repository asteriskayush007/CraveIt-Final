import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Clock, Search, Tag, Truck, X } from "lucide-react";
import { getCachedCouponByCode, getRestaurant } from "@/lib/api";
import { useAsync } from "@/hooks/useAsync";
import { useScrollSpy } from "@/hooks/useScrollSpy";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { SmartImage } from "@/components/ui/SmartImage";
import { Rating } from "@/components/ui/Rating";
import { Badge } from "@/components/ui/Badge";
import { DishCardSkeleton, Skeleton } from "@/components/ui/Skeleton";
import { EmptyState } from "@/components/ui/EmptyState";
import { NoResultsArt, NotFoundArt } from "@/components/ui/Illustrations";
import { FavoriteButton } from "@/features/restaurants/FavoriteButton";
import { DishCard } from "@/features/menu/DishCard";
import { areaFor, cuisineLine, rupee } from "@/lib/format";
import { useUser } from "@/store/user";
import { useUi } from "@/store/ui";
import { cn } from "@/lib/cn";

export default function RestaurantPage() {
  const { id = "" } = useParams();
  const city = useUser((s) => s.city);
  const toast = useUi((s) => s.toast);
  const { data, error, loading } = useAsync(() => getRestaurant(id), [id]);
  const [query, setQuery] = useState("");
  const [vegOnly, setVegOnly] = useState(false);
  const desktop = useMediaQuery("(min-width: 1024px)");

  useEffect(() => {
    document.title = data ? `${data.restaurant.name} | Bawaal Foods` : "Bawaal Foods";
  }, [data]);

  const sections = useMemo(() => {
    const q = query.trim().toLowerCase();
    return (data?.menu ?? [])
      .map((s) => ({
        ...s,
        dishes: s.dishes.filter((d) => (!vegOnly || d.veg) && (!q || d.name.toLowerCase().includes(q) || d.desc.toLowerCase().includes(q))),
      }))
      .filter((s) => s.dishes.length > 0);
  }, [data, query, vegOnly]);

  const active = useScrollSpy(sections.map((s) => `section-${s.id}`), desktop ? 100 : 150);
  const tabs = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = tabs.current;
    const el = container?.querySelector<HTMLElement>(`[data-id="${active}"]`);
    if (container && el) container.scrollTo({ left: el.offsetLeft - container.clientWidth / 2 + el.clientWidth / 2, behavior: "smooth" });
  }, [active]);

  const jump = (sectionId: string) => document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth", block: "start" });

  if (error) {
    return (
      <EmptyState
        art={<NotFoundArt />}
        title="Ye thikana toh gayab hai"
        text="Link purana ho sakta hai. Home pe aur bhi mast jagah hain."
        action={{ label: "Home chalo", to: "/" }}
        className="py-24"
      />
    );
  }

  if (loading || !data) return <RestaurantSkeleton />;
  const { restaurant: r } = data;
  const offers = r.offers.map(getCachedCouponByCode).filter((c) => !!c);

  return (
    <>
      <div className="relative h-[34dvh] min-h-[220px] max-h-[420px] w-full bg-ink">
        <SmartImage photo={r.cover} alt={`${r.name}, signature dish`} width={1280} height={512} sizes="100vw" fill priority className="size-full" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-ink/20" aria-hidden />
        <div className="absolute inset-x-0 top-0 mx-auto flex max-w-page items-center justify-between px-gutter pt-4">
          <Link to="/" aria-label="Back to home" className="grid size-11 place-items-center rounded-full bg-surface shadow-soft">
            <ArrowLeft className="size-5" aria-hidden />
          </Link>
          <FavoriteButton restaurantId={r.id} name={r.name} />
        </div>
      </div>

      <section className="relative z-10 mx-auto -mt-16 max-w-page px-gutter sm:-mt-20">
        <div className="grid gap-6 rounded-xl border border-line bg-surface p-5 shadow-soft sm:p-8 lg:grid-cols-[1fr_auto] lg:gap-12">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              {r.pureVeg && <Badge tone="pudina">Pure veg</Badge>}
              <p className="text-small font-semibold text-muted">
                {cuisineLine(r)} · {areaFor(r.id, city)}
              </p>
            </div>
            <h1 className="mt-2 text-h1">{r.name}</h1>
            <dl className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3 text-small font-semibold">
              <div className="flex items-center gap-2">
                <dt className="sr-only">Rating</dt>
                <dd className="flex items-center gap-2">
                  <Rating value={r.rating} /> <span className="font-normal text-muted">{r.ratingCount} ratings</span>
                </dd>
              </div>
              <div className="flex items-center gap-1.5">
                <dt className="sr-only">Delivery time</dt>
                <dd className="flex items-center gap-1.5">
                  <Clock className="size-4" aria-hidden /> {r.eta} min
                </dd>
              </div>
              <div>
                <dt className="sr-only">Cost for two</dt>
                <dd>{rupee(r.costForTwo)} for two</dd>
              </div>
              <div className="flex items-center gap-1.5">
                <dt className="sr-only">Delivery fee</dt>
                <dd className="flex items-center gap-1.5">
                  <Truck className="size-4" aria-hidden /> {r.deliveryFee === 0 ? "Free delivery" : rupee(r.deliveryFee)}
                </dd>
              </div>
            </dl>
          </div>
          {offers.length > 0 && (
            <ul className="flex flex-col gap-2 lg:w-72">
              {offers.map((c) => (
                <li key={c!.code}>
                  <button
                    type="button"
                    onClick={async () => {
                      try {
                        await navigator.clipboard.writeText(c!.code);
                      } catch {
                        /* clipboard may be blocked; toast still confirms */
                      }
                      toast(`${c!.code} copy ho gaya. Cart mein lagao.`, "success");
                    }}
                    className="flex w-full items-center gap-3 rounded-md border-[1.5px] border-dashed border-ink/40 bg-haldi-soft px-3 py-2.5 text-left transition hover:border-ink hover:bg-haldi"
                  >
                    <Tag className="size-4 shrink-0" aria-hidden />
                    <span className="min-w-0 text-small">
                      <span className="block font-bold">{c!.shortLabel}</span>
                      <span className="block text-tiny text-ink-soft">
                        Tap to copy {c!.code} · {c!.desc.toLowerCase()}
                      </span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      <div className="mx-auto mt-8 grid max-w-page gap-x-12 px-gutter lg:grid-cols-[220px_minmax(0,1fr)]">
        <nav aria-label="Menu sections" className="hidden lg:block">
          <ul className="sticky top-24 space-y-1">
            {sections.map((s) => {
              const on = active === `section-${s.id}`;
              return (
                <li key={s.id}>
                  <button
                    type="button"
                    onClick={() => jump(`section-${s.id}`)}
                    aria-current={on}
                    className={cn(
                      "flex min-h-11 w-full items-center justify-between gap-2 rounded-md border-l-4 px-3 text-left font-display font-bold transition",
                      on ? "border-haldi bg-surface" : "border-transparent text-muted hover:text-ink"
                    )}
                  >
                    {s.name}
                    <span className="text-tiny font-semibold text-muted">{s.dishes.length}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="min-w-0">
          <div className="contents">
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex min-h-11 min-w-0 flex-1 basis-56 items-center gap-2 rounded-full border border-line-strong bg-surface px-4 focus-within:border-ink focus-within:ring-2 focus-within:ring-haldi">
                <Search className="size-4 shrink-0 text-muted" aria-hidden />
                <label htmlFor="menu-search" className="sr-only">
                  Search this menu
                </label>
                <input
                  id="menu-search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Is menu mein dhundo"
                  className="min-w-0 flex-1 bg-transparent text-small outline-none placeholder:text-muted"
                />
                {query && (
                  <button type="button" onClick={() => setQuery("")} aria-label="Clear search" className="grid size-8 place-items-center">
                    <X className="size-4" aria-hidden />
                  </button>
                )}
              </div>
              {!r.pureVeg && (
                <button
                  type="button"
                  role="switch"
                  aria-checked={vegOnly}
                  onClick={() => setVegOnly((v) => !v)}
                  className="flex min-h-11 items-center gap-3 rounded-full px-2 text-small font-semibold"
                >
                  <span className={cn("relative h-6 w-11 rounded-full border-[1.5px] border-ink transition", vegOnly ? "bg-pudina" : "bg-surface")}>
                    <span className={cn("absolute top-0.5 size-4 rounded-full bg-ink transition-all", vegOnly ? "left-[22px]" : "left-0.5")} />
                  </span>
                  Veg only
                </button>
              )}
            </div>
            <nav ref={tabs} aria-label="Menu sections" className="no-scrollbar sticky top-[calc(64px+env(safe-area-inset-top))] z-30 -mx-gutter mt-3 flex gap-2 overflow-x-auto bg-cream/95 px-gutter py-2 lg:hidden">
              {sections.map((s) => {
                const on = active === `section-${s.id}`;
                return (
                  <button
                    key={s.id}
                    type="button"
                    aria-current={on}
                    data-id={`section-${s.id}`}
                    onClick={() => jump(`section-${s.id}`)}
                    className={cn(
                      "min-h-11 shrink-0 rounded-full border px-4 text-small font-bold transition",
                      on ? "border-ink bg-ink text-cream" : "border-line-strong bg-surface"
                    )}
                  >
                    {s.name}
                  </button>
                );
              })}
            </nav>
          </div>

          {sections.length === 0 ? (
            <EmptyState
              art={<NoResultsArt />}
              title="Ye toh menu mein hai hi nahi"
              text="Kuch aur try karo, ya veg filter band karke dekho."
              action={{ label: "Search saaf karo", onClick: () => { setQuery(""); setVegOnly(false); } }}
            />
          ) : (
            <div className="mt-6 space-y-12">
              {sections.map((s) => (
                <section key={s.id} id={`section-${s.id}`} className="scroll-mt-[150px] lg:scroll-mt-24" aria-labelledby={`h-${s.id}`}>
                  <h2 id={`h-${s.id}`} className="mb-4 text-h2">
                    {s.name}
                  </h2>
                  <ul className="grid gap-4 2xl:grid-cols-2">
                    {s.dishes.map((d) => (
                      <li key={d.id}>
                        <DishCard dish={d} hideBestseller={s.id === "bestsellers"} />
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}

function RestaurantSkeleton() {
  return (
    <div aria-busy>
      <Skeleton className="h-[34dvh] min-h-[220px] w-full rounded-none" />
      <div className="relative z-10 mx-auto -mt-16 max-w-page px-gutter">
        <div className="rounded-xl border border-line bg-surface p-8">
          <Skeleton className="h-4 w-48" />
          <Skeleton className="mt-4 h-10 w-2/3 max-w-md" />
          <Skeleton className="mt-6 h-5 w-full max-w-sm" />
        </div>
      </div>
      <div className="mx-auto mt-10 grid max-w-page gap-4 px-gutter 2xl:grid-cols-2">
        {Array.from({ length: 4 }, (_, i) => (
          <DishCardSkeleton key={i} />
        ))}
      </div>
    </div>
  );
}
