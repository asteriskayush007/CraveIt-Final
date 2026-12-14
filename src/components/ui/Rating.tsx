import { Star } from "lucide-react";
import { cn } from "@/lib/cn";

export function Rating({ value, className }: { value: number; className?: string }) {
  return (
    <span
      className={cn("inline-flex items-center gap-1 rounded-sm bg-pudina-deep px-1.5 py-0.5 text-tiny font-bold text-surface", className)}
      role="img"
      aria-label={`Rated ${value.toFixed(1)} out of 5`}
    >
      {value.toFixed(1)}
      <Star className="size-3 fill-current" aria-hidden />
    </span>
  );
}
