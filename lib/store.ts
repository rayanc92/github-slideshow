"use client";
import { create } from "zustand";
import { persist } from "zustand/middleware";

export type CartItem = { slug: string; name: string; price: number; image: string; qty: number; size?: string };
export type Order = { id: string; date: string; items: CartItem[]; total: number; city: string; payment: string; status: string; consent?: { timestamp: string; version: string }; address?: string; deliveryMode?: string; discount?: number };
export type Booking = { name: string; phone: string; store: string; date: string; time: string; interest: string };

type State = {
  cart: CartItem[];
  wishlist: string[];
  compare: string[];
  dark: boolean;
  toast: string | null;
  cartOpen: boolean;
  promo: string | null;
  orders: Order[];
  bookings: Booking[];
  recentlyViewed: string[];
  addToCart: (item: CartItem) => void;
  removeFromCart: (slug: string, size?: string) => void;
  updateQty: (slug: string, qty: number, size?: string) => void;
  clearCart: () => void;
  toggleWishlist: (slug: string) => void;
  toggleCompare: (slug: string) => void;
  setDark: (v: boolean) => void;
  showToast: (msg: string) => void;
  setCartOpen: (v: boolean) => void;
  setPromo: (v: string | null) => void;
  addOrder: (o: Order) => void;
  addBooking: (b: Booking) => void;
  pushViewed: (slug: string) => void;
};

export const useStore = create<State>()(
  persist(
    (set) => ({
      cart: [],
      wishlist: [],
      compare: [],
      dark: false,
      toast: null,
      cartOpen: false,
      promo: null,
      orders: [],
      bookings: [],
      recentlyViewed: [],
      addToCart: (item) =>
        set((s) => {
          const ex = s.cart.find((c) => c.slug === item.slug && c.size === item.size);
          const cart = ex
            ? s.cart.map((c) => (c.slug === item.slug && c.size === item.size ? { ...c, qty: Math.min(20,c.qty + item.qty) } : c))
            : [...s.cart, item];
          return { cart, toast: "Ajouté au panier" };
        }),
      removeFromCart: (slug, size) => set((s) => ({ cart: s.cart.filter((c) => !(c.slug === slug && c.size === size)) })),
      updateQty: (slug, qty, size) =>
        set((s) => ({ cart: s.cart.map((c) => (c.slug === slug && c.size === size ? { ...c, qty: Math.max(1,Math.min(20,Math.floor(qty)||1)) } : c)) })),
      clearCart: () => set({ cart: [], promo: null }),
      toggleWishlist: (slug) =>
        set((s) => ({
          wishlist: s.wishlist.includes(slug) ? s.wishlist.filter((x) => x !== slug) : [...s.wishlist, slug],
          toast: s.wishlist.includes(slug) ? "Retiré des favoris" : "Ajouté aux favoris",
        })),
      toggleCompare: (slug) =>
        set((s) => {
          if (s.compare.includes(slug)) return { compare: s.compare.filter((x) => x !== slug) };
          if (s.compare.length >= 3) return { toast: "Maximum 3 produits à comparer" };
          return { compare: [...s.compare, slug], toast: "Ajouté à la comparaison" };
        }),
      setDark: (v) => set({ dark: v }),
      showToast: (msg) => set({ toast: msg }),
      setCartOpen: (v) => set({ cartOpen: v }),
      setPromo: (v) => set({ promo: v }),
      addOrder: (o) => set((s) => ({ orders: [o, ...s.orders] })),
      addBooking: (b) => set((s) => ({ bookings: [b, ...s.bookings] })),
      pushViewed: (slug) =>
        set((s) => ({ recentlyViewed: [slug, ...s.recentlyViewed.filter((x) => x !== slug)].slice(0, 8) })),
    }),
    { name: "istikbal-store", skipHydration: true, version: 2, migrate: (persisted: unknown) => { const old = persisted as Partial<State>; return {...old, cart: [] as CartItem[]}; }, partialize: (s) => ({cart:s.cart,wishlist:s.wishlist,compare:s.compare,dark:s.dark,promo:s.promo,orders:s.orders,bookings:s.bookings,recentlyViewed:s.recentlyViewed}) }
  )
);
