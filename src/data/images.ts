import type { CategoryKey, Photo } from "@/types";

/** Pexels photo ids, grouped by dish family. Each id was checked to resolve. */
const POOL: Record<CategoryKey, { tone: string; ids: number[] }> = {
  biryani: { tone: "#C98A3E", ids: [28909536, 28909537, 40262796] },
  pizza: { tone: "#B9552F", ids: [6223186, 31596394, 19260730, 5280912] },
  thali: { tone: "#A9582A", ids: [32797056, 29148133, 39977161, 35539324] },
  kebab: { tone: "#8A4A2B", ids: [6522658, 37080242, 38923304, 36552992, 33430558, 20395267] },
  momos: { tone: "#C5894F", ids: [41076413, 33670191, 18803177, 5409009] },
  chaat: { tone: "#C77B36", ids: [34356404, 12427783, 11574756, 40000376, 37153389, 34682732, 17433337] },
  dessert: { tone: "#9A5A2F", ids: [9198596, 7406887, 37294501, 15014918, 1352282, 17717452, 17653878] },
  dosa: { tone: "#B8793A", ids: [12392915, 20422138, 28107046] },
  curry: { tone: "#B24A1E", ids: [40262818, 40262819, 28125427, 37234918, 12737916, 28674555, 9609838] },
  burger: { tone: "#8F5A2C", ids: [28893499, 29173097, 13062439] },
  roll: { tone: "#A8703A", ids: [29173104, 12737661, 2955819] },
  chai: { tone: "#8D5A33", ids: [34324342, 2697931, 37186989] },
  noodles: { tone: "#A2622C", ids: [34170981, 9045147, 2764905] },
  pasta: { tone: "#B5502C", ids: [39853057, 5419339, 35123972] },
  lassi: { tone: "#D18A3C", ids: [14509267, 17200460, 8813997] },
  chole: { tone: "#A5622F", ids: [11818239, 36388454, 4149256] },
};

export function photoOf(cat: CategoryKey, index = 0): Photo {
  const { ids, tone } = POOL[cat];
  return { id: ids[index % ids.length], tone };
}

export function photoUrl(photo: Photo, width: number, height: number): string {
  return `https://images.pexels.com/photos/${photo.id}/pexels-photo-${photo.id}.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=${width}&h=${height}`;
}
