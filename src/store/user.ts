import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Address, Order } from "@/types";
import { DEFAULT_CITY } from "@/data/cities";
import {
  createCustomerAddress,
  deleteCustomerAddress,
  fetchCustomerAddresses,
  fetchCustomerMe,
  fetchMyOrders,
  updateCustomerMe,
} from "@/lib/api";

interface UserState {
  loggedIn: boolean;
  accessToken: string | null;
  customerId: string | null;
  phone: string;
  name: string;
  city: string;
  addresses: Address[];
  selectedAddressId: string | null;
  favorites: string[];
  orders: Order[];
  hydrating: boolean;
  setCity: (city: string) => void;
  setSession: (payload: { accessToken: string; phone: string; name?: string; customerId?: string | null }) => void;
  hydrateAccount: () => Promise<void>;
  logout: () => void;
  rename: (name: string) => Promise<void>;
  addAddress: (address: Omit<Address, "id">) => Promise<Address | null>;
  removeAddress: (id: string) => Promise<void>;
  selectAddress: (id: string) => void;
  toggleFavorite: (restaurantId: string) => void;
  addOrder: (order: Order) => void;
  upsertOrder: (order: Order) => void;
  refreshOrders: () => Promise<void>;
}

export const useUser = create<UserState>()(
  persist(
    (set, get) => ({
      loggedIn: false,
      accessToken: null,
      customerId: null,
      phone: "",
      name: "",
      city: DEFAULT_CITY,
      addresses: [],
      selectedAddressId: null,
      favorites: [],
      orders: [],
      hydrating: false,
      setCity: (city) => set({ city }),
      setSession: ({ accessToken, phone, name, customerId }) => {
        set({
          loggedIn: true,
          accessToken,
          phone,
          name: name || get().name || "Customer",
          customerId: customerId ?? get().customerId,
        });
      },
      hydrateAccount: async () => {
        const token = get().accessToken;
        if (!token) return;
        set({ hydrating: true });
        try {
          const [me, addresses, orders] = await Promise.allSettled([
            fetchCustomerMe(token),
            fetchCustomerAddresses(token),
            fetchMyOrders(token),
          ]);
          const nextName =
            me.status === "fulfilled" && me.value.customer?.full_name
              ? me.value.customer.full_name
              : get().name;
          const nextAddresses = addresses.status === "fulfilled" ? addresses.value : get().addresses;
          const nextOrders = orders.status === "fulfilled" ? orders.value : get().orders;
          set({
            name: nextName || "Customer",
            customerId: me.status === "fulfilled" ? me.value.customer?.id ?? get().customerId : get().customerId,
            addresses: nextAddresses,
            selectedAddressId: nextAddresses.some((a) => a.id === get().selectedAddressId)
              ? get().selectedAddressId
              : nextAddresses[0]?.id ?? null,
            orders: nextOrders,
          });
        } finally {
          set({ hydrating: false });
        }
      },
      logout: () =>
        set({
          loggedIn: false,
          accessToken: null,
          customerId: null,
          phone: "",
          addresses: [],
          selectedAddressId: null,
          orders: [],
        }),
      rename: async (name) => {
        set({ name });
        const token = get().accessToken;
        if (token) {
          await updateCustomerMe(token, { fullName: name });
        }
      },
      addAddress: async (address) => {
        const token = get().accessToken;
        if (!token) return null;
        const created = await createCustomerAddress(token, address);
        set((s) => ({
          addresses: [created, ...s.addresses],
          selectedAddressId: created.id,
        }));
        return created;
      },
      removeAddress: async (id) => {
        const token = get().accessToken;
        if (token) {
          await deleteCustomerAddress(token, id);
        }
        set((s) => {
          const addresses = s.addresses.filter((a) => a.id !== id);
          return {
            addresses,
            selectedAddressId: s.selectedAddressId === id ? addresses[0]?.id ?? null : s.selectedAddressId,
          };
        });
      },
      selectAddress: (selectedAddressId) => set({ selectedAddressId }),
      toggleFavorite: (id) =>
        set((s) => ({
          favorites: s.favorites.includes(id) ? s.favorites.filter((f) => f !== id) : [...s.favorites, id],
        })),
      addOrder: (order) => set((s) => ({ orders: [order, ...s.orders.filter((o) => o.id !== order.id)] })),
      upsertOrder: (order) =>
        set((s) => {
          const exists = s.orders.some((o) => o.id === order.id);
          return {
            orders: exists ? s.orders.map((o) => (o.id === order.id ? order : o)) : [order, ...s.orders],
          };
        }),
      refreshOrders: async () => {
        const token = get().accessToken;
        if (!token) return;
        const orders = await fetchMyOrders(token);
        set({ orders });
      },
    }),
    { name: "craveit-user" }
  )
);
