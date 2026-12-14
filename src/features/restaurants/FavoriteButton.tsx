import { Heart } from "lucide-react";
import { useUser } from "@/store/user";
import { useUi } from "@/store/ui";
import { cn } from "@/lib/cn";

export function FavoriteButton({ restaurantId, name, className }: { restaurantId: string; name: string; className?: string }) {
  const active = useUser((s) => s.favorites.includes(restaurantId));
  const toggle = useUser((s) => s.toggleFavorite);
  const toast = useUi((s) => s.toast);

  return (
    <button
      type="button"
      aria-pressed={active}
      aria-label={active ? `Remove ${name} from favourites` : `Save ${name} to favourites`}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggle(restaurantId);
        toast(active ? "Favourites se hata diya" : `${name} favourites mein`, "success");
      }}
      className={cn("relative z-10 grid size-11 place-items-center rounded-full border border-line bg-surface text-ink shadow-soft transition hover:scale-105 hover:border-ink active:scale-90", className)}
    >
      <Heart className={cn("size-5 transition", active && "fill-gulabi stroke-ink")} aria-hidden />
    </button>
  );
}
