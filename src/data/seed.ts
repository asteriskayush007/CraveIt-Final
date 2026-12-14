import type { Address, CartLine, Order } from "@/types";
import { buildMenu, restaurantById } from "./restaurants";
import { computeBill, lineFromDish } from "@/lib/pricing";

export const partners = [
  { name: "Imran Khan", rating: 4.9, trips: "1,820", vehicle: "Scooter · UP32 MK 4821", phone: "+919800000001" },
  { name: "Sneha Patil", rating: 4.8, trips: "1,214", vehicle: "Scooter · MH12 QA 9034", phone: "+919800000002" },
  { name: "Gurpreet Singh", rating: 4.9, trips: "2,466", vehicle: "Bike · DL3S CK 1177", phone: "+919800000003" },
  { name: "Arjun Nair", rating: 4.7, trips: "968", vehicle: "Scooter · KA05 HN 6602", phone: "+919800000004" },
];

export const seedAddresses = (city: string): Address[] => [
  {
    id: "addr-home",
    label: "Home",
    name: "Foodie",
    phone: "",
    line1: "B-14, Shanti Apartments, Lal Bagh Road",
    area: "Gomti Nagar",
    city,
    pincode: "226010",
  },
  {
    id: "addr-work",
    label: "Work",
    name: "Foodie",
    phone: "",
    line1: "3rd Floor, Tulsi Tower, Station Road",
    area: "Hazratganj",
    city,
    pincode: "226001",
  },
];

function pastOrder(id: string, restaurantId: string, picks: [number, number][], hoursAgo: number, address: Address): Order | null {
  const rest = restaurantById(restaurantId);
  if (!rest) return null;
  const dishes = buildMenu(rest).flatMap((s) => s.dishes);
  const items: CartLine[] = picks
    .map(([i, qty]) => (dishes[i] ? { ...lineFromDish(dishes[i]), qty } : null))
    .filter((l): l is CartLine => l !== null);
  return {
    id,
    restaurantId,
    restaurantName: rest.name,
    restaurantPhoto: rest.cover,
    items,
    bill: computeBill(items, rest, null),
    placedAt: Date.now() - hoursAgo * 3600_000,
    etaMin: rest.eta,
    address,
    payment: "UPI",
    slot: "Abhi",
    instructions: "",
  };
}

export function seedOrders(address: Address): Order[] {
  return [
    pastOrder("BWL-4F2K9", "nawabi-dastarkhwan", [[0, 2], [2, 1]], 52, address),
    pastOrder("BWL-8D1QX", "chatori-gali", [[0, 1], [1, 1], [2, 1]], 168, address),
    pastOrder("BWL-2M7ZP", "pizza-pagal", [[0, 1]], 340, address),
  ].filter((o): o is Order => o !== null);
}
