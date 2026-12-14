import { cities } from "@/data/cities";
import { categories } from "@/data/categories";
import type { Restaurant } from "@/types";

export const cuisineLine = (r: Restaurant) =>
  r.cats.map((c) => categories.find((x) => x.key === c)?.label ?? c).join(" · ");

export const rupee = (n: number) => `₹${Math.round(n).toLocaleString("en-IN")}`;

const hash = (s: string) => {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return h;
};

/** Restaurants serve every city, so the locality shown is derived from the selected city. */
export function areaFor(restaurantId: string, cityName: string) {
  const city = cities.find((c) => c.name === cityName) ?? cities[0];
  return city.areas[hash(restaurantId) % city.areas.length];
}

export function distanceFor(restaurantId: string) {
  return (1 + (hash(restaurantId) % 45) / 10).toFixed(1);
}

export function timeAgo(ts: number, now = Date.now()) {
  const mins = Math.floor((now - ts) / 60000);
  if (mins < 1) return "Abhi abhi";
  if (mins < 60) return `${mins} min pehle`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs} ghante pehle`;
  const days = Math.floor(hrs / 24);
  return days === 1 ? "Kal" : `${days} din pehle`;
}

export const uid = (prefix: string) => `${prefix}${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`.toUpperCase();

export const stripPrefix = (dishId: string) => dishId.split("__")[1] ?? dishId;
