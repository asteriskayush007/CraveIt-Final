import { cn } from "@/lib/cn";

/** Hand-drawn underline. Draws itself once on mount. */
export function Squiggle({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 300 22" preserveAspectRatio="none" className={cn("pointer-events-none absolute left-0 w-full overflow-visible", className)} aria-hidden>
      <path
        className="squiggle-path fill-none stroke-gulabi"
        pathLength={400}
        strokeWidth="7"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M4 13C28 3 46 20 76 10s52-6 80 3 56 6 84-4 40-1 56 2"
      />
    </svg>
  );
}
