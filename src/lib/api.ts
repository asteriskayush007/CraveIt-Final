import type { Address, Bill, CartLine, Category, CategoryKey, Coupon, MenuDish, MenuSection, OptionGroup, Order, Restaurant } from "@/types";
import { categories as staticCategories } from "@/data/categories";
import { coupons as staticCoupons } from "@/data/offers";
import { buildMenu, restaurantById as staticRestaurantById, restaurants as staticRestaurants } from "@/data/restaurants";

const env = (import.meta as unknown as { env?: Record<string, unknown> }).env ?? {};
const strEnv = (key: string) => (typeof env[key] === "string" ? String(env[key]).trim() : "");

export const CRAVEIT_BRAND_SLUG = strEnv("VITE_BRAND_SLUG") || "crave-it";
const CENTRAL_PROD_BACKEND_URL = "https://biryani-heritage-takeaway-website.onrender.com";
export const BACKEND_URL =
  strEnv("VITE_BACKEND_URL").replace(/\/+$/, "") ||
  (env.PROD ? CENTRAL_PROD_BACKEND_URL : "http://localhost:5001");

export type SortKey = "relevance" | "rating" | "time" | "cost";
export type PriceBand = "low" | "mid" | "high" | null;

export interface ListParams {
  cat?: CategoryKey | null;
  veg?: boolean;
  rating4?: boolean;
  fast?: boolean;
  offers?: boolean;
  price?: PriceBand;
  sort?: SortKey;
}

export interface BrandPaymentConfig {
  publicKeyId: string | null;
  codEnabled: boolean;
  upiEnabled: boolean;
  cardEnabled: boolean;
}

export interface BrandOutlet {
  id: string;
  name: string;
  code?: string;
  slug?: string;
  city?: string | null;
  address_line?: string | null;
  is_active?: boolean;
}

interface BackendProduct {
  id: string;
  category_id?: string | null;
  name: string;
  slug?: string;
  description?: string | null;
  image_url?: string | null;
  price_paise: number;
  is_veg?: boolean;
  is_bestseller?: boolean;
  is_available?: boolean;
  manual_status?: string | null;
  variants?: Array<{ id: string; name: string; label?: string; price_paise: number; is_available?: boolean }>;
  addon_group_ids?: string[];
}

interface BackendCategory {
  id: string;
  name: string;
  slug?: string;
}

interface BackendAddonGroup {
  id: string;
  name: string;
  min_select?: number;
  max_select?: number;
}

interface BackendAddon {
  id: string;
  group_id: string;
  name: string;
  price_paise: number;
  is_available?: boolean;
}

interface BackendOffer {
  id: string;
  internal_code?: string | null;
  code?: string | null;
  name?: string;
  description?: string | null;
  discount_type?: string;
  discount_kind?: string;
  discount_value?: number | null;
  percentage_value?: number | null;
  flat_amount_paise?: number | null;
  product_discount_paise?: number | null;
  bogo_buy_qty?: number | null;
  bogo_get_qty?: number | null;
  max_discount_cap_paise?: number | null;
  max_discount_paise?: number | null;
  min_order_paise?: number | null;
  end_date?: string | null;
}

export interface QuoteResult {
  brandId?: string;
  brandSlug?: string;
  outletId?: string;
  subtotalPaise: number;
  taxPaise: number;
  deliveryChargePaise: number;
  discountPaise: number;
  totalPaise: number;
  appliedOffer?: { code?: string; internal_code?: string; name?: string; discountPaise: number } | null;
}

interface BootstrapSnapshot {
  fetchedAt: number;
  outlets: BrandOutlet[];
  defaultOutletId: string | null;
  payment: BrandPaymentConfig;
  categories: BackendCategory[];
  products: BackendProduct[];
  addonGroups: BackendAddonGroup[];
  addons: BackendAddon[];
  restaurants: Restaurant[];
  menuByRestaurant: Record<string, MenuSection[]>;
}

let cachedSnapshot: BootstrapSnapshot | null = null;
let inflightSnapshot: Promise<BootstrapSnapshot> | null = null;
let cachedCoupons: Coupon[] = [...staticCoupons];

const normalize = (value: string) => value.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();

export function normalizeIndianPhone(raw: string): string {
  const digits = String(raw || "").replace(/\D/g, "");
  if (digits.length === 10) return `+91${digits}`;
  if (digits.length === 12 && digits.startsWith("91")) return `+${digits}`;
  if (raw.startsWith("+")) return raw;
  return `+91${digits}`;
}

