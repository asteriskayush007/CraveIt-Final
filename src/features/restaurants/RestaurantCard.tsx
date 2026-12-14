import { memo } from "react";
import { Link } from "react-router-dom";
import { Clock, Leaf, Truck } from "lucide-react";
import type { Restaurant } from "@/types";
import { getCachedCouponByCode } from "@/lib/api";
import { SmartImage } from "@/components/ui/SmartImage";
import { Rating } from "@/components/ui/Rating";
import { Badge, Sticker } from "@/components/ui/Badge";
import { areaFor, cuisineLine, rupee } from "@/lib/format";
import { useUser } from "@/store/user";
import { FavoriteButton } from "./FavoriteButton";

export const RestaurantCard = memo(function RestaurantCard({ restaurant: r, priority }: { restaurant: Restaurant; priority?: boolean }) {
  const city = useUser((s) => s.city);
  const offer = r.offers[0] ? getCachedCouponByCode(r.offers[0]) : undefined;

  return (
    <article className="group relative rounded-card border border-line bg-surface p-2.5 shadow-soft transition duration-200 hover:-translate-y-0.5 hover:border-ink hover:shadow-pop">
      <div className="relative">
        <SmartImage
          photo={r.cover}
          alt={`${r.name} signature dish`}
          width={480}
          height={360}
          sizes="(min-width:1280px) 22vw, (min-width:768px) 30vw, 92vw"
          priority={priority}
          className="rounded-md"
          imgClassName="transition duration-500 group-hover:scale-[1.04]"
        />
        {r.pureVeg && (
          <Badge tone="pudina" className="absolute left-2 top-2 shadow-soft">
            <Leaf className="size-3" aria-hidden /> Pure veg
          </Badge>
        )}
        {offer && (
          <Sticker tone="gulabi" tilt={-3} className="absolute -bottom-2 left-2.5">
            {offer.shortLabel}
          </Sticker>
        )}
        <FavoriteButton restaurantId={r.id} name={r.name} className="absolute right-2 top-2" />
      </div>
      <div className="space-y-1.5 px-2 pb-2 pt-4">
        <div className="flex items-start justify-between gap-3">
          <h3 className="min-w-0 text-h3">
            <Link to={`/restaurant/${r.id}`} className="block truncate after:absolute after:inset-0 after:content-['']">
              {r.name}
            </Link>
          </h3>
          <Rating value={r.rating} className="mt-1 shrink-0" />
        </div>
        <p className="truncate text-small text-muted">{cuisineLine(r)}</p>
        <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-small font-semibold">
          <span className="inline-flex items-center gap-1">
            <Clock className="size-3.5" aria-hidden /> {r.eta} min
          </span>
          <span>{rupee(r.costForTwo)} for two</span>
          {r.deliveryFee === 0 ? (
            <span className="inline-flex items-center gap-1 text-pudina-deep">
              <Truck className="size-3.5" aria-hidden /> Free
            </span>
          ) : (
            <span className="font-normal text-muted">{areaFor(r.id, city)}</span>
          )}
        </p>
      </div>
    </article>
  );
});
