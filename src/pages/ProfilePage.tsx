import { useEffect, useState } from "react";
import { LogOut, MapPin, Plus, Trash2 } from "lucide-react";
import { useUser } from "@/store/user";
import { useUi } from "@/store/ui";
import { AccountTabs } from "@/features/account/AccountTabs";
import { AddressForm } from "@/features/checkout/AddressForm";
import { EmptyState } from "@/components/ui/EmptyState";
import { NoOrdersArt } from "@/components/ui/Illustrations";
import { Button } from "@/components/ui/Button";
import { Field } from "@/components/ui/Field";

export default function ProfilePage() {
  const user = useUser();
  const { setAuthOpen, toast } = useUi();
  const [name, setName] = useState(user.name);
  const [adding, setAdding] = useState(false);

  useEffect(() => {
    setName(user.name);
  }, [user.name]);

  return (
    <div className="mx-auto max-w-page space-y-8 px-gutter pt-8 lg:pt-12">
      <AccountTabs />
      {!user.loggedIn ? (
        <EmptyState art={<NoOrdersArt />} title="Pehle login, phir sab kuch" text="Addresses, orders aur favourites ek jagah." action={{ label: "Login karo", onClick: () => setAuthOpen(true) }} />
      ) : (
        <div className="grid gap-10 lg:grid-cols-[minmax(0,360px)_minmax(0,1fr)] lg:gap-14">
          <section aria-label="Your details" className="space-y-5 self-start rounded-xl border border-line bg-surface p-6 shadow-soft">
            <div className="flex items-center gap-4">
              <span className="grid size-16 place-items-center rounded-full border-2 border-ink bg-haldi font-display text-h2 font-extrabold uppercase">{user.name.charAt(0) || "B"}</span>
              <div>
                <h1 className="text-h2">{user.name}</h1>
                <p className="text-small text-muted">+91 {user.phone}</p>
              </div>
            </div>
            <form
              className="space-y-4"
              onSubmit={async (e) => {
                e.preventDefault();
                if (name.trim().length < 2) return;
                try {
                  await user.rename(name.trim());
                  toast("Naam update ho gaya", "success");
                } catch (err) {
                  toast((err as Error).message, "error");
                }
              }}
            >
              <Field label="Naam" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" />
              <Button type="submit" disabled={name.trim() === user.name || name.trim().length < 2}>
                Save karo
              </Button>
            </form>
            <Button
              variant="outline"
              onClick={() => {
                user.logout();
                toast("Phir milenge, bhookh lage toh aa jana.");
              }}
            >
              <LogOut className="size-4" aria-hidden /> Logout
            </Button>
          </section>

          <section aria-labelledby="addresses-title" className="space-y-4">
            <h2 id="addresses-title" className="text-h2">
              Saved addresses
            </h2>
            <ul className="grid gap-3 sm:grid-cols-2">
              {user.addresses.map((a) => (
                <li key={a.id} className="flex items-start gap-3 rounded-card border border-line bg-surface p-4">
                  <MapPin className="mt-1 size-5 shrink-0 text-gulabi-deep" aria-hidden />
                  <div className="min-w-0 flex-1 text-small">
                    <p className="font-display text-body font-bold">{a.label}</p>
                    <p className="mt-1 text-muted">
                      {a.line1}, {a.area}, {a.city} {a.pincode}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={async () => {
                      try {
                        await user.removeAddress(a.id);
                        toast("Address hata diya", "success");
                      } catch (err) {
                        toast((err as Error).message, "error");
                      }
                    }}
                    aria-label={`Delete ${a.label} address`}
                    className="grid size-11 shrink-0 place-items-center rounded-full hover:bg-chili-soft hover:text-chili-deep"
                  >
                    <Trash2 className="size-4" aria-hidden />
                  </button>
                </li>
              ))}
            </ul>
            {adding ? (
              <AddressForm
                onSave={async (a) => {
                  try {
                    const { id: _ignored, ...rest } = a;
                    await user.addAddress(rest);
                    setAdding(false);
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
          </section>
        </div>
      )}
    </div>
  );
}
