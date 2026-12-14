import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { getCategories } from "@/lib/api";
import { useAsync } from "@/hooks/useAsync";
import { useFilters } from "@/store/filters";
import { SmartImage } from "@/components/ui/SmartImage";
import { CategorySkeleton } from "@/components/ui/Skeleton";
import { ErrorState } from "@/components/ui/EmptyState";
import { cn } from "@/lib/cn";

export function CategoryRail() {
  const { data, loading, error, reload } = useAsync(getCategories, []);
  const cat = useFilters((s) => s.cat);
  const setCat = useFilters((s) => s.setCat);
  const rail = useRef<HTMLUListElement>(null);

  const scroll = (dir: 1 | -1) => rail.current?.scrollBy({ left: dir * rail.current.clientWidth * 0.8, behavior: "smooth" });

  const pick = (key: NonNullable<typeof cat>) => {
    setCat(cat === key ? null : key);
    document.getElementById("restaurants")?.scrollIntoView({ behavior: "smooth" });
  };

  if (error) return <ErrorState onRetry={reload} />;

  return (
    <section aria-labelledby="categories-title" className="relative mx-auto mt-section max-w-page">
      <div className="flex items-end justify-between gap-4 px-gutter pb-3">
        <div>
          <h2 id="categories-title" className="text-h2">
            Mood kya hai aaj?
          </h2>
          <p className="mt-1 text-small text-muted">Ek tap karo, wahi thikaane filter ho jayenge.</p>
        </div>
        <div className="hidden items-center gap-2 md:flex">
          <button type="button" onClick={() => scroll(-1)} aria-label="Scroll categories left" className="grid size-11 place-items-center rounded-full border border-line-strong bg-surface transition hover:border-ink">
            <ChevronLeft className="size-5" aria-hidden />
          </button>
          <button type="button" onClick={() => scroll(1)} aria-label="Scroll categories right" className="grid size-11 place-items-center rounded-full border border-line-strong bg-surface transition hover:border-ink">
            <ChevronRight className="size-5" aria-hidden />
          </button>
        </div>
      </div>
      <ul ref={rail} className="no-scrollbar snap-rail flex gap-4 overflow-x-auto scroll-px-4 px-gutter py-3 sm:gap-7">
        {loading && !data
          ? Array.from({ length: 10 }, (_, i) => <li key={i}><CategorySkeleton /></li>)
          : data?.map((c) => {
              const on = cat === c.key;
              return (
                <li key={c.key} className="w-[88px] shrink-0 sm:w-28">
                  <button type="button" aria-pressed={on} onClick={() => pick(c.key)} className="group flex w-full flex-col items-center gap-3 rounded-card py-1">
                    <span
                      className={cn(
                        "block size-[76px] overflow-hidden rounded-full border-2 transition duration-200 sm:size-24 group-hover:-translate-y-0.5",
                        on ? "border-ink bg-haldi shadow-pop" : "border-line-strong group-hover:border-ink"
                      )}
                    >
                      <SmartImage photo={c.photo} alt="" width={192} height={192} sizes="96px" fill className="size-full" imgClassName="transition duration-300 group-hover:scale-105" />
                    </span>
                    <span className={cn("text-center text-small leading-tight", on ? "font-extrabold underline decoration-haldi decoration-[3px] underline-offset-4" : "font-semibold")}>
                      {c.label}
                    </span>
                  </button>
                </li>
              );
            })}
      </ul>
    </section>
  );
}
