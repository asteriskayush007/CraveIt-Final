import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AlertCircle, Banknote, CreditCard, MapPin, Plus } from "lucide-react";
import { createBackendOrder, getPaymentSettings, loadRazorpayScript, verifyRazorpayPayment } from "@/lib/api";
import { useCart } from "@/store/cart";
import { useUser } from "@/store/user";
import { useUi } from "@/store/ui";
import { useBill } from "@/features/cart/useBill";
import { BillBreakdown } from "@/features/cart/BillBreakdown";
import { CouponBox } from "@/features/cart/CouponBox";
import { AddressForm } from "@/features/checkout/AddressForm";
import { Button } from "@/components/ui/Button";
import { VegMark } from "@/components/ui/VegMark";
import { EmptyState } from "@/components/ui/EmptyState";
import { EmptyCartArt } from "@/components/ui/Illustrations";
import { rupee } from "@/lib/format";
import { cn } from "@/lib/cn";
import type { Order } from "@/types";

type PayMethod = "razorpay" | "cod";

interface RazorpayHandlerResponse {
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
}

interface RazorpayOptions {
  key: string;
  amount: number;
  currency: string;
  name: string;
  description: string;
  order_id: string;
  prefill?: { name?: string; contact?: string };
  theme?: { color?: string };
  handler: (response: RazorpayHandlerResponse) => void;
  modal?: { ondismiss?: () => void };
}

function slotsFromNow() {
  const fmt = (d: Date) => d.toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit", hour12: true });
  const start = new Date(Date.now() + 45 * 60000);
  start.setMinutes(start.getMinutes() < 30 ? 30 : 60, 0, 0);
  return Array.from({ length: 4 }, (_, i) => {
    const a = new Date(start.getTime() + i * 30 * 60000);
    const b = new Date(a.getTime() + 30 * 60000);
    return `${fmt(a)} – ${fmt(b)}`;
  });
}

function Step({ n, title, children }: { n: number; title: string; children: ReactNode }) {
  return (
    <section aria-labelledby={`step-${n}`} className="grid grid-cols-[auto_1fr] gap-x-4 sm:gap-x-6">
      <span className="font-display text-h1 font-extrabold leading-none text-haldi outline-text" aria-hidden>
        {n}
      </span>
      <div className="min-w-0">
        <h2 id={`step-${n}`} className="text-h2">
          {title}
        </h2>
        <div className="mt-5">{children}</div>
      </div>
    </section>
  );
}

const radioCard = (on: boolean) =>
  cn(
    "flex w-full cursor-pointer items-start gap-3 rounded-card border p-4 text-left transition has-[:focus-visible]:outline has-[:focus-visible]:outline-[3px] has-[:focus-visible]:outline-offset-2",
    on ? "border-ink bg-haldi-soft" : "border-line bg-surface hover:border-line-strong"
  );

function Dot({ on }: { on: boolean }) {
  return (
    <span aria-hidden className={cn("mt-0.5 grid size-5 shrink-0 place-items-center rounded-full border-[1.5px] border-ink", on && "bg-ink")}>
      {on && <span className="size-2 rounded-full bg-haldi" />}
    </span>
  );
}

