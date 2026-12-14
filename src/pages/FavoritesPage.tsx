import { useUser } from "@/store/user";
import { resolveRestaurantSync } from "@/lib/api";
import { AccountTabs } from "@/features/account/AccountTabs";
import { RestaurantCard } from "@/features/restaurants/RestaurantCard";
import { gridClass } from "@/features/home/RestaurantGrid";
import { EmptyState } from "@/components/ui/EmptyState";
import { NoFavoritesArt } from "@/components/ui/Illustrations";

export default function FavoritesPage() {
  const favorites = useUser((s) => s.favorites);
  const list = favorites.map(resolveRestaurantSync).filter((r) => !!r);

  return (
    <div className="mx-auto max-w-page space-y-8 px-gutter pt-8 lg:pt-12">
      <AccountTabs />
      {list.length === 0 ? (
        <EmptyState art={<NoFavoritesArt />} title="Dil kisi pe aaya nahi?" text="Restaurant ke dil wale button se yahan jodo." action={{ label: "Restaurants dekho", to: "/" }} />
      ) : (
        <>
          <h1 className="sr-only">Favourite restaurants</h1>
          <div className={gridClass}>
            {list.map((r) => (
              <RestaurantCard key={r!.id} restaurant={r!} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
