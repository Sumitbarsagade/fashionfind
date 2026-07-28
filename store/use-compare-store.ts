import { create } from "zustand";

interface CompareState {
  productIds: string[];
  add: (id: string) => void;
  remove: (id: string) => void;
  clear: () => void;
}

const MAX_COMPARE = 4;

export const useCompareStore = create<CompareState>((set, get) => ({
  productIds: [],
  add: (id) => {
    const current = get().productIds;
    if (current.includes(id) || current.length >= MAX_COMPARE) return;
    set({ productIds: [...current, id] });
  },
  remove: (id) => set((s) => ({ productIds: s.productIds.filter((p) => p !== id) })),
  clear: () => set({ productIds: [] }),
}));
