import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { CartItem, Package } from '../types';

interface CartState {
  items: CartItem[];
  addItem: (pkg: Package, date: string, quantity?: number) => void;
  removeItem: (packageId: string) => void;
  updateQuantity: (packageId: string, quantity: number) => void;
  clearCart: () => void;
  getTotal: () => number;
  getItemCount: () => number;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],

      addItem: (pkg, date, quantity = 1) => {
        const items = get().items;
        const existingItem = items.find(item => item.package.id === pkg.id && item.date === date);

        if (existingItem) {
          set({
            items: items.map(item =>
              item.package.id === pkg.id && item.date === date
                ? { ...item, quantity: item.quantity + quantity }
                : item
            )
          });
        } else {
          set({ items: [...items, { package: pkg, quantity, date }] });
        }
      },

      removeItem: (packageId) => {
        set({ items: get().items.filter(item => item.package.id !== packageId) });
      },

      updateQuantity: (packageId, quantity) => {
        if (quantity <= 0) {
          get().removeItem(packageId);
          return;
        }
        set({
          items: get().items.map(item =>
            item.package.id === packageId ? { ...item, quantity } : item
          )
        });
      },

      clearCart: () => set({ items: [] }),

      getTotal: () => {
        return get().items.reduce((total, item) => total + item.package.price * item.quantity, 0);
      },

      getItemCount: () => {
        return get().items.reduce((count, item) => count + item.quantity, 0);
      }
    }),
    {
      name: 'cart-storage'
    }
  )
);
