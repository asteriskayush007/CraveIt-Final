import { useState } from "react";
import { Link } from "react-router-dom";
import { ChevronDown, HelpCircle, MessageSquare } from "lucide-react";
import { Sticker } from "@/components/ui/Badge";
import { buttonStyles } from "@/components/ui/Button";
import { Chip } from "@/components/ui/Chip";
import { cn } from "@/lib/cn";

type Topic = "all" | "orders" | "coupons" | "account";

interface Faq {
  id: string;
  topic: Exclude<Topic, "all">;
  q: string;
  a: string;
}

const faqs: Faq[] = [
  {
    id: "eta",
    topic: "orders",
    q: "Order aane mein kitna time lagta hai?",
    a: "Har restaurant ke card par estimate dikhta hai — zyada tar thikaane 20 se 38 minute mein deliver karte hain. Order place hote hi live tracking screen par rider ka route dikhta hai.",
  },
  {
    id: "one-rest",
    topic: "orders",
    q: "Kya main ek saath do restaurants se order kar sakta hoon?",
    a: "Ek order mein ek hi restaurant ka khana aata hai, taaki delivery fast aur garma-garam rahe. Agar doosre restaurant se add karoge toh hum purana cart replace karne se pehle poochhte hain.",
  },
  {
    id: "coupons",
    topic: "coupons",
    q: "Kaunse coupon codes abhi chal rahe hain?",
    a: "Aap BAWAAL50 (50% off up to ₹100), CHATORA75 (flat ₹75 off), MUFTKHOR (free delivery), PEHLAPYAR (40% off up to ₹120) aur MEETHA60 (flat ₹60 off) try kar sakte ho.",
  },
  {
    id: "free-del",
    topic: "coupons",
    q: "Free delivery kab milti hai?",
    a: "₹499 ya usse zyada ke item total par delivery apne aap free ho jaati hai. Iske alawa ₹249+ orders par MUFTKHOR code bhi laga sakte ho.",
  },
  {
    id: "otp",
    topic: "account",
    q: "Login karte waqt OTP kya daalna hai?",
    a: "Koi bhi 10-digit mobile number (jo 6–9 se shuru ho) daalo, aur verification ke liye demo OTP 1234 use karo.",
  },
  {
    id: "real-food",
    topic: "account",
    q: "Kya yahan se sach mein khana ghar aata hai?",
    a: "Nahi! Bawaal Foods ek demo ordering experience hai. Saare restaurants aur orders kaalpanik hain — par bhookh lagna bilkul asli hai.",
  },
];

const topics: { key: Topic; label: string }[] = [
  { key: "all", label: "Sab sawaal" },
  { key: "orders", label: "Orders & Delivery" },
  { key: "coupons", label: "Coupons & Bill" },
  { key: "account", label: "Account & Demo" },
];

export default function HelpPage() {
  const [topic, setTopic] = useState<Topic>("all");
  const [openId, setOpenId] = useState<string | null>(faqs[0].id);

  const visible = topic === "all" ? faqs : faqs.filter((f) => f.topic === topic);

  return (
    <div className="mx-auto max-w-page space-y-10 px-gutter pt-8 lg:pt-12">
      <header className="max-w-2xl">
        <Sticker tone="pudina" tilt={-2}>
          <HelpCircle className="size-3.5" aria-hidden /> Madad Kendra
        </Sticker>
        <h1 className="mt-4 text-h1">Koi uljhan hai?</h1>
        <p className="mt-3 text-body text-muted">
          Delivery timing se lekar coupon codes aur demo login tak — sabse aam sawaalon ke seedhe jawaab yahan hain.
        </p>
      </header>

      <div className="flex flex-wrap gap-2" role="group" aria-label="FAQ topics">
        {topics.map((t) => (
          <Chip key={t.key} selected={topic === t.key} onClick={() => setTopic(t.key)}>
            {t.label}
          </Chip>
        ))}
      </div>

      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_340px] lg:items-start">
        <ul className="space-y-3">
          {visible.map((f) => {
            const open = openId === f.id;
            return (
              <li key={f.id} className="rounded-card border border-line bg-surface shadow-soft">
                <button
                  type="button"
                  aria-expanded={open}
                  onClick={() => setOpenId(open ? null : f.id)}
                  className="flex min-h-14 w-full items-center justify-between gap-4 px-5 py-4 text-left font-display text-h3"
                >
                  <span>{f.q}</span>
                  <ChevronDown className={cn("size-5 shrink-0 transition duration-200", open && "rotate-180")} aria-hidden />
                </button>
                {open && <p className="border-t border-line px-5 pb-5 pt-4 text-body text-ink-soft">{f.a}</p>}
              </li>
            );
          })}
        </ul>

        <aside className="space-y-4 rounded-xl border-2 border-ink bg-haldi p-6 shadow-pop">
          <h2 className="text-h3">Phir bhi madad chahiye?</h2>
          <p className="text-small text-ink-soft">
            Agar order ya account mein koi dikkat aa rahi hai, toh humein message bhejo ya apne orders page par status dekho.
          </p>
          <div className="flex flex-col gap-2.5 pt-2">
            <Link to="/contact" className={buttonStyles({ variant: "dark", className: "w-full" })}>
              <MessageSquare className="size-4" aria-hidden /> Contact team
            </Link>
            <Link to="/orders" className={buttonStyles({ variant: "outline", className: "w-full" })}>
              Mere orders dekho
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
}
