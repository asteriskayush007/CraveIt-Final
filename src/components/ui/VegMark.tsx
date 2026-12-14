import { cn } from "@/lib/cn";

export function VegMark({ veg, className }: { veg: boolean; className?: string }) {
  return (
    <span
      role="img"
      aria-label={veg ? "Vegetarian" : "Non-vegetarian"}
      className={cn(
        "inline-grid size-4 shrink-0 place-items-center rounded-[4px] border-[1.5px]",
        veg ? "border-pudina" : "border-chili",
        className
      )}
    >
      <span className={cn("size-2 rounded-full", veg ? "bg-pudina" : "bg-chili")} />
    </span>
  );
}
