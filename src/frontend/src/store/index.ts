import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Language, LocalCartItem, Theme, UserSession } from "../types";
import type { ProductId } from "../types";

// ────────────────────────────────
// Cart Store
// ────────────────────────────────
interface CartState {
  items: LocalCartItem[];
  isOpen: boolean;
  cartId: string;
  addItem: (item: LocalCartItem) => void;
  removeItem: (productId: bigint, variantId?: bigint) => void;
  updateQty: (
    productId: bigint,
    variantId: bigint | undefined,
    qty: number,
  ) => void;
  clearCart: () => void;
  openCart: () => void;
  closeCart: () => void;
  total: () => number;
  itemCount: () => number;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,
      cartId: `cart_${Math.random().toString(36).slice(2)}`,

      addItem: (newItem) =>
        set((state) => {
          const existing = state.items.find(
            (i) =>
              i.productId === newItem.productId &&
              i.variantId === newItem.variantId,
          );
          if (existing) {
            return {
              items: state.items.map((i) =>
                i.productId === newItem.productId &&
                i.variantId === newItem.variantId
                  ? { ...i, quantity: i.quantity + newItem.quantity }
                  : i,
              ),
            };
          }
          return { items: [...state.items, newItem] };
        }),

      removeItem: (productId, variantId) =>
        set((state) => ({
          items: state.items.filter(
            (i) => !(i.productId === productId && i.variantId === variantId),
          ),
        })),

      updateQty: (productId, variantId, qty) =>
        set((state) => ({
          items:
            qty <= 0
              ? state.items.filter(
                  (i) =>
                    !(i.productId === productId && i.variantId === variantId),
                )
              : state.items.map((i) =>
                  i.productId === productId && i.variantId === variantId
                    ? { ...i, quantity: qty }
                    : i,
                ),
        })),

      clearCart: () => set({ items: [] }),
      openCart: () => set({ isOpen: true }),
      closeCart: () => set({ isOpen: false }),

      total: () =>
        get().items.reduce((sum, i) => sum + i.unitPrice * i.quantity, 0),
      itemCount: () => get().items.reduce((sum, i) => sum + i.quantity, 0),
    }),
    { name: "paktrendz-cart" },
  ),
);

// ────────────────────────────────
// Wishlist Store
// ────────────────────────────────
interface WishlistState {
  ids: bigint[];
  toggle: (id: ProductId) => void;
  has: (id: ProductId) => boolean;
  clear: () => void;
}

export const useWishlistStore = create<WishlistState>()(
  persist(
    (set, get) => ({
      ids: [],
      toggle: (id) =>
        set((state) => ({
          ids: state.ids.includes(id)
            ? state.ids.filter((i) => i !== id)
            : [...state.ids, id],
        })),
      has: (id) => get().ids.includes(id),
      clear: () => set({ ids: [] }),
    }),
    {
      name: "paktrendz-wishlist",
      // BigInt serialization fix
      storage: {
        getItem: (name) => {
          const str = localStorage.getItem(name);
          if (!str) return null;
          return JSON.parse(str, (_, v) =>
            typeof v === "string" && /^\d+n$/.test(v)
              ? BigInt(v.slice(0, -1))
              : v,
          );
        },
        setItem: (name, value) =>
          localStorage.setItem(
            name,
            JSON.stringify(value, (_, v) =>
              typeof v === "bigint" ? `${v}n` : v,
            ),
          ),
        removeItem: (name) => localStorage.removeItem(name),
      },
    },
  ),
);

// ────────────────────────────────
// Language Store
// ────────────────────────────────
interface LangState {
  language: Language;
  setLanguage: (lang: Language) => void;
}

export const useLangStore = create<LangState>()(
  persist(
    (set) => ({
      language: "en",
      setLanguage: (language) => {
        set({ language });
        document.documentElement.dir = language === "ur" ? "rtl" : "ltr";
        document.documentElement.lang = language;
      },
    }),
    { name: "paktrendz-lang" },
  ),
);

// ────────────────────────────────
// Theme Store
// ────────────────────────────────
interface ThemeState {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  toggle: () => void;
}

export const useThemeStore = create<ThemeState>()(
  persist(
    (set, get) => ({
      theme: "light",
      setTheme: (theme) => {
        set({ theme });
        document.documentElement.classList.toggle("dark", theme === "dark");
      },
      toggle: () => {
        const next = get().theme === "light" ? "dark" : "light";
        set({ theme: next });
        document.documentElement.classList.toggle("dark", next === "dark");
      },
    }),
    { name: "paktrendz-theme" },
  ),
);

// ────────────────────────────────
// Auth Store
// ────────────────────────────────
interface AuthState {
  user: UserSession | null;
  token: string | null;
  isLoggedIn: boolean;
  setUser: (user: UserSession, token: string) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      isLoggedIn: false,
      setUser: (user, token) => set({ user, token, isLoggedIn: true }),
      logout: () => set({ user: null, token: null, isLoggedIn: false }),
    }),
    { name: "paktrendz-auth" },
  ),
);
