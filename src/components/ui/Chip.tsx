import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  selected?: boolean;
  icon?: ReactNode;
}

export function Chip({ selected, icon, className, children, ...rest }: Props) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      className={cn(
        "inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full border px-4 text-small font-semibold transition duration-150 active:scale-[0.97] md:min-h-10",
        selected
          ? "border-ink bg-haldi text-ink shadow-pop"
          : "border-line-strong bg-surface text-ink hover:border-ink",
        className
      )}
      {...rest}
    >
      {icon}
      {children}
    </button>
  );
}
