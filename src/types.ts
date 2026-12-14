export type CategoryKey =
  | "biryani"
  | "pizza"
  | "thali"
  | "kebab"
  | "momos"
  | "chaat"
  | "dessert"
  | "dosa"
  | "curry"
  | "burger"
  | "roll"
  | "chai"
  | "noodles"
  | "pasta"
  | "lassi"
  | "chole";

export interface Photo {
  id: number;
  /** Dominant-colour placeholder shown until the image decodes */
  tone: string;
  /** Optional direct URL when loaded from the central backend / Supabase Storage */
  url?: string;
}

export interface Category {
  key: CategoryKey;
  label: string;
  photo: Photo;
}

export interface City {
  name: string;
  areas: string[];
}

export interface OptionItem {
  id: string;
  name: string;
  price: number;
}

export interface OptionGroup {
  id: string;
  name: string;
  type: "single" | "multi";
  required?: boolean;
  options: OptionItem[];
}

export type CustomKey = "biryani" | "pizza" | "meal" | "momos" | "drink" | "dessert" | "roll" | "burger";

export interface Dish {
  id: string;
  name: string;
  desc: string;
  price: number;
  veg: boolean;
  cat: CategoryKey;
  section: string;
  photo?: Photo;
  bestseller?: boolean;
  spicy?: 1 | 2 | 3;
  custom?: CustomKey;
}

export interface MenuDish extends Omit<Dish, "custom"> {
  restaurantId: string;
  groups?: OptionGroup[];
  soldOut?: boolean;
  manualStatus?: string;
  backendProductId?: string;
  variantId?: string;
}

export interface MenuSection {
  id: string;
  name: string;
  dishes: MenuDish[];
}

export interface Coupon {
  code: string;
  title: string;
  shortLabel: string;
  desc: string;
  kind: "percent" | "flat" | "delivery";
  value: number;
  cap?: number;
  min: number;
  tint: "haldi" | "gulabi" | "pudina" | "ink";
}

export interface Restaurant {
  id: string;
  name: string;
  cats: CategoryKey[];
  pureVeg: boolean;
  rating: number;
  ratingCount: string;
  eta: number;
  costForTwo: number;
  deliveryFee: number;
  offers: string[];
  cover: Photo;
  priceFactor: number;
}

export interface CartLine {
  key: string;
  dishId: string;
  restaurantId: string;
  name: string;
  veg: boolean;
  unitPrice: number;
  qty: number;
  optionsLabel: string;
  photo?: Photo;
  backendProductId?: string;
  variantId?: string;
  addonIds?: string[];
}

export interface Bill {
  itemTotal: number;
  delivery: number;
  taxes: number;
  discount: number;
  total: number;
  couponCode?: string;
}

export interface Address {
  id: string;
  label: "Home" | "Work" | "Other";
  name: string;
  phone: string;
  line1: string;
  area: string;
  city: string;
  pincode: string;
}

export interface Order {
  id: string;
  backendOrderUuid?: string;
  backendStatus?: string;
  restaurantId: string;
  restaurantName: string;
  restaurantPhoto: Photo;
  items: CartLine[];
  bill: Bill;
  placedAt: number;
  etaMin: number;
  address: Address;
  payment: string;
  slot: string;
  instructions: string;
}
