import { create } from "zustand";
import { persist } from "zustand/middleware";

interface WishlistState {
  productIds: string[];
  toggle: (id: string) => void;
  isSaved: (id: string) => boolean;
  clear: () => void;
}

// Optimistic client cache mirrored to WishlistItem in Postgres via
// actions/wishlist.ts for signed-in users; falls back to local-only
// for guests browsing before they create an account.
export const useWishlistStore = create<WishlistState>()(
  persist(
    (set, get) => ({
      productIds: [],
      toggle: (id) =>
        set((s) => ({
          productIds: s.productIds.includes(id)
            ? s.productIds.filter((p) => p !== id)
            : [...s.productIds, id],
        })),
      isSaved: (id) => get().productIds.includes(id),
      clear: () => set({ productIds: [] }),
    }),
    { name: "fashionfind-wishlist" }
  )
);
