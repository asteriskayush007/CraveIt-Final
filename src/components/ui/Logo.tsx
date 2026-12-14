import { cn } from "@/lib/cn";

/** A haldi starburst with a steaming bowl, plus the lowercase wordmark. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={cn("size-10 shrink-0", className)} aria-hidden>
      <path
        className="fill-haldi stroke-ink"
        strokeWidth="2"
        strokeLinejoin="round"
        d="M24 2l4.2 5.6 6.8-1.6 1.6 6.8L42.4 17l-3 6.2L42.4 29l-5.8 4.2-1.6 6.8-6.8-1.6L24 44l-4.2-5.6-6.8 1.6-1.6-6.8L5.6 29l3-5.8L5.6 17l5.8-4.2 1.6-6.8 6.8 1.6z"
      />
      <path className="fill-ink" d="M13 25h22c0 6.2-4.9 10.5-11 10.5S13 31.2 13 25z" />
      <path className="fill-none stroke-gulabi" strokeWidth="2.4" strokeLinecap="round" d="M19 21c-2-2 2-3 0-5.5M25 21c-2-2 2-3 0-5.5M31 21c-2-2 2-3 0-5.5" />
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <LogoMark />
      <span className="flex flex-col font-display leading-none">
        <span className="text-[1.65rem] font-extrabold tracking-[-0.06em]">bawaal</span>
        <span className="-mt-px text-[0.6rem] font-bold uppercase tracking-[0.34em] text-muted">foods</span>
      </span>
    </span>
  );
}