async function apiFetch<T>(path: string, init: RequestInit = {}, token?: string | null): Promise<T> {
  const headers = new Headers(init.headers);
  if (!headers.has("Content-Type") && init.body) {
    headers.set("Content-Type", "application/json");
  }
  if (token) {
    headers.set("Authorization", `Bearer ${token}`);
  }
  const res = await fetch(`${BACKEND_URL}${path}`, { ...init, headers });
  const text = await res.text();
  let json: Record<string, unknown> | null = null;
  try {
    json = text ? (JSON.parse(text) as Record<string, unknown>) : null;
  } catch {
    json = null;
  }

  if (!res.ok || (json && json.success === false)) {
    const errField = json?.error;
    const errMsg =
      typeof errField === "string"
        ? errField
        : errField && typeof errField === "object" && "message" in errField
          ? String((errField as { message?: string }).message)
          : (json?.message as string) || `Request failed (${res.status})`;
    throw new Error(errMsg);
  }

  if (json && "data" in json) {
    return json.data as T;
  }
  return json as T;
}

function guessCategoryKey(name: string): CategoryKey {
  const n = name.toLowerCase();
  if (n.includes("biryani")) return "biryani";
  if (n.includes("pizza")) return "pizza";
  if (n.includes("thali")) return "thali";
  if (n.includes("kebab") || n.includes("tikka") || n.includes("tandoor")) return "kebab";
  if (n.includes("momo")) return "momos";
  if (n.includes("chaat") || n.includes("golgappa")) return "chaat";
  if (n.includes("dessert") || n.includes("sweet") || n.includes("gulab") || n.includes("halwa")) return "dessert";
  if (n.includes("dosa") || n.includes("idli")) return "dosa";
  if (n.includes("burger")) return "burger";
  if (n.includes("roll") || n.includes("kathi")) return "roll";
  if (n.includes("chai") || n.includes("coffee")) return "chai";
  if (n.includes("noodle") || n.includes("chow")) return "noodles";
  if (n.includes("pasta")) return "pasta";
  if (n.includes("lassi") || n.includes("shake") || n.includes("drink")) return "lassi";
  if (n.includes("chole") || n.includes("bhature")) return "chole";
  return "curry";
}

function buildOptionGroups(product: BackendProduct, addonGroups: BackendAddonGroup[], addons: BackendAddon[]): OptionGroup[] | undefined {
  const groups: OptionGroup[] = [];
  if (Array.isArray(product.variants) && product.variants.length > 0) {
    groups.push({
      id: "variant",
      name: "Portion / Variant",
      type: "single",
      required: true,
      options: product.variants.map((v) => ({
        id: v.id,
        name: v.label || v.name,
        price: Math.max(0, Math.round((v.price_paise - product.price_paise) / 100)),
      })),
    });
  }

  const groupIds = Array.isArray(product.addon_group_ids) ? product.addon_group_ids : [];
  for (const gid of groupIds) {
    const grp = addonGroups.find((g) => g.id === gid);
    const items = addons.filter((a) => a.group_id === gid && a.is_available !== false);
    if (!grp || items.length === 0) continue;
    groups.push({
      id: grp.id,
      name: grp.name,
      type: (grp.max_select ?? 5) === 1 ? "single" : "multi",
      required: (grp.min_select ?? 0) > 0,
      options: items.map((a) => ({
        id: a.id,
        name: a.name,
        price: Math.round(a.price_paise / 100),
      })),
    });
  }

  return groups.length ? groups : undefined;
}

function mapProductToDish(
  product: BackendProduct,
  restaurantId: string,
  sectionName: string,
  catKey: CategoryKey,
  addonGroups: BackendAddonGroup[],
  addons: BackendAddon[]
): MenuDish {
  const isSoldOut = product.is_available === false || product.manual_status === "sold_out";
  return {
    id: `${restaurantId}__${product.id}`,
    backendProductId: product.id,
    variantId: product.variants?.[0]?.id,
    restaurantId,
    name: product.name,
    desc: product.description || `${sectionName} specialty freshly prepared in our kitchen.`,
    price: Math.round(Number(product.price_paise || 0) / 100),
    veg: product.is_veg !== false,
    cat: catKey,
    section: sectionName,
    photo: {
      id: (Math.abs(product.name.split("").reduce((a, c) => a + c.charCodeAt(0), 0)) % 9000000) + 1000000,
      tone: "#F6E7D1",
      url: product.image_url || undefined,
    },
    bestseller: Boolean(product.is_bestseller),
    soldOut: isSoldOut,
    manualStatus: product.manual_status || (isSoldOut ? "sold_out" : "in_stock"),
    groups: buildOptionGroups(product, addonGroups, addons),
  };
}

