import { NavLink } from "react-router-dom";
import { cn } from "@/lib/cn";

const tabs = [
  { to: "/profile", label: "Profile" },
  { to: "/orders", label: "Orders" },
  { to: "/favorites", label: "Favourites" },
];

export function AccountTabs() {
  return (
    <nav aria-label="Account" className="no-scrollbar -mx-gutter flex gap-2 overflow-x-auto px-gutter">
      {tabs.map((t) => (
        <NavLink
          key={t.to}
          to={t.to}
          className={({ isActive }) =>
            cn(
              "inline-flex min-h-11 shrink-0 items-center rounded-full border px-5 font-display font-bold transition",
              isActive ? "border-ink bg-ink text-cream" : "border-line-strong bg-surface hover:border-ink"
            )
          }
        >
          {t.label}
        </NavLink>
      ))}
    </nav>
  );
}
