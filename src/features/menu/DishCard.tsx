import { memo } from "react";
import { Link } from "react-router-dom";
import { Flame } from "lucide-react";
import type { MenuDish } from "@/types";
import { AddButton } from "@/components/ui/Stepper";
import { SmartImage } from "@/components/ui/SmartImage";
import { Sticker } from "@/components/ui/Badge";
import { VegMark } from "@/components/ui/VegMark";
import { addToCart } from "@/features/cart/actions";
import { dishQty, useCart } from "@/store/cart";
import { useUi } from "@/store/ui";
import { lineFromDish } from "@/lib/pricing";
import { rupee } from "@/lib/format";

interface Props {
  dish: MenuDish;
  /** Shown on search results where the restaurant is not implied by the page */
  restaurantName?: string;
  hideBestseller?: boolean;
}

export const DishCard = memo(function DishCard({ dish, restaurantName, hideBestseller }: Props) {
  const qty = useCart(dishQty(dish.id));
  const customize = useUi((s) => s.customize);
  const toast = useUi((s) => s.toast);
  const customizable = !!dish.groups?.length;
  const soldOut = !!dish.soldOut;
  const lowStock = !soldOut && dish.manualStatus === "low_stock";

  const add = () => {
    if (soldOut) return;
    if (customizable) return customize(dish);
    if (addToCart(lineFromDish(dish))) toast(`${dish.name} cart mein`, "success");
  };

  const inc = () => {
    if (soldOut) return;
    if (customizable) return customize(dish);
    useCart.getState().inc(lineFromDish(dish).key);
  };

  const dec = () => {
    const lines = useCart.getState().items.filter((l) => l.dishId === dish.id);
    const last = lines[lines.length - 1];
    if (last) useCart.getState().dec(last.key);
  };

  const button = (
    <AddButton qty={qty} onAdd={add} onInc={inc} onDec={dec} dishName={dish.name} customizable={customizable} disabled={soldOut} />
  );

  return (
    <article
      className={
        lowStock
          ? "flex gap-4 rounded-card border-2 border-amber-500/80 bg-amber-50/40 p-4 transition duration-200 hover:-translate-y-0.5 hover:border-ink hover:shadow-pop sm:p-5"
          : "flex gap-4 rounded-card border border-line bg-surface p-4 transition duration-200 hover:-translate-y-0.5 hover:border-ink hover:shadow-pop sm:p-5"
      }
    >
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <VegMark veg={dish.veg} />
          {soldOut && (
            <Sticker tone="ink" tilt={0} className="px-1.5 py-0.5 text-[0.65rem]">
              Sold out
            </Sticker>
          )}
          {lowStock && (
            <Sticker tone="haldi" tilt={0} className="border-amber-600 bg-amber-200 px-1.5 py-0.5 text-[0.65rem] text-ink">
              Low stock · Few left
            </Sticker>
          )}
          {dish.bestseller && !hideBestseller && !soldOut && (
            <Sticker tone="haldi" tilt={-2} className="px-1.5 py-0.5 text-[0.65rem]">
              Bestseller
            </Sticker>
          )}
          {dish.spicy && (
            <span className="inline-flex items-center gap-0.5 text-chili" role="img" aria-label={`Spice level ${dish.spicy} of 3`}>
              {Array.from({ length: dish.spicy }, (_, i) => (
                <Flame key={i} className="size-3.5 fill-current" aria-hidden />
              ))}
            </span>
          )}
        </div>
        <h3 className="mt-2 text-h3">{dish.name}</h3>
        {restaurantName && (
          <Link to={`/restaurant/${dish.restaurantId}`} className="text-small font-semibold text-muted underline underline-offset-2 hover:text-ink">
            {restaurantName}
          </Link>
        )}
        <div className="mt-1 flex flex-wrap items-center gap-2">
          <p className="font-display font-bold tabular-nums">{rupee(dish.price)}</p>
          {customizable && <span className="rounded-full bg-cream-deep px-2 py-0.5 text-[0.7rem] font-semibold text-muted">Customisable</span>}
        </div>
        <p className="mt-2 line-clamp-2 text-small text-muted">{dish.desc}</p>
        {!dish.photo && <div className="mt-3">{button}</div>}
      </div>
      {dish.photo && (
        <div className="relative w-28 shrink-0 self-start pb-5 sm:w-36">
          <SmartImage
            photo={dish.photo}
            alt={dish.name}
            width={288}
            height={288}
            sizes="(min-width:640px) 144px, 112px"
            className="rounded-md"
          />
          <div className="absolute inset-x-0 bottom-0 flex justify-center">{button}</div>
        </div>
      )}
    </article>
  );
});
