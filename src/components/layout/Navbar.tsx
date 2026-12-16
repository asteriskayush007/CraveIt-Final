import { useState, type FormEvent } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { ChevronDown, MapPin, Menu, Search, ShoppingBag } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";
import { Sheet } from "@/components/ui/Sheet";
import { FOOTER_NAV, PRIMARY_NAV } from "@/data/nav";
import { cn } from "@/lib/cn";
import { cartCount, useCart } from "@/store/cart";
import { useUser } from "@/store/user";
import { useUi } from "@/store/ui";

export function Navbar() {
  const count = useCart(cartCount);
  const city = useUser((s) => s.city);
  const loggedIn = useUser((s) => s.loggedIn);
  const name = useUser((s) => s.name);
  const setCityOpen = useUi((s) => s.setCityOpen);
  const setCartOpen = useUi((s) => s.setCartOpen);
  const setAuthOpen = useUi((s) => s.setAuthOpen);
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (query.trim()) navigate(`/search?q=${encodeURIComponent(query.trim())}`);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-cream/95 backdrop-blur-sm pt-safe">
      <div className="mx-auto flex h-nav max-w-page items-center gap-3 px-gutter md:gap-4">
        <Link to="/" aria-label="Bawaal Foods home" className="shrink-0 rounded-md">
          <Logo />
        </Link>

        <button
          type="button"
          onClick={() => setCityOpen(true)}
          aria-label={`Delivering in ${city}. Change city`}
          className="flex min-h-11 min-w-0 items-center gap-1.5 rounded-full border border-line-strong bg-surface px-3.5 text-small font-semibold transition hover:border-ink"
        >
          <MapPin className="size-4 shrink-0 text-gulabi-deep" aria-hidden />
          <span className="truncate">{city}</span>
          <ChevronDown className="size-4 shrink-0" aria-hidden />
        </button>

        <nav aria-label="Main navigation" className="hidden items-center gap-1 lg:flex">
          {PRIMARY_NAV.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
              className={({ isActive }) =>
                cn(
                  "inline-flex min-h-10 items-center rounded-full border px-3.5 text-small font-semibold transition",
                  isActive ? "border-ink bg-haldi text-ink shadow-pop" : "border-transparent text-ink-soft hover:bg-cream-deep hover:text-ink"
                )
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <form onSubmit={submit} role="search" className="ml-auto hidden max-w-xs flex-1 md:block lg:max-w-sm">
          <label htmlFor="nav-search" className="sr-only">
            Search dishes and restaurants
          </label>
          <div className="flex min-h-11 items-center gap-2 rounded-full border border-line-strong bg-surface px-4 focus-within:border-ink focus-within:ring-2 focus-within:ring-haldi">
            <Search className="size-4 shrink-0 text-muted" aria-hidden />
            <input
              id="nav-search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Biryani, momos, chai"
              className="min-w-0 flex-1 bg-transparent text-small outline-none placeholder:text-muted"
            />
          </div>
        </form>

        <div className="ml-auto flex items-center gap-2 md:ml-0">
          {!loggedIn && (
            <Button variant="dark" onClick={() => navigate("/login")} className="hidden min-[380px]:inline-flex md:hidden">
              Login
            </Button>
          )}
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open navigation menu"
            className="grid size-11 place-items-center rounded-full border border-line-strong bg-surface transition hover:border-ink lg:hidden"
          >
            <Menu className="size-5" aria-hidden />
          </button>
        </div>

        <div className="hidden items-center gap-2 md:flex">
          <button
            type="button"
            onClick={() => setCartOpen(true)}
            aria-label={`Open cart, ${count} items`}
            className={cn(
              "relative flex min-h-11 items-center gap-2 rounded-full border px-3.5 font-display font-bold transition",
              count > 0 ? "border-ink bg-haldi-soft hover:bg-haldi" : "border-transparent hover:bg-cream-deep"
            )}
          >
            <ShoppingBag className="size-5" aria-hidden />
            Cart
            {count > 0 && (
              <span key={count} className="grid h-6 min-w-6 animate-pop place-items-center rounded-full bg-haldi px-1.5 text-tiny font-extrabold text-ink ring-2 ring-ink">
                {count}
              </span>
            )}
          </button>
          {loggedIn ? (
            <Link
              to="/profile"
              aria-label="Your profile"
              className="grid size-11 place-items-center rounded-full bg-ink font-display font-bold uppercase text-haldi"
            >
              {name.charAt(0) || "B"}
            </Link>
          ) : (
            <Button variant="dark" onClick={() => navigate("/login")}>
              Login
            </Button>
          )}
        </div>
      </div>

      <Sheet open={menuOpen} onClose={() => setMenuOpen(false)} title="Explore Bawaal">
        <nav aria-label="Mobile navigation" className="space-y-1.5">
          {FOOTER_NAV.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                cn(
                  "flex min-h-12 items-center rounded-md px-4 font-display text-h3 transition",
                  isActive ? "bg-haldi text-ink" : "hover:bg-cream"
                )
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </Sheet>
    </header>
  );
}