async function ensureBootstrap(force = false): Promise<BootstrapSnapshot> {
  if (!force && cachedSnapshot && Date.now() - cachedSnapshot.fetchedAt < 30000) {
    return cachedSnapshot;
  }
  if (!force && inflightSnapshot) {
    return inflightSnapshot;
  }

  inflightSnapshot = (async () => {
    try {
      const cfg = await apiFetch<{
        outlets?: BrandOutlet[];
        payment?: { publicKeyId?: string | null; codEnabled?: boolean; upiEnabled?: boolean; cardEnabled?: boolean };
      }>(`/api/v1/brands/${CRAVEIT_BRAND_SLUG}/config`);

      const outlets = Array.isArray(cfg.outlets) ? cfg.outlets : [];
      const defaultOutletId = outlets[0]?.id ?? null;
      const menuQuery = defaultOutletId ? `?outletId=${encodeURIComponent(defaultOutletId)}` : "";
      const menuPayload = await apiFetch<{
        categories?: BackendCategory[];
        products?: BackendProduct[];
        addonGroups?: BackendAddonGroup[];
        addons?: BackendAddon[];
      }>(`/api/v1/brands/${CRAVEIT_BRAND_SLUG}/menu${menuQuery}`);

      const products = Array.isArray(menuPayload.products) ? menuPayload.products : [];
      const categories = Array.isArray(menuPayload.categories) ? menuPayload.categories : [];
      const addonGroups = Array.isArray(menuPayload.addonGroups) ? menuPayload.addonGroups : [];
      const addons = Array.isArray(menuPayload.addons) ? menuPayload.addons : [];

      const byName = new Map<string, BackendProduct>();
      for (const p of products) {
        byName.set(normalize(p.name), p);
      }

      const menuByRestaurant: Record<string, MenuSection[]> = {};
      const liveRestaurants: Restaurant[] = [];

      if (outlets.length > 0 && products.length > 0) {
        for (const outlet of outlets) {
          const rid = outlet.slug || outlet.code || outlet.id;
          const catMap = new Map<string, MenuDish[]>();
          const derivedCats = new Set<CategoryKey>();
          for (const p of products) {
            const catObj = categories.find((c) => c.id === p.category_id);
            const secName = catObj?.name || "Crave It Specials";
            const catKey = guessCategoryKey(secName + " " + p.name);
            derivedCats.add(catKey);
            const dish = mapProductToDish(p, rid, secName, catKey, addonGroups, addons);
            if (!catMap.has(secName)) catMap.set(secName, []);
            catMap.get(secName)!.push(dish);
          }

          menuByRestaurant[rid] = Array.from(catMap.entries()).map(([name, dishes]) => ({
            id: name.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
            name,
            dishes,
          }));

          liveRestaurants.push({
            id: rid,
            name: outlet.name || "Crave It Kitchen",
            cats: Array.from(derivedCats),
            pureVeg: products.every((p) => p.is_veg !== false),
            rating: 4.7,
            ratingCount: "1.2K",
            eta: 28,
            costForTwo: 400,
            deliveryFee: 20,
            offers: cachedCoupons.map((c) => c.code),
            cover: { id: 1640777, tone: "#FBE5C8", url: products.find((p) => p.image_url)?.image_url || undefined },
            priceFactor: 1,
          });
        }
      }

      for (const r of staticRestaurants) {
        const built = buildMenu(r);
        menuByRestaurant[r.id] = built.map((sec) => ({
          ...sec,
          dishes: sec.dishes.map((d) => {
            const match = byName.get(normalize(d.name));
            if (!match) return d;
            return {
              ...d,
              backendProductId: match.id,
              variantId: match.variants?.[0]?.id,
              price: Math.round(Number(match.price_paise || 0) / 100),
              soldOut: match.is_available === false || match.manual_status === "sold_out",
              manualStatus:
                match.manual_status ||
                (match.is_available === false || match.manual_status === "sold_out"
                  ? "sold_out"
                  : "in_stock"),
              photo: match.image_url ? { ...(d.photo ?? { id: 1, tone: "#F6E7D1" }), url: match.image_url } : d.photo,
              groups: buildOptionGroups(match, addonGroups, addons) ?? d.groups,
            };
          }),
        }));
      }

      const snapshot: BootstrapSnapshot = {
        fetchedAt: Date.now(),
        outlets,
        defaultOutletId,
        payment: {
          publicKeyId: cfg.payment?.publicKeyId ?? (env.VITE_RAZORPAY_KEY_ID || null),
          codEnabled: cfg.payment?.codEnabled ?? true,
          upiEnabled: cfg.payment?.upiEnabled ?? true,
          cardEnabled: cfg.payment?.cardEnabled ?? true,
        },
        categories,
        products,
        addonGroups,
        addons,
        restaurants: [...liveRestaurants, ...staticRestaurants],
        menuByRestaurant,
      };
      cachedSnapshot = snapshot;
      return snapshot;
    } catch {
      const fallbackMenus: Record<string, MenuSection[]> = {};
      for (const r of staticRestaurants) {
        fallbackMenus[r.id] = buildMenu(r);
      }
      const fallback: BootstrapSnapshot = {
        fetchedAt: Date.now(),
        outlets: [],
        defaultOutletId: null,
        payment: {
          publicKeyId: env.VITE_RAZORPAY_KEY_ID || null,
          codEnabled: true,
          upiEnabled: true,
          cardEnabled: true,
        },
        categories: [],
        products: [],
        addonGroups: [],
        addons: [],
        restaurants: staticRestaurants,
        menuByRestaurant: fallbackMenus,
      };
      cachedSnapshot = fallback;
      return fallback;
    } finally {
      inflightSnapshot = null;
    }
  })();

  return inflightSnapshot;
}

