import { Link } from "react-router-dom";
import { ArrowRight, Mail, Phone } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { buttonStyles } from "@/components/ui/Button";
import { cities } from "@/data/cities";
import { FOOTER_NAV } from "@/data/nav";
import { useUser } from "@/store/user";
import { useUi } from "@/store/ui";
import { cn } from "@/lib/cn";

export function Footer() {
  const city = useUser((s) => s.city);
  const setCity = useUser((s) => s.setCity);
  const toast = useUi((s) => s.toast);

  return (
    <footer className="mt-section bg-ink pb-[calc(136px+env(safe-area-inset-bottom))] text-cream md:pb-0">
      <div className="border-b border-cream/15">
        <div className="mx-auto flex max-w-page flex-wrap items-center justify-between gap-4 px-gutter py-8">
          <p className="font-display text-h2 font-extrabold tracking-tight">
            Bhookh lagi hai? <span className="text-haldi">Bawaal ho jayega.</span>
          </p>
          <div className="flex flex-wrap gap-3">
            <Link to="/offers" className={buttonStyles({ size: "md" })}>
              Offers dekho <ArrowRight className="size-4" aria-hidden />
            </Link>
            <Link to="/contact" className={buttonStyles({ variant: "outline", size: "md" })}>
              Contact us
            </Link>
          </div>
        </div>
      </div>

      <div className="mx-auto grid max-w-page gap-10 px-gutter py-12 md:grid-cols-[1fr_0.9fr_1.4fr] md:gap-12">
        <div className="space-y-5">
          <Link to="/" aria-label="Bawaal Foods home" className="inline-block rounded-md bg-cream p-3 text-ink">
            <Logo />
          </Link>
          <ul className="space-y-2 text-small">
            <li>
              <a href="tel:1800000123" className="inline-flex min-h-11 items-center gap-2 hover:text-haldi">
                <Phone className="size-4" aria-hidden /> 1800 000 123 (toll free)
              </a>
            </li>
            <li>
              <a href="mailto:madad@bawaal.food" className="inline-flex min-h-11 items-center gap-2 hover:text-haldi">
                <Mail className="size-4" aria-hidden /> madad@bawaal.food
              </a>
            </li>
          </ul>
        </div>

        <nav aria-label="Footer navigation">
          <p className="mb-3 text-small font-semibold text-cream/70">Pages</p>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-1 text-small">
            {FOOTER_NAV.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="inline-flex min-h-11 items-center font-semibold transition hover:text-haldi">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="mb-3 text-small font-semibold text-cream/70">Delivering in</p>
          <ul className="flex flex-wrap gap-2">
            {cities.map((c) => (
              <li key={c.name}>
                <button
                  type="button"
                  aria-pressed={c.name === city}
                  onClick={() => {
                    setCity(c.name);
                    toast(`${c.name} mein bawaal shuru`, "success");
                  }}
                  className={cn(
                    "min-h-11 rounded-full border px-4 text-small font-semibold transition",
                    c.name === city ? "border-haldi bg-haldi text-ink" : "border-cream/25 hover:border-cream"
                  )}
                >
                  {c.name}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-cream/15">
        <p className="mx-auto max-w-page px-gutter py-5 text-tiny text-cream/70">
          © 2026 Bawaal Foods.
        </p>
      </div>
    </footer>
  );
}
