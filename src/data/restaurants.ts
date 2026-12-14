import type { CategoryKey, MenuDish, MenuSection, Restaurant } from "@/types";
import { dishes, optionPresets } from "./dishes";
import { photoOf } from "./images";

interface Spec {
  rating: number;
  count: string;
  eta: number;
  cost: number;
  fee: number;
  offers?: string[];
  pureVeg?: boolean;
  cover?: number;
  factor?: number;
}

const r = (id: string, name: string, cats: CategoryKey[], s: Spec): Restaurant => ({
  id,
  name,
  cats,
  pureVeg: s.pureVeg ?? false,
  rating: s.rating,
  ratingCount: s.count,
  eta: s.eta,
  costForTwo: s.cost,
  deliveryFee: s.fee,
  offers: s.offers ?? [],
  cover: photoOf(cats[0], s.cover ?? 0),
  priceFactor: s.factor ?? 1,
});

export const restaurants: Restaurant[] = [
  r("nawabi-dastarkhwan", "Nawabi Dastarkhwan", ["biryani", "kebab"], { rating: 4.6, count: "2.4K", eta: 35, cost: 700, fee: 30, offers: ["BAWAAL50", "MEETHA60"], cover: 0, factor: 1.15 }),
  r("handi-haveli", "Handi & Haveli", ["curry", "biryani"], { rating: 4.4, count: "1.8K", eta: 40, cost: 600, fee: 40, cover: 1, factor: 1.1 }),
  r("biryani-baazigar", "Biryani Baazigar", ["biryani", "kebab", "lassi"], { rating: 4.3, count: "3.1K", eta: 30, cost: 450, fee: 20, offers: ["CHATORA75"], cover: 2 }),
  r("tandoori-tamasha", "Tandoori Tamasha", ["kebab", "curry", "roll"], { rating: 4.5, count: "1.2K", eta: 38, cost: 750, fee: 30, offers: ["MUFTKHOR"], cover: 2, factor: 1.2 }),
  r("pizza-pagal", "Pizza Pagal", ["pizza", "pasta"], { rating: 4.2, count: "4.5K", eta: 28, cost: 500, fee: 25, offers: ["BAWAAL50"], cover: 1 }),
  r("crust-and-chutney", "Crust & Chutney", ["pizza", "chaat", "dessert"], { rating: 4.4, count: "900", eta: 32, cost: 450, fee: 0, offers: ["CHATORA75"], pureVeg: true, cover: 3 }),
  r("thali-tarang", "Thali Tarang", ["thali", "curry"], { rating: 4.7, count: "2.9K", eta: 33, cost: 500, fee: 20, offers: ["MUFTKHOR"], pureVeg: true, cover: 0 }),
  r("rasoi-rangeela", "Rasoi Rangeela", ["thali", "chole", "dessert"], { rating: 4.5, count: "1.5K", eta: 36, cost: 400, fee: 0, offers: ["BAWAAL50"], pureVeg: true, cover: 2, factor: 0.95 }),
  r("momo-mohalla", "Momo Mohalla", ["momos", "noodles"], { rating: 4.1, count: "5.2K", eta: 22, cost: 300, fee: 15, offers: ["CHATORA75"], cover: 1, factor: 0.95 }),
  r("steam-gang", "Steam Gang", ["momos", "chaat"], { rating: 4.3, count: "2.2K", eta: 24, cost: 250, fee: 10, offers: ["BAWAAL50"], cover: 3, factor: 0.9 }),
  r("chatori-gali", "Chatori Gali", ["chaat", "chai"], { rating: 4.6, count: "6.1K", eta: 20, cost: 200, fee: 0, pureVeg: true, cover: 1, factor: 0.9 }),
  r("golgappa-junction", "Golgappa Junction", ["chaat", "lassi"], { rating: 4.2, count: "1.1K", eta: 18, cost: 180, fee: 0, pureVeg: true, cover: 3, factor: 0.9 }),
  r("meetha-mohalla", "Meetha Mohalla", ["dessert", "lassi"], { rating: 4.5, count: "2.0K", eta: 25, cost: 350, fee: 20, offers: ["MEETHA60"], pureVeg: true, cover: 2 }),
  r("mithai-mafia", "Mithai Mafia", ["dessert", "chai"], { rating: 4.8, count: "3.3K", eta: 27, cost: 400, fee: 30, offers: ["MEETHA60", "BAWAAL50"], pureVeg: true, cover: 1, factor: 1.1 }),
  r("dosa-dhamaka", "Dosa Dhamaka", ["dosa", "chai"], { rating: 4.6, count: "3.8K", eta: 29, cost: 300, fee: 20, offers: ["CHATORA75"], pureVeg: true, cover: 0 }),
  r("madras-mornings", "Madras Mornings", ["dosa", "lassi"], { rating: 4.3, count: "760", eta: 31, cost: 280, fee: 15, pureVeg: true, cover: 2, factor: 0.95 }),
  r("bun-bandit", "Bun Bandit", ["burger", "roll"], { rating: 4.0, count: "4.0K", eta: 26, cost: 350, fee: 25, offers: ["BAWAAL50"], cover: 0 }),
  r("patty-panchayat", "Patty Panchayat", ["burger", "pizza"], { rating: 4.2, count: "2.7K", eta: 30, cost: 450, fee: 30, cover: 2, factor: 1.1 }),
  r("roll-rangbaaz", "Roll Rangbaaz", ["roll", "kebab"], { rating: 4.4, count: "3.5K", eta: 25, cost: 300, fee: 15, offers: ["MUFTKHOR"], cover: 1, factor: 0.95 }),
  r("kathi-kahani", "Kathi Kahani", ["roll", "curry"], { rating: 3.9, count: "1.3K", eta: 34, cost: 380, fee: 25, cover: 0 }),
  r("chai-charcha", "Chai Charcha", ["chai", "chaat"], { rating: 4.7, count: "5.0K", eta: 19, cost: 150, fee: 0, pureVeg: true, cover: 2, factor: 0.9 }),
  r("tapri-tales", "Tapri Tales", ["chai", "burger"], { rating: 4.1, count: "640", eta: 23, cost: 220, fee: 10, cover: 1, factor: 0.95 }),
  r("wok-wala", "Wok Wala", ["noodles", "momos"], { rating: 4.3, count: "2.6K", eta: 27, cost: 400, fee: 20, offers: ["CHATORA75"], cover: 0 }),
  r("hakka-hungama", "Hakka Hungama", ["noodles", "roll"], { rating: 3.8, count: "1.9K", eta: 33, cost: 420, fee: 30, cover: 2, factor: 1.05 }),
  r("penne-pyaar", "Penne Pyaar", ["pasta", "pizza"], { rating: 4.5, count: "1.4K", eta: 35, cost: 650, fee: 40, offers: ["PEHLAPYAR"], cover: 1, factor: 1.2 }),
  r("shake-shehzada", "Shake Shehzada", ["lassi", "dessert", "burger"], { rating: 4.4, count: "1.7K", eta: 24, cost: 330, fee: 15, offers: ["MEETHA60"], cover: 1 }),
  r("bhature-baba", "Bhature Baba", ["chole", "lassi"], { rating: 4.6, count: "4.4K", eta: 28, cost: 280, fee: 0, offers: ["PEHLAPYAR"], pureVeg: true, cover: 0, factor: 0.95 }),
  r("punjabi-pind", "Punjabi Pind", ["chole", "curry", "lassi"], { rating: 4.3, count: "2.1K", eta: 37, cost: 550, fee: 35, cover: 1, factor: 1.05 }),
];