export function resolveRestaurantSync(id: string): Restaurant | undefined {
  return cachedSnapshot?.restaurants.find((r) => r.id === id) ?? staticRestaurantById(id);
}

export function getDefaultOutletId(): string | null {
  return cachedSnapshot?.defaultOutletId ?? null;
}

export function getPaymentSettings(): BrandPaymentConfig {
  return (
    cachedSnapshot?.payment ?? {
      publicKeyId: env.VITE_RAZORPAY_KEY_ID || null,
      codEnabled: true,
      upiEnabled: true,
      cardEnabled: true,
    }
  );
}

export function getCachedCoupons(): Coupon[] {
  return cachedCoupons;
}

export function getCachedCouponByCode(code: string): Coupon | undefined {
  const norm = code.trim().toUpperCase();
  return cachedCoupons.find((c) => c.code === norm);
}

export async function getCategories(): Promise<Category[]> {
  return staticCategories;
}

let cachedLiveOffers: Coupon[] = [];
const liveOfferListeners = new Set<() => void>();

export function subscribeLiveOffers(listener: () => void): () => void {
  liveOfferListeners.add(listener);
  return () => {
    liveOfferListeners.delete(listener);
  };
}

export function getLiveCoupons(): Coupon[] {
  return cachedLiveOffers;
}

