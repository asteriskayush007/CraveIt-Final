import { useEffect, useRef, useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { MapPin, Search } from "lucide-react";
import { Squiggle } from "@/components/ui/Squiggle";
import { SmartImage } from "@/components/ui/SmartImage";
import { Button } from "@/components/ui/Button";
import { photoOf, photoUrl } from "@/data/images";
import { useUser } from "@/store/user";
import { useUi } from "@/store/ui";

const quick = ["Biryani", "Momos", "Chai", "Pizza", "Gulab jamun"];
const HERO_VIDEO_URL = "https://assets.mixkit.co/videos/49231/49231-720.mp4";

export function Hero() {
  const navigate = useNavigate();
  const city = useUser((s) => s.city);
  const setCityOpen = useUi((s) => s.setCityOpen);
  const [query, setQuery] = useState("");
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      video.pause();
      return;
    }
    const applySlowMo = () => {
      video.defaultPlaybackRate = 0.65;
      video.playbackRate = 0.65;
    };
    applySlowMo();
    video.addEventListener("loadedmetadata", applySlowMo);
    return () => video.removeEventListener("loadedmetadata", applySlowMo);
  }, []);

  const go = (q: string) => navigate(`/search?q=${encodeURIComponent(q)}`);
  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (query.trim()) go(query.trim());
  };

  return (
    <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster={photoUrl(photoOf("biryani", 0), 1280, 720)}
          className="size-full scale-[1.03] object-cover saturate-[1.15] contrast-[1.05]"
        >
          <source src={HERO_VIDEO_URL} type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-r from-cream/92 via-cream/72 to-cream/35" />
        <div className="absolute inset-0 bg-gradient-to-b from-cream/35 via-transparent to-cream" />
      </div>

      <div className="relative z-10 mx-auto grid max-w-page items-center gap-12 px-gutter pb-8 pt-8 md:pt-12 lg:grid-cols-[1.15fr_1fr] lg:gap-8 lg:pb-10 lg:pt-14">
        <div className="relative z-10">
        <h1 className="text-display">
          Bhookh lagi hai?
          <br />
          <span className="relative inline-block">
            Bawaal
            <Squiggle className="-bottom-[0.14em] h-[0.2em]" />
          </span>{" "}
          ho jayega.
        </h1>

        <form
          onSubmit={submit}
          role="search"
          className="mt-8 flex flex-col gap-2 rounded-card border-2 border-ink bg-surface p-2 shadow-pop sm:flex-row sm:items-center lg:mt-10 lg:max-w-xl"
        >
          <button
            type="button"
            onClick={() => setCityOpen(true)}
            aria-label={`Delivering in ${city}. Change city`}
            className="flex min-h-12 items-center gap-2 rounded-md px-3 text-left font-display font-bold transition hover:bg-cream sm:rounded-r-none sm:border-r sm:border-line"
          >
            <MapPin className="size-5 shrink-0 text-gulabi-deep" aria-hidden />
            <span className="truncate">{city}</span>
          </button>
          <label htmlFor="hero-search" className="sr-only">
            Search for a dish or restaurant
          </label>
          <div className="flex min-h-12 min-w-0 flex-1 items-center gap-2 px-3">
            <Search className="size-5 shrink-0 text-muted" aria-hidden />
            <input
              id="hero-search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Kya khayenge aaj?"
              className="min-w-0 flex-1 bg-transparent outline-none placeholder:text-muted"
            />
          </div>
          <Button type="submit" size="lg">
            Dhundo
          </Button>
        </form>

        <ul className="mt-5 flex flex-wrap gap-2 lg:max-w-xl">
          {quick.map((q) => (
            <li key={q}>
              <button
                type="button"
                onClick={() => go(q)}
                className="min-h-11 rounded-full border border-line-strong bg-surface/75 px-4 text-small font-semibold transition hover:-translate-y-0.5 hover:border-ink hover:bg-surface hover:shadow-soft"
              >
                {q}
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div className="relative mx-auto aspect-square w-full max-w-[540px] lg:mr-0">
        <div className="absolute inset-x-[10%] bottom-[2%] top-[14%] -rotate-3 rounded-sheet border-2 border-ink bg-haldi shadow-pop" aria-hidden />
        <motion.button
          type="button"
          onClick={() => go("Biryani")}
          aria-label="Explore Biryani"
          whileHover={{ scale: 1.03, rotate: -1 }}
          transition={{ type: "spring", stiffness: 320, damping: 22 }}
          className="absolute left-[2%] top-0 w-[56%] -rotate-3 overflow-hidden rounded-t-full rounded-b-xl border-2 border-ink bg-surface shadow-pop"
        >
          <SmartImage photo={photoOf("biryani", 0)} alt="Steaming plate of dum biryani garnished with herbs" width={440} height={560} sizes="(min-width:1024px) 300px, 56vw" priority />
        </motion.button>
        <motion.button
          type="button"
          onClick={() => go("Momos")}
          aria-label="Explore Momos"
          whileHover={{ scale: 1.04, rotate: 3 }}
          transition={{ type: "spring", stiffness: 320, damping: 22 }}
          className="absolute right-[1%] top-[6%] w-[38%] rotate-6 overflow-hidden rounded-full border-2 border-ink shadow-pop"
        >
          <SmartImage photo={photoOf("momos", 1)} alt="Momos with spicy dipping sauce" width={320} height={320} sizes="(min-width:1024px) 210px, 38vw" priority />
        </motion.button>
        <motion.button
          type="button"
          onClick={() => go("Gulab jamun")}
          aria-label="Explore Mithai and Desserts"
          whileHover={{ scale: 1.03, rotate: 0 }}
          transition={{ type: "spring", stiffness: 320, damping: 22 }}
          className="absolute bottom-[4%] right-[4%] w-[54%] -rotate-2 overflow-hidden rounded-xl border-2 border-ink shadow-pop"
        >
          <SmartImage photo={photoOf("dessert", 0)} alt="Gulab jamun in sugar syrup" width={440} height={330} sizes="(min-width:1024px) 290px, 54vw" priority />
        </motion.button>
      </div>
      </div>
    </section>
  );
}
