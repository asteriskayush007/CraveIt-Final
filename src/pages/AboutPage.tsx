import { Link } from "react-router-dom";
import { Clock, Flame, HeartHandshake, MapPin, ShieldCheck, Sparkles, UtensilsCrossed } from "lucide-react";
import { Sticker } from "@/components/ui/Badge";
import { buttonStyles } from "@/components/ui/Button";
import { SmartImage } from "@/components/ui/SmartImage";
import { Squiggle } from "@/components/ui/Squiggle";
import { categories } from "@/data/categories";
import { cities } from "@/data/cities";
import { photoOf } from "@/data/images";
import { restaurants } from "@/data/restaurants";

const values = [
  {
    icon: Flame,
    tone: "bg-haldi-soft text-ink",
    title: "Asli street-food soul",
    text: "Sirf fancy packaging nahi — hum woh thikaane laate hain jahan ki biryani, chaat aur chai ke liye log line lagate hain.",
  },
  {
    icon: Clock,
    tone: "bg-gulabi-soft text-ink",
    title: "Garma-garam 30 min promise",
    text: "Kitchen se darwaze tak seedha rasta. Thandi momos ya soggy samosa humare dictionary mein nahi hai.",
  },
  {
    icon: ShieldCheck,
    tone: "bg-pudina-soft text-ink",
    title: "Seedha hisaab, zero drama",
    text: "Jo menu pe dikhe wahi bill mein. GST aur delivery pehle se saaf dikhta hai — koi hidden surprise nahi.",
  },
  {
    icon: HeartHandshake,
    tone: "bg-cream-deep text-ink",
    title: "Local kitchens, bada stage",
    text: "Lucknow ke chowk se Bengaluru ke Indiranagar tak, har shehar ke chhote-bade ustad kitchens ko hum ghar-ghar pahunchate hain.",
  },
];

const stats = [
  { value: `${restaurants.length}`, label: "Curated thikaane" },
  { value: `${categories.length}`, label: "Food families" },
  { value: `${cities.length}`, label: "Cities live" },
  { value: "70+", label: "Dishes & add-ons" },
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-page space-y-section px-gutter pt-8 lg:pt-14">
      <section className="grid items-center gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-12">
        <div>
          <Sticker tone="haldi" tilt={-2}>
            <Sparkles className="size-3.5" aria-hidden /> Hamari Kahani
          </Sticker>
          <h1 className="mt-5 text-h1">
            Bhookh ko boring mat hone do,{" "}
            <span className="relative inline-block">
              Bawaal
              <Squiggle className="-bottom-[0.14em] h-[0.2em]" />
            </span>{" "}
            karo.
          </h1>
          <p className="mt-6 max-w-xl text-body text-ink-soft">
            Bawaal Foods ek simple zidd se shuru hua: raat ke 11 baje jab dum biryani ya teekhe momos ki talab lage, toh
            khana milne mein mehnat nahi, maza aana chahiye. Humne 10 shehron ke sabse bharosemand kitchens aur street legends
            ko ek poster-bright jagah par ikattha kiya hai.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/" className={buttonStyles({ size: "lg" })}>
              <UtensilsCrossed className="size-4" aria-hidden /> Menu explore karo
            </Link>
            <Link to="/offers" className={buttonStyles({ variant: "outline", size: "lg" })}>
              Aaj ke offers dekho
            </Link>
          </div>
        </div>

        <div className="relative mx-auto grid w-full max-w-[500px] grid-cols-2 gap-4">
          <div className="-rotate-2 overflow-hidden rounded-card border-2 border-ink bg-surface shadow-pop">
            <SmartImage photo={photoOf("biryani", 2)} alt="Freshly cooked dum biryani" width={360} height={420} sizes="(min-width:1024px) 240px, 45vw" priority />
          </div>
          <div className="mt-8 rotate-2 overflow-hidden rounded-card border-2 border-ink bg-surface shadow-pop">
            <SmartImage photo={photoOf("chaat", 0)} alt="Crisp street-style chaat" width={360} height={420} sizes="(min-width:1024px) 240px, 45vw" priority />
          </div>
          <Sticker tone="gulabi" tilt={-5} className="absolute -bottom-3 left-6 px-3 py-2">
            100% Kaalpanik, 200% Swadisht
          </Sticker>
        </div>
      </section>

      <section aria-label="Bawaal numbers" className="grid grid-cols-2 gap-4 rounded-xl border-2 border-ink bg-haldi p-6 shadow-pop sm:grid-cols-4 sm:p-8">
        {stats.map((s) => (
          <div key={s.label}>
            <p className="font-display text-h1 font-extrabold leading-none">{s.value}</p>
            <p className="mt-2 text-small font-bold text-ink-soft">{s.label}</p>
          </div>
        ))}
      </section>

      <section aria-labelledby="values-title" className="space-y-6">
        <div className="max-w-xl">
          <h2 id="values-title" className="text-h2">
            Hum kaise kaam karte hain
          </h2>
          <p className="mt-2 text-muted">Chaar chhoti baatein jo har order ke saath pakki rehti hain.</p>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {values.map(({ icon: Icon, tone, title, text }) => (
            <article key={title} className="rounded-card border border-line bg-surface p-6 shadow-soft">
              <span className={`grid size-12 place-items-center rounded-md border border-ink ${tone}`}>
                <Icon className="size-5" aria-hidden />
              </span>
              <h3 className="mt-4 text-h3">{title}</h3>
              <p className="mt-2 text-small text-muted">{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section aria-labelledby="cities-story-title" className="grid items-center gap-8 rounded-xl border border-line bg-surface p-6 shadow-soft md:grid-cols-[1.2fr_1fr] md:p-10">
        <div>
          <h2 id="cities-story-title" className="text-h2">
            Abhi 10 shehron mein bawaal mach raha hai
          </h2>
          <p className="mt-3 text-muted">
            Chahe Lucknow ki shaam ho ya Mumbai ki baarish, har shehar ke mashhoor localities mein humara mock kitchen network ready rehta hai.
          </p>
          <ul className="mt-5 flex flex-wrap gap-2">
            {cities.map((c) => (
              <li key={c.name} className="inline-flex items-center gap-1.5 rounded-full border border-line-strong bg-cream px-3.5 py-1.5 text-small font-semibold">
                <MapPin className="size-3.5 text-gulabi-deep" aria-hidden />
                {c.name}
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-card border-2 border-ink bg-cream-deep p-6 shadow-pop">
          <p className="font-display text-h3 font-extrabold">Koi sawaal ya suggestion?</p>
          <p className="mt-2 text-small text-muted">
            Apne shehar ya pasandida thikaane ko list mein dekhna chahte ho? Humein seedha message bhejo.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link to="/contact" className={buttonStyles({ variant: "dark" })}>
              Contact us
            </Link>
            <Link to="/help" className={buttonStyles({ variant: "outline" })}>
              Help & FAQ
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