function mapOfferToCoupon(offer: BackendOffer, index: number): Coupon {
  const tints: Coupon["tint"][] = ["haldi", "gulabi", "pudina", "ink"];
  const discountType = (offer.discount_kind || offer.discount_type || "percentage").toLowerCase();
  const minRupees = offer.min_order_paise ? Math.round(offer.min_order_paise / 100) : 0;
  const rawCapPaise = offer.max_discount_cap_paise ?? offer.max_discount_paise;
  const capRupees = rawCapPaise ? Math.round(rawCapPaise / 100) : undefined;
  const pctVal = Number(offer.percentage_value ?? offer.discount_value ?? 0);
  const flatRupees =
    offer.flat_amount_paise != null
      ? Math.round(Number(offer.flat_amount_paise) / 100)
      : offer.product_discount_paise != null
      ? Math.round(Number(offer.product_discount_paise) / 100)
      : Number(offer.discount_value ?? 0);
  const couponCode = (offer.internal_code || offer.code || offer.name || "CRAVE").trim().toUpperCase();

  let kind: Coupon["kind"] = "flat";
  let value = flatRupees;
  let shortLabel = `Save ₹${Math.round(flatRupees)}`;
  if (discountType.includes("percent")) {
    kind = "percent";
    value = pctVal;
    shortLabel = `${Math.round(pctVal)}% OFF${capRupees ? ` up to ₹${capRupees}` : ""}`;
  } else if (discountType.includes("bogo")) {
    kind = "flat";
    value = 0;
    shortLabel = `Buy ${offer.bogo_buy_qty || 1} Get ${offer.bogo_get_qty || 1} Free`;
  } else if (discountType.includes("free") || discountType.includes("delivery")) {
    kind = "delivery";
    value = 0;
    shortLabel = "Free delivery";
  } else {
    kind = "flat";
    value = flatRupees > 1000 && offer.flat_amount_paise == null ? Math.round(flatRupees / 100) : flatRupees;
    shortLabel = `Flat ₹${Math.round(value)} OFF`;
  }

  return {
    code: couponCode,
    title: offer.name || "Crave It Deal",
    shortLabel,
    desc: offer.description || (minRupees > 0 ? `On orders above ₹${minRupees}` : "Applicable at checkout"),
    kind,
    value,
    cap: capRupees,
    min: minRupees,
    tint: tints[index % tints.length],
  };
}

export async function getOffers(): Promise<Coupon[]> {
  try {
    const snap = await ensureBootstrap();
    const outletQ = snap.defaultOutletId ? `&outletId=${encodeURIComponent(snap.defaultOutletId)}` : "";
    const offers = await apiFetch<BackendOffer[]>(
      `/api/v1/offers/applicable?brandSlug=${encodeURIComponent(CRAVEIT_BRAND_SLUG)}${outletQ}`
    );
    const list = Array.isArray(offers) ? offers : [];
    const mapped = list.filter((o) => Boolean(o.internal_code || o.code || o.name)).map(mapOfferToCoupon);
    cachedLiveOffers = mapped;
    liveOfferListeners.forEach((fn) => fn());
    if (mapped.length > 0 || snap.outlets.length > 0) {
      cachedCoupons = mapped.length > 0 ? mapped : [...staticCoupons];
      return mapped.length > 0 ? mapped : cachedCoupons;
    }
  } catch {
    // Preserve storefront coupons when the central backend / database is unreachable
  }
  cachedCoupons = [...staticCoupons];
  return cachedCoupons;
}

export async function listRestaurants(p: ListParams = {}): Promise<Restaurant[]> {
  const snap = await ensureBootstrap();
  let list = [...snap.restaurants];
  if (p.cat) list = list.filter((r) => r.cats.includes(p.cat!));
  if (p.veg) list = list.filter((r) => r.pureVeg);
  if (p.rating4) list = list.filter((r) => r.rating >= 4);
  if (p.fast) list = list.filter((r) => r.eta <= 25);
  if (p.offers) list = list.filter((r) => r.offers.length > 0);
  if (p.price === "low") list = list.filter((r) => r.costForTwo < 300);
  if (p.price === "mid") list = list.filter((r) => r.costForTwo >= 300 && r.costForTwo <= 600);
  if (p.price === "high") list = list.filter((r) => r.costForTwo > 600);

  if (p.sort === "rating") list.sort((a, b) => b.rating - a.rating);
  else if (p.sort === "time") list.sort((a, b) => a.eta - b.eta);
  else if (p.sort === "cost") list.sort((a, b) => a.costForTwo - b.costForTwo);
  return list;
}

export async function getRestaurant(id: string): Promise<{ restaurant: Restaurant; menu: MenuSection[] }> {
  const snap = await ensureBootstrap(true);
  const r = snap.restaurants.find((x) => x.id === id);
  if (!r) throw new Error("Restaurant not found");
  const menu = snap.menuByRestaurant[r.id] ?? buildMenu(r);
  return { restaurant: r, menu };
}

export async function search(query: string): Promise<{ restaurants: Restaurant[]; dishes: MenuDish[] }> {
  const q = query.trim().toLowerCase();
  if (!q) return { restaurants: [], dishes: [] };
  const snap = await ensureBootstrap();
  const restHits = snap.restaurants.filter((r) => r.name.toLowerCase().includes(q) || r.cats.some((c) => c.includes(q)));
  const dishHits: MenuDish[] = [];
  for (const r of snap.restaurants) {
    const sections = snap.menuByRestaurant[r.id] ?? [];
    for (const sec of sections) {
      for (const d of sec.dishes) {
        if (d.name.toLowerCase().includes(q) || d.desc.toLowerCase().includes(q) || d.cat.includes(q)) {
          if (!dishHits.some((existing) => existing.id === d.id)) {
            dishHits.push(d);
          }
        }
      }
    }
  }
  return { restaurants: restHits, dishes: dishHits.slice(0, 24) };
}

