import { cn } from "@/lib/cn";

export function Skeleton({ className }: { className?: string }) {
  return <div aria-hidden className={cn("shimmer rounded-md", className)} />;
}

export function RestaurantCardSkeleton() {
  return (
    <div className="rounded-card border border-line bg-surface p-3" aria-hidden>
      <Skeleton className="aspect-[4/3] w-full rounded-md" />
      <Skeleton className="mt-4 h-5 w-3/5" />
      <Skeleton className="mt-3 h-4 w-4/5" />
      <Skeleton className="mt-2 h-4 w-2/5" />
    </div>
  );
}

export function DishCardSkeleton() {
  return (
    <div className="flex gap-4 rounded-card border border-line bg-surface p-4" aria-hidden>
      <div className="flex-1 space-y-3">
        <Skeleton className="h-4 w-4" />
        <Skeleton className="h-5 w-3/4" />
        <Skeleton className="h-4 w-1/4" />
        <Skeleton className="h-4 w-full" />
      </div>
      <Skeleton className="size-28 shrink-0 rounded-md sm:size-32" />
    </div>
  );
}

export function CategorySkeleton() {
  return (
    <div className="flex w-24 shrink-0 flex-col items-center gap-3" aria-hidden>
      <Skeleton className="size-20 rounded-full sm:size-24" />
      <Skeleton className="h-3 w-14" />
    </div>
  );
}
