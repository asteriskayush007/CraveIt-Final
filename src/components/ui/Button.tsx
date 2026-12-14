import { forwardRef, type ButtonHTMLAttributes } from "react";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "dark" | "outline" | "ghost";
type Size = "md" | "lg" | "icon";

const base =
  "relative inline-flex select-none items-center justify-center gap-2 whitespace-nowrap font-display font-bold transition duration-150 active:scale-[0.97] disabled:pointer-events-none disabled:opacity-50";

const variants: Record<Variant, string> = {
  primary:
    "border-[1.5px] border-ink bg-haldi text-ink shadow-pop hover:-translate-y-0.5 hover:bg-haldi-deep active:translate-x-[2px] active:translate-y-[2px] active:shadow-none",
  dark: "border-[1.5px] border-ink bg-ink text-cream hover:-translate-y-0.5 hover:bg-ink-soft",
  outline: "border border-line-strong bg-surface text-ink hover:border-ink hover:bg-cream",
  ghost: "text-ink hover:bg-cream-deep",
};

const sizes: Record<Size, string> = {
  md: "min-h-11 rounded-md px-5 text-small",
  lg: "min-h-14 rounded-md px-7 text-body",
  icon: "size-11 rounded-full",
};

export const buttonStyles = ({ variant = "primary", size = "md", className }: { variant?: Variant; size?: Size; className?: string } = {}) =>
  cn(base, variants[variant], sizes[size], className);

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  loading?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, Props>(function Button(
  { variant, size, loading, className, children, disabled, type = "button", ...rest },
  ref
) {
  return (
    <button ref={ref} type={type} disabled={disabled || loading} className={buttonStyles({ variant, size, className })} {...rest}>
      {loading && <Loader2 className="size-4 animate-spin" aria-hidden />}
      {children}
    </button>
  );
});
