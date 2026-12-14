import { Link, useNavigate } from "react-router-dom";
import { Sheet } from "@/components/ui/Sheet";
import { Button } from "@/components/ui/Button";
import { Stepper } from "@/components/ui/Stepper";
import { VegMark } from "@/components/ui/VegMark";
import { EmptyState } from "@/components/ui/EmptyState";
import { EmptyCartArt } from "@/components/ui/Illustrations";
import { useCart } from "@/store/cart";
import { useUi } from "@/store/ui";
import { rupee } from "@/lib/format";
import { FREE_DELIVERY_ABOVE } from "@/lib/pricing";
import { BillBreakdown } from "./BillBreakdown";
import { CouponBox } from "./CouponBox";
import { useBill } from "./useBill";

export function CartDrawer() {
  const open = useUi((s) => s.cartOpen);
  const setOpen = useUi((s) => s.setCartOpen);
  const { items, instructions, inc, dec, setInstructions } = useCart();
  const { restaurant, bill } = useBill();
  const navigate = useNavigate();
  const close = () => setOpen(false);
  const toFree = FREE_DELIVERY_ABOVE - bill.itemTotal;

  return (
    <Sheet
      open={open}
      onClose={close}
      title="Aapka cart"
      footer={
        items.length > 0 && (
          <Button
            size="lg"
            className="w-full justify-between"
            onClick={() => {
              close();
              navigate("/checkout");
            }}
          >
            <span>Checkout</span>
            <span className="font-display tabular-nums">{rupee(bill.total)}</span>
          </Button>
        )
      }
    >
      {items.length === 0 ? (
        <EmptyState
          art={<EmptyCartArt />}
          title="Cart khaali, pet bhi khaali"
          text="Kuch garma-garam chun lo. Hum yahin hain."
          action={{ label: "Menu dekho", onClick: () => { close(); navigate("/"); } }}
        />
      ) : (
        <div className="space-y-6">
          {restaurant && (
            <Link to={`/restaurant/${restaurant.id}`} onClick={close} className="block font-display text-h3 underline decoration-haldi decoration-4 underline-offset-4">
              {restaurant.name}
            </Link>
          )}
          <ul className="divide-y divide-line">
            {items.map((line) => (
              <li key={line.key} className="flex items-start gap-3 py-4 first:pt-0">
                <VegMark veg={line.veg} className="mt-1" />
                <div className="min-w-0 flex-1">
                  <p className="font-semibold leading-snug">{line.name}</p>
                  {line.optionsLabel && <p className="mt-0.5 text-small text-muted">{line.optionsLabel}</p>}
                  <p className="mt-1 font-display text-small font-bold tabular-nums">{rupee(line.unitPrice * line.qty)}</p>
                </div>
                <Stepper qty={line.qty} dishName={line.name} onInc={() => inc(line.key)} onDec={() => dec(line.key)} />
              </li>
            ))}
          </ul>

          {toFree > 0 && bill.delivery > 0 && (
            <p className="rounded-md bg-haldi-soft px-4 py-3 text-small font-medium">
              ₹{toFree} ka aur order karo, delivery free.
            </p>
          )}

          <div>
            <label htmlFor="cart-note" className="mb-1.5 block text-small font-semibold">
              Cooking instructions
            </label>
            <textarea
              id="cart-note"
              value={instructions}
              onChange={(e) => setInstructions(e.target.value)}
              rows={2}
              maxLength={140}
              placeholder="Kam teekha, extra pyaaz, bina lahsun..."
              className="w-full resize-none rounded-md border border-line-strong bg-surface px-3 py-2.5 text-small outline-none placeholder:text-muted/70 focus:border-ink focus:ring-2 focus:ring-haldi"
            />
          </div>

          <CouponBox />
          <BillBreakdown bill={bill} className="rounded-card bg-cream p-4" />
        </div>
      )}
    </Sheet>
  );
}