export async function sendOtp(phone: string) {
  if (!/^[6-9]\d{9}$/.test(phone)) throw new Error("10 digit ka sahi Indian mobile number daalo.");
  return apiFetch<{ sent: boolean; phone: string }>(`/api/v1/auth/customer/otp`, {
    method: "POST",
    body: JSON.stringify({ phone: normalizeIndianPhone(phone) }),
  });
}

export async function verifyOtp(phone: string, token: string) {
  if (!/^\d{4,6}$/.test(token.trim())) {
    throw new Error("Sahi verification code daalo.");
  }
  return apiFetch<{
    accessToken: string;
    expiresIn?: number;
    user: { id: string; phone?: string };
    customer?: { id: string; full_name?: string; email?: string; phone?: string } | null;
    loyalty?: { completedInCycle?: number; isNinthOrderFree?: boolean } | null;
  }>(`/api/v1/auth/customer/verify`, {
    method: "POST",
    body: JSON.stringify({ phone: normalizeIndianPhone(phone), token: token.trim() }),
  });
}

export async function registerWithEmail(payload: {
  fullName: string;
  email: string;
  phone: string;
  password: string;
}) {
  return apiFetch<{
    accessToken: string;
    expiresIn?: number;
    user: { id: string; email?: string; phone?: string };
    customer?: { id: string; full_name?: string; email?: string; phone?: string } | null;
    loyalty?: { completedInCycle?: number; isNinthOrderFree?: boolean } | null;
  }>(`/api/v1/auth/customer/register`, {
    method: "POST",
    body: JSON.stringify({
      fullName: payload.fullName.trim(),
      email: payload.email.trim(),
      phone: normalizeIndianPhone(payload.phone),
      password: payload.password,
    }),
  });
}

export async function loginWithEmail(payload: { email: string; password: string }) {
  return apiFetch<{
    accessToken: string;
    expiresIn?: number;
    user: { id: string; email?: string; phone?: string };
    customer?: { id: string; full_name?: string; email?: string; phone?: string } | null;
    loyalty?: { completedInCycle?: number; isNinthOrderFree?: boolean } | null;
  }>(`/api/v1/auth/customer/login`, {
    method: "POST",
    body: JSON.stringify({
      email: payload.email.trim(),
      password: payload.password,
    }),
  });
}

export async function fetchCustomerMe(token: string) {
  return apiFetch<{
    customer: { id: string; full_name?: string; email?: string; phone?: string } | null;
    loyalty?: { completedInCycle?: number; isNinthOrderFree?: boolean } | null;
  }>(`/api/v1/customers/me?brandSlug=${encodeURIComponent(CRAVEIT_BRAND_SLUG)}`, {}, token);
}

export async function updateCustomerMe(token: string, payload: { fullName?: string; email?: string }) {
  return apiFetch<{ id: string; full_name?: string; email?: string }>(
    `/api/v1/customers/me`,
    {
      method: "PATCH",
      body: JSON.stringify(payload),
    },
    token
  );
}

export async function fetchCustomerAddresses(token: string): Promise<Address[]> {
  const rows = await apiFetch<Array<Record<string, unknown>>>(`/api/v1/customers/me/addresses`, {}, token);
  const list = Array.isArray(rows) ? rows : [];
  return list.map((row) => ({
    id: String(row.id),
    label: (["Home", "Work", "Other"].includes(String(row.label)) ? String(row.label) : row.label === "Office" ? "Work" : "Home") as Address["label"],
    name: String(row.recipient_name || "Customer"),
    phone: String(row.recipient_phone || row.phone || "").replace(/^\+91/, ""),
    line1: String(row.address_line || row.address_line_1 || ""),
    area: String(row.area || row.landmark || ""),
    city: String(row.city || "Lucknow"),
    pincode: String(row.pincode || ""),
  }));
}

