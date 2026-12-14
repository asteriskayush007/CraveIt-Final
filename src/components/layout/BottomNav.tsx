import { NavLink } from "react-router-dom";
import { Home, Receipt, Search, ShoppingBag, User } from "lucide-react";
import { cartCount, useCart } from "@/store/cart";
import { useUi } from "@/store/ui";
import { cn } from "@/lib/cn";

const item = "relative flex h-16 flex-col items-center justify-center gap-0.5 text-tiny font-semibold";

function Tab({ to, icon: Icon, label }: { to: string; icon: typeof Home; label: string }) {
  return (
    <NavLink to={to} end={to === "/"} className={item}>
      {({ isActive }) => (
        <>
          <span className={cn("grid h-8 w-14 place-items-center rounded-full transition", isActive && "bg-haldi")}>
            <Icon className="size-5" aria-hidden />
          </span>
          <span className={cn(!isActive && "text-muted")}>{label}</span>
        </>
      )}
    </NavLink>
  );
}

export function BottomNav() {
  const count = useCart(cartCount);
  const setCartOpen = useUi((s) => s.setCartOpen);

  return (
    <nav aria-label="Primary" className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-surface pb-safe md:hidden">
      <div className="grid grid-cols-5">
        <Tab to="/" icon={Home} label="Home" />
        <Tab to="/search" icon={Search} label="Search" />
        <Tab to="/orders" icon={Receipt} label="Orders" />
        <button type="button" onClick={() => setCartOpen(true)} className={item} aria-label={`Cart, ${count} items`}>
          <span className="relative grid h-8 w-14 place-items-center">
            <ShoppingBag className="size-5" aria-hidden />
            {count > 0 && (
              <span key={count} className="absolute right-2 top-0 grid h-4 min-w-4 animate-pop place-items-center rounded-full bg-gulabi px-1 text-[10px] font-extrabold leading-none text-ink">
                {count}
              </span>
            )}
          </span>
          <span className="text-muted">Cart</span>
        </button>
        <Tab to="/profile" icon={User} label="Profile" />
      </div>
    </nav>
  );
}
