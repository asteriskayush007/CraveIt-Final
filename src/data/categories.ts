import type { Category } from "@/types";
import { photoOf } from "./images";

export const categories: Category[] = [
  { key: "biryani", label: "Biryani", photo: photoOf("biryani", 1) },
  { key: "pizza", label: "Pizza", photo: photoOf("pizza", 0) },
  { key: "thali", label: "Thali", photo: photoOf("thali", 0) },
  { key: "kebab", label: "Kebabs", photo: photoOf("kebab", 1) },
  { key: "momos", label: "Momos", photo: photoOf("momos", 0) },
  { key: "chaat", label: "Chaat", photo: photoOf("chaat", 1) },
  { key: "dessert", label: "Mithai & Desserts", photo: photoOf("dessert", 0) },
  { key: "dosa", label: "Dosa", photo: photoOf("dosa", 0) },
  { key: "curry", label: "Curry & Naan", photo: photoOf("curry", 0) },
  { key: "burger", label: "Burgers", photo: photoOf("burger", 1) },
  { key: "roll", label: "Rolls", photo: photoOf("roll", 0) },
  { key: "chai", label: "Chai", photo: photoOf("chai", 0) },
  { key: "noodles", label: "Noodles", photo: photoOf("noodles", 0) },
  { key: "pasta", label: "Pasta", photo: photoOf("pasta", 0) },
  { key: "lassi", label: "Lassi & Shakes", photo: photoOf("lassi", 0) },
  { key: "chole", label: "Chole Bhature", photo: photoOf("chole", 0) },
];