export async function createCustomerAddress(token: string, address: Omit<Address, "id">): Promise<Address> {
  const row = await apiFetch<Record<string, unknown>>(
    `/api/v1/customers/me/addresses`,
    {
      method: "POST",
      body: JSON.stringify({
        label: address.label === "Work" ? "Office" : address.label,
        recipient_name: address.name,
        recipient_phone: normalizeIndianPhone(address.phone),
        address_line: address.line1,
        area: address.area,
        city: address.city,
        pincode: address.pincode,
      }),
    },
    token
  );
  return {
    id: String(row.id),
    label: address.label,
    name: String(row.recipient_name || address.name),
    phone: String(row.recipient_phone || address.phone).replace(/^\+91/, ""),
    line1: String(row.address_line || address.line1),
    area: String(row.area || address.area),
    city: String(row.city || address.city),
    pincode: String(row.pincode || address.pincode),
  };
}

export async function deleteCustomerAddress(token: string, addressId: string): Promise<void> {
  await apiFetch<{ deleted: boolean }>(`/api/v1/customers/me/addresses/${encodeURIComponent(addressId)}`, { method: "DELETE" }, token);
}

export async function quoteCart(items: CartLine[], couponCode: string | null): Promise<QuoteResult> {
  const snap = await ensureBootstrap();
  if (!snap.defaultOutletId) {
    throw new Error("Kitchen outlet available nahi hai abhi.");
  }
  return apiFetch<QuoteResult>(`/api/v1/cart/quote`, {
    method: "POST",
    body: JSON.stringify({
      brandSlug: CRAVEIT_BRAND_SLUG,
      outletId: snap.defaultOutletId,
      fulfillmentType: "delivery",
      couponCode: couponCode || null,
      items: items.map((line) => ({
        ...(line.backendProductId ? { productId: line.backendProductId } : {}),
        itemName: line.name,
        ...(line.variantId ? { variantId: line.variantId } : {}),
        quantity: line.qty,
        ...(line.addonIds?.length ? { addonIds: line.addonIds } : {}),
      })),
    }),
  });
}

export async function createBackendOrder(
  token: string,
  payload: {
    idempotencyKey: string;
    paymentMethod: "razorpay" | "cod";
    customerName: string;
    customerPhone: string;
    deliveryAddress: Address;
    deliverySlot: string;
    specialInstructions: string;
    couponCode: string | null;
    items: CartLine[];
  }
) {
  const snap = await ensureBootstrap();
  if (!snap.defaultOutletId) {
    throw new Error("No active Crave It outlet is configured on backend.");
  }
  const noteParts = [payload.deliverySlot ? `Slot: ${payload.deliverySlot}` : "", payload.specialInstructions].filter(Boolean);
  return apiFetch<{
    duplicate?: boolean;
    order: {
      id: string;
      order_number: string;
      status: string;
      total_paise: number;
      subtotal_paise: number;
      tax_paise: number;
      delivery_charge_paise: number;
      discount_paise: number;
      placed_at?: string;
      created_at?: string;
    };
    orderToken?: string;
    razorpay?: {
      orderId: string;
      amountPaise: number;
      currency: string;
      keyId: string;
    } | null;
  }>(
    `/api/v1/orders`,
    {
      method: "POST",
      body: JSON.stringify({
        brandSlug: CRAVEIT_BRAND_SLUG,
        outletId: snap.defaultOutletId,
        idempotencyKey: payload.idempotencyKey,
        fulfillmentType: "delivery",
        paymentMethod: payload.paymentMethod,
        customerName: payload.customerName,
        customerPhone: normalizeIndianPhone(payload.customerPhone),
        deliveryAddress: {
          label: payload.deliveryAddress.label,
          recipientName: payload.deliveryAddress.name,
          recipientPhone: payload.deliveryAddress.phone,
          addressLine: payload.deliveryAddress.line1,
          area: payload.deliveryAddress.area,
          city: payload.deliveryAddress.city,
          pincode: payload.deliveryAddress.pincode,
        },
        deliveryInstruction: noteParts.join(" · ") || undefined,
        couponCode: payload.couponCode || null,
        items: payload.items.map((line) => ({
          ...(line.backendProductId ? { productId: line.backendProductId } : {}),
          itemName: line.name,
          ...(line.variantId ? { variantId: line.variantId } : {}),
          quantity: line.qty,
          ...(line.addonIds?.length ? { addonIds: line.addonIds } : {}),
        })),
      }),
    },
    token
  );
}

