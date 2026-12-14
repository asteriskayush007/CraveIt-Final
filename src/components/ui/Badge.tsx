import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type Tone = "haldi" | "gulabi" | "pudina" | "ink" | "chili" | "cream";

const tones: Record<Tone, string> = {
  haldi: "bg-haldi text-ink",
  gulabi: "bg-gulabi text-ink",
  pudina: "bg-pudina-deep text-surface",
  ink: "bg-ink text-cream",
  chili: "bg-chili-deep text-surface",
  cream: "bg-cream text-ink",
};

export function Badge({ tone = "cream", className, children }: { tone?: Tone; className?: string; children: ReactNode }) {
  return (
    <span className={cn("inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-tiny font-bold", tones[tone], className)}>
      {children}
    </span>
  );
}

/** Tilted, poster-style sticker. Used sparingly for offers and bestsellers. */
export function Sticker({
  tone = "gulabi",
  tilt = -3,
  className,
  children,
}: {
  tone?: Tone;
  tilt?: number;
  className?: string;
  children: ReactNode;
}) {
  return (
    <span
      style={{ transform: `rotate(${tilt}deg)` }}
      className={cn(
        "inline-flex items-center gap-1 rounded-sm border-[1.5px] border-ink px-2 py-1 font-display text-tiny font-extrabold uppercase leading-none tracking-wide shadow-pop",
        tones[tone],
        className
      )}
    >
      {children}
    </span>
  );
}