export const restaurantById = (id: string) => restaurants.find((x) => x.id === id);

const roundTo5 = (n: number) => Math.round(n / 5) * 5;

/** Builds a restaurant's menu: bestsellers first, then sections in category order. */
export function buildMenu(rest: Restaurant): MenuSection[] {
  const items: MenuDish[] = dishes
    .filter((d) => rest.cats.includes(d.cat) && (!rest.pureVeg || d.veg))
    .map(({ custom, ...d }) => ({
      ...d,
      id: `${rest.id}__${d.id}`,
      restaurantId: rest.id,
      price: roundTo5(d.price * rest.priceFactor),
      groups: custom ? optionPresets[custom] : undefined,
    }));

  const best = items.filter((d) => d.bestseller).slice(0, 4);
  const sections: MenuSection[] = [];
  if (best.length) sections.push({ id: "bestsellers", name: "Bestsellers", dishes: best });

  const order: string[] = [];
  for (const d of items) if (!order.includes(d.section)) order.push(d.section);
  const sides = ["Sides", "Breads", "Snacks"];
  order.sort((a, b) => Number(sides.includes(a)) - Number(sides.includes(b)));
  for (const name of order) {
    sections.push({
      id: name.toLowerCase().replace(/[^a-z]+/g, "-"),
      name,
      dishes: items.filter((d) => d.section === name),
    });
  }
  return sections;
}

export const allMenuDishes = (): MenuDish[] => restaurants.flatMap((x) => buildMenu(x).flatMap((s) => s.dishes));