export default function CheckoutPage() {
  const navigate = useNavigate();
  const { items, instructions, coupon, clear } = useCart();
  const { restaurant, bill, quoting } = useBill();
  const user = useUser();
  const { toast, setAuthOpen } = useUi();

  const paymentConfig = getPaymentSettings();
  const onlineAvailable = paymentConfig.upiEnabled || paymentConfig.cardEnabled || Boolean(paymentConfig.publicKeyId);

  const [adding, setAdding] = useState(false);
  const [slot, setSlot] = useState("now");
  const [method, setMethod] = useState<PayMethod>(onlineAvailable ? "razorpay" : "cod");
  const [addressError, setAddressError] = useState("");
  const [paymentError, setPaymentError] = useState("");
  const [placing, setPlacing] = useState(false);
  const idempotencyKeyRef = useRef<string>(`craveit_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`);
  const slots = useMemo(slotsFromNow, []);

  useEffect(() => {
    if (user.loggedIn && user.accessToken && user.addresses.length === 0) {
      user.hydrateAccount().catch(() => {});
    }
  }, [user.loggedIn, user.accessToken, user.addresses.length]);

  useEffect(() => {
    idempotencyKeyRef.current = `craveit_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
    setPaymentError("");
  }, [items, coupon, user.selectedAddressId, method]);

  if (items.length === 0 || !restaurant) {
    return (
      <EmptyState
        art={<EmptyCartArt />}
        title="Checkout kis cheez ka?"
        text="Cart khaali hai. Pehle thoda khana chuno."
        action={{ label: "Restaurants dekho", to: "/" }}
        className="py-24"
      />
    );
  }

  const methods: { key: PayMethod; label: string; note: string; icon: typeof CreditCard; enabled: boolean }[] = [
    {
      key: "razorpay",
      label: "Online Payment (UPI, Cards, Wallets)",
      note: "Verified Razorpay Checkout — turant confirmation",
      icon: CreditCard,
      enabled: onlineAvailable,
    },
    {
      key: "cod",
      label: "Cash on delivery",
      note: "Rider ko dena, bas chhutta rakhna",
      icon: Banknote,
      enabled: paymentConfig.codEnabled,
    },
  ];

  const finalizeOrderState = async (
    orderNum: string,
    orderUuid: string,
    status: string,
    totalPaise: number,
    subtotalPaise: number,
    taxPaise: number,
    deliveryPaise: number,
    discountPaise: number,
    address: NonNullable<typeof user.addresses[number]>,
    payLabel: string
  ) => {
    const newOrder: Order = {
      id: orderNum,
      backendOrderUuid: orderUuid,
      backendStatus: status,
      restaurantId: restaurant.id,
      restaurantName: restaurant.name,
      restaurantPhoto: restaurant.cover,
      items,
      bill: {
        itemTotal: Math.round(subtotalPaise / 100),
        taxes: Math.round(taxPaise / 100),
        delivery: Math.round(deliveryPaise / 100),
        discount: Math.round(discountPaise / 100),
        total: Math.round(totalPaise / 100),
        couponCode: bill.couponCode,
      },
      placedAt: Date.now(),
      etaMin: restaurant.eta,
      address,
      payment: payLabel,
      slot: slot === "now" ? "Abhi" : slot,
      instructions,
    };
    user.addOrder(newOrder);
    clear();
    toast("Order pakka! Kitchen mein hulchul shuru.", "success");
    navigate(`/order/${orderNum}`, { replace: true });
  };

  const submit = async () => {
    if (!user.loggedIn || !user.accessToken) return setAuthOpen(true);
    if (!user.selectedAddressId) {
      setAddressError("Delivery address chuno ya naya jodo.");
      toast("Pehle delivery address select karo.", "error");
      return;
    }
    const address = user.addresses.find((a) => a.id === user.selectedAddressId);
    if (!address) {
      setAddressError("Valid address chuno.");
      return;
    }

    setAddressError("");
    setPaymentError("");
    setPlacing(true);

    try {
      const created = await createBackendOrder(user.accessToken, {
        idempotencyKey: idempotencyKeyRef.current,
        paymentMethod: method,
        customerName: address.name || user.name || "Customer",
        customerPhone: address.phone || user.phone,
        deliveryAddress: address,
        deliverySlot: slot === "now" ? "Abhi" : slot,
        specialInstructions: instructions,
        couponCode: coupon,
        items,
      });

      if (method === "cod") {
        await finalizeOrderState(
          created.order.order_number,
          created.order.id,
          created.order.status || "confirmed",
          created.order.total_paise,
          created.order.subtotal_paise,
          created.order.tax_paise,
          created.order.delivery_charge_paise,
          created.order.discount_paise,
          address,
          "Cash on delivery"
        );
        return;
      }

      if (!created.razorpay?.orderId || !(created.razorpay?.keyId || paymentConfig.publicKeyId)) {
        throw new Error("Razorpay payment configuration backend par missing hai.");
      }

      const loaded = await loadRazorpayScript();
      const RazorpayCtor = (window as unknown as { Razorpay?: new (opts: RazorpayOptions) => { open: () => void; on: (ev: string, cb: (res: unknown) => void) => void } }).Razorpay;
      if (!loaded || !RazorpayCtor) {
        throw new Error("Razorpay script load nahi ho paya. Internet check karke dobara try karo.");
      }

      const rzp = new RazorpayCtor({
        key: created.razorpay.keyId || paymentConfig.publicKeyId || "",
        amount: created.razorpay.amountPaise,
        currency: created.razorpay.currency || "INR",
        name: "Crave It",
        description: `Order ${created.order.order_number}`,
        order_id: created.razorpay.orderId,
        prefill: {
          name: address.name || user.name,
          contact: address.phone || user.phone,
        },
        theme: { color: "#FFBE0B" },
        handler: async (resp) => {
          try {
            const verified = await verifyRazorpayPayment(user.accessToken!, {
              orderId: created.order.id,
              razorpay_order_id: resp.razorpay_order_id,
              razorpay_payment_id: resp.razorpay_payment_id,
              razorpay_signature: resp.razorpay_signature,
            });
            if (!verified.order && !verified.alreadyVerified) {
              throw new Error("Payment verification fail ho gaya.");
            }
            await finalizeOrderState(
              created.order.order_number,
              created.order.id,
              "confirmed",
              created.order.total_paise,
              created.order.subtotal_paise,
              created.order.tax_paise,
              created.order.delivery_charge_paise,
              created.order.discount_paise,
              address,
              "Razorpay"
            );
          } catch (verifyErr) {
            setPaymentError((verifyErr as Error).message || "Payment verify nahi ho paya. Dobara try karo.");
            setPlacing(false);
          }
        },
        modal: {
          ondismiss: () => {
            setPaymentError("Payment cancel ho gaya. Koi paisa nahi kata — aap dobara try kar sakte ho.");
            setPlacing(false);
          },
        },
      });

      rzp.on("payment.failed", () => {
        setPaymentError("Payment fail ho gaya. Kripya dobara try karo ya Cash on Delivery chuno.");
        setPlacing(false);
      });

      rzp.open();
    } catch (err) {
      const msg = (err as Error).message || "Order create nahi ho paya.";
      setPaymentError(msg);
      toast(msg, "error");
      setPlacing(false);
    }
  };

  const placeLabel = user.loggedIn
    ? quoting
      ? "Calculating bill..."
      : `Order place karo · ${rupee(bill.total)}`
    : "Login karke order karo";

  return (
    <div className="mx-auto grid max-w-page gap-10 px-gutter pb-28 pt-8 lg:grid-cols-[minmax(0,1fr)_400px] lg:gap-14 lg:pb-0 lg:pt-12">
      <div className="space-y-12">
        <h1 className="text-h1">Bas ek aakhri kadam.</h1>

        <Step n={1} title="Kahan pahunchaye?">
          {!user.loggedIn ? (
            <div className="flex flex-col items-start gap-4 rounded-card border border-dashed border-ink/40 bg-haldi-soft p-5">
              <p className="font-semibold">Address aur order history ke liye pehle login karo.</p>
              <Button variant="dark" onClick={() => setAuthOpen(true)}>
                Login karo
              </Button>
            </div>
          ) : (
            <div className="space-y-3" role="radiogroup" aria-label="Delivery address">
              {user.addresses.map((a) => {
                const on = user.selectedAddressId === a.id;
                return (
                  <label key={a.id} className={radioCard(on)}>
                    <input
                      type="radio"
                      name="address"
                      className="sr-only"
                      checked={on}
                      onChange={() => {
                        user.selectAddress(a.id);
                        setAddressError("");
                      }}
                    />
                    <Dot on={on} />
                    <span className="min-w-0 flex-1 text-small">
                      <span className="flex items-center gap-2 font-display text-body font-bold">
                        <MapPin className="size-4" aria-hidden /> {a.label}
                      </span>
                      <span className="mt-1 block text-muted">
                        {a.line1}, {a.area}, {a.city} {a.pincode}
                      </span>
                    </span>
                  </label>
                );
              })}
              {addressError && <p className="text-small font-medium text-chili-deep">{addressError}</p>}
              {adding ? (
                <AddressForm
                  onSave={async (a) => {
                    try {
                      const { id: _ignored, ...rest } = a;
                      await user.addAddress(rest);
                      setAdding(false);
                      setAddressError("");
                      toast("Address save ho gaya", "success");
                    } catch (err) {
                      toast((err as Error).message, "error");
                    }
                  }}
                  onCancel={() => setAdding(false)}
                />
              ) : (
                <Button variant="outline" onClick={() => setAdding(true)}>
                  <Plus className="size-4" aria-hidden /> Naya address
                </Button>
              )}
            </div>
          )}
        </Step>

        <Step n={2} title="Kab chahiye?">
          <div className="grid gap-3 sm:grid-cols-2" role="radiogroup" aria-label="Delivery time">
            {[{ value: "now", label: "Abhi", note: `Lagbhag ${restaurant.eta} min` }, ...slots.map((s) => ({ value: s, label: s, note: "Schedule karo" }))].map((o) => {
              const on = slot === o.value;
              return (
                <label key={o.value} className={radioCard(on)}>
                  <input type="radio" name="slot" className="sr-only" checked={on} onChange={() => setSlot(o.value)} />
                  <Dot on={on} />
                  <span className="text-small">
                    <span className="block font-display text-body font-bold">{o.label}</span>
                    <span className="text-muted">{o.note}</span>
                  </span>
                </label>
              );
            })}
          </div>
        </Step>

        <Step n={3} title="Paisa kaise doge?">
          <div className="space-y-3" role="radiogroup" aria-label="Payment method">
            {methods
              .filter((m) => m.enabled)
              .map((m) => {
                const on = method === m.key;
                return (
                  <div key={m.key} className={cn("rounded-card border transition", on ? "border-ink bg-haldi-soft" : "border-line bg-surface")}>
                    <label className="flex min-h-14 cursor-pointer items-center gap-3 rounded-card p-4 has-[:focus-visible]:outline has-[:focus-visible]:outline-[3px] has-[:focus-visible]:outline-offset-2">
                      <input type="radio" name="payment" className="sr-only" checked={on} onChange={() => setMethod(m.key)} />
                      <Dot on={on} />
                      <m.icon className="size-5 shrink-0" aria-hidden />
                      <span className="text-small">
                        <span className="block font-display text-body font-bold">{m.label}</span>
                        <span className="text-muted">{m.note}</span>
                      </span>
                    </label>
                  </div>
                );
              })}
            {paymentError && (
              <div className="flex items-start gap-2.5 rounded-card border border-chili bg-chili-soft p-3.5 text-small text-chili-deep" role="alert">
                <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden />
                <p className="font-medium">{paymentError}</p>
              </div>
            )}
          </div>
        </Step>
      </div>

      <aside aria-label="Order summary" className="lg:sticky lg:top-24 lg:self-start">
        <div className="space-y-5 rounded-xl border border-line bg-surface p-5 shadow-soft sm:p-6">
          <Link to={`/restaurant/${restaurant.id}`} className="block font-display text-h3 underline decoration-haldi decoration-4 underline-offset-4">
            {restaurant.name}
          </Link>
          <ul className="space-y-3">
            {items.map((l) => (
              <li key={l.key} className="flex items-start gap-3 text-small">
                <VegMark veg={l.veg} className="mt-0.5" />
                <span className="min-w-0 flex-1">
                  <span className="font-semibold">
                    {l.qty} × {l.name}
                  </span>
                  {l.optionsLabel && <span className="block text-muted">{l.optionsLabel}</span>}
                </span>
                <span className="font-display font-bold tabular-nums">{rupee(l.unitPrice * l.qty)}</span>
              </li>
            ))}
          </ul>
          {instructions && <p className="rounded-md bg-cream px-3 py-2 text-small text-muted">“{instructions}”</p>}
          <CouponBox />
          <BillBreakdown bill={bill} />
          <Button size="lg" className="hidden w-full lg:flex" loading={placing} disabled={quoting} onClick={submit}>
            {placeLabel}
          </Button>
        </div>
      </aside>

      <div className="fixed inset-x-0 bottom-[calc(64px+env(safe-area-inset-bottom))] z-40 border-t border-line bg-surface px-gutter py-3 md:bottom-0 md:pb-[max(0.75rem,env(safe-area-inset-bottom))] lg:hidden">
        <Button size="lg" className="w-full" loading={placing} disabled={quoting} onClick={submit}>
          {placeLabel}
        </Button>
      </div>
    </div>
  );
}