export async function verifyRazorpayPayment(
  token: string,
  payload: {
    orderId: string;
    razorpay_order_id: string;
    razorpay_payment_id: string;
    razorpay_signature: string;
  }
) {
  return apiFetch<{ alreadyVerified?: boolean; order?: Record<string, unknown> }>(
    `/api/v1/payments/razorpay/verify`,
    {
      method: "POST",
      body: JSON.stringify(payload),
    },
    token
  );
}

function mapBackendOrder(row: Record<string, unknown>): Order {
  const rawItems = Array.isArray(row.order_items)
    ? (row.order_items as Array<Record<string, unknown>>)
    : Array.isArray(row.items)
      ? (row.items as Array<Record<string, unknown>>)
      : [];
  const addrObj = (row.address_snapshot && typeof row.address_snapshot === "object" ? row.address_snapshot : {}) as Record<string, unknown>;
  const outletId = String(row.outlet_id || cachedSnapshot?.restaurants[0]?.id || "crave-it");
  const subtotal = Math.round(Number(row.subtotal_paise || 0) / 100);
  const taxes = Math.round(Number(row.tax_paise || 0) / 100);
  const delivery = Math.round(Number(row.delivery_charge_paise || 0) / 100);
  const discount = Math.round(Number(row.discount_paise || 0) / 100);
  const total = Math.round(Number(row.total_paise || 0) / 100);

  const lines: CartLine[] = rawItems.map((it, idx) => ({
    key: `${String(it.product_id || idx)}_${idx}`,
    dishId: String(it.product_id || `dish-${idx}`),
    backendProductId: it.product_id ? String(it.product_id) : undefined,
    variantId: it.variant_id ? String(it.variant_id) : undefined,
    restaurantId: outletId,
    name: String(it.product_name_snapshot || it.item_name || "Item"),
    veg: true,
    unitPrice: Math.round(Number(it.unit_price_paise || 0) / 100),
    qty: Number(it.quantity || 1),
    optionsLabel: String(it.portion_snapshot || it.variant_name || ""),
  }));

  const bill: Bill = {
    itemTotal: subtotal,
    taxes,
    delivery,
    discount,
    total,
    couponCode: row.coupon_code_snapshot ? String(row.coupon_code_snapshot) : undefined,
  };

  const ts = row.placed_at || row.created_at;
  return {
    id: String(row.order_number || row.id),
    backendOrderUuid: String(row.id),
    backendStatus: String(row.status || "confirmed"),
    restaurantId: outletId,
    restaurantName: "Crave It",
    restaurantPhoto: { id: 1640777, tone: "#FBE5C8" },
    items: lines,
    bill,
    placedAt: ts ? new Date(String(ts)).getTime() : Date.now(),
    etaMin: 30,
    address: {
      id: "addr-order",
      label: (["Home", "Work", "Other"].includes(String(addrObj.label)) ? String(addrObj.label) : "Home") as Address["label"],
      name: String(addrObj.recipientName || addrObj.name || "Customer"),
      phone: String(addrObj.recipientPhone || addrObj.phone || "").replace(/^\+91/, ""),
      line1: String(addrObj.addressLine || addrObj.address_line || "Delivery address"),
      area: String(addrObj.area || ""),
      city: String(addrObj.city || "Lucknow"),
      pincode: String(addrObj.pincode || ""),
    },
    payment: String(row.payment_method || "Razorpay").toUpperCase(),
    slot: String(row.takeaway_slot || "Abhi"),
    instructions: String(row.delivery_instruction || ""),
  };
}

export async function fetchMyOrders(token: string): Promise<Order[]> {
  const rows = await apiFetch<Array<Record<string, unknown>>>(`/api/v1/orders`, {}, token);
  const list = Array.isArray(rows) ? rows : [];
  return list.map(mapBackendOrder);
}

export async function fetchOrderByNumber(orderNumber: string, token?: string | null): Promise<Order | null> {
  const row = await apiFetch<Record<string, unknown>>(`/api/v1/orders/${encodeURIComponent(orderNumber)}`, {}, token);
  if (!row) return null;
  return mapBackendOrder(row);
}

export function loadRazorpayScript(): Promise<boolean> {
  return new Promise((resolve) => {
    if (typeof window === "undefined") return resolve(false);
    if ((window as unknown as { Razorpay?: unknown }).Razorpay) return resolve(true);
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}
