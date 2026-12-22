import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { fakeCheckout } from '../fakeCheckout.js';
import { cartCount } from '../products.js';

export const useCartStore = create(
  persist(
    (set, get) => ({
      items: {},
      status: 'idle',
      error: null,

      add: (id) =>
        set((state) => ({ items: { ...state.items, [id]: (state.items[id] ?? 0) + 1 } })),

      remove: (id) =>
        set((state) => {
          const { [id]: _removed, ...items } = state.items;
          return { items };
        }),

      checkout: async () => {
        set({ status: 'pending', error: null });
        try {
          await fakeCheckout(cartCount(get().items));
          set({ items: {}, status: 'done' });
        } catch (error) {
          set({ status: 'error', error: error.message });
        }
      },
    }),
    // Save the items only. A saved "pending" would be stuck after a reload.
    { name: 'zustand-cart', partialize: (state) => ({ items: state.items }) },
  ),
);
