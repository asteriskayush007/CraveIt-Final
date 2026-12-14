import { Check } from "lucide-react";
import { Sheet } from "@/components/ui/Sheet";
import { cities } from "@/data/cities";
import { useUser } from "@/store/user";
import { useUi } from "@/store/ui";
import { cn } from "@/lib/cn";

export function CitySheet() {
  const open = useUi((s) => s.cityOpen);
  const setOpen = useUi((s) => s.setCityOpen);
  const toast = useUi((s) => s.toast);
  const city = useUser((s) => s.city);
  const setCity = useUser((s) => s.setCity);

  return (
    <Sheet open={open} onClose={() => setOpen(false)} title="Kahan se khaoge?" variant="modal">
      <ul className="grid grid-cols-2 gap-2">
        {cities.map((c) => (
          <li key={c.name}>
            <button
              type="button"
              aria-pressed={c.name === city}
              onClick={() => {
                setCity(c.name);
                setOpen(false);
                toast(`${c.name} mein bawaal shuru`, "success");
              }}
              className={cn(
                "flex min-h-14 w-full items-center justify-between gap-2 rounded-md border px-4 text-left font-display font-bold transition",
                c.name === city ? "border-ink bg-haldi" : "border-line-strong hover:border-ink"
              )}
            >
              {c.name}
              {c.name === city && <Check className="size-4" aria-hidden />}
            </button>
          </li>
        ))}
      </ul>
    </Sheet>
  );
}
