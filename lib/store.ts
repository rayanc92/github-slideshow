"use client";
import { create } from "zustand";
import { persist } from "zustand/middleware";

export type CartItem = { slug: string; name: string; price: number; image: string; qty: number };

type State = {
  cart: CartItem[];
  wishlist: string[];
  compare: string[];
  dark: boolean;
  toast: string | null;
  addToCart: (item: CartItem) => void;
  removeFromCart: (slug: string) => void;
  updateQty: (slug: string, qty: number) => void;
  clearCart: () => void;
  toggleWishlist: (slug: string) => void;
  toggleCompare: (slug: string) => void;
  setDark: (v: boolean) => void;
  showToast: (msg: string) => void;
};

export const useStore = create<State>()(
  persist(
    (set) => ({
      cart: [],
      wishlist: [],
      compare: [],
      dark: false,
      toast: null,
      addToCart: (item) =>
        set((s) => {
          const ex = s.cart.find((c) => c.slug === item.slug);
          const cart = ex
            ? s.cart.map((c) => (c.slug === item.slug ? { ...c, qty: c.qty + item.qty } : c))
            : [...s.cart, item];
          return { cart, toast: "Ajouté au panier" };
        }),
      removeFromCart: (slug) => set((s) => ({ cart: s.cart.filter((c) => c.slug !== slug) })),
      updateQty: (slug, qty) =>
        set((s) => ({ cart: s.cart.map((c) => (c.slug === slug ? { ...c, qty } : c)) })),
      clearCart: () => set({ cart: [] }),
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
    }),
    { name: "istikbal-store" }
  )
);
