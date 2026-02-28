import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export interface CartItem {
  id: string;
  cardId: string;
  title: string;
  playerName: string;
  sport: string;
  price: number;
  imageUrl: string;
  condition: string;
  quantity: number;
  maxQuantity: number; // available stock
}

interface CartState {
  items: CartItem[];
  isOpen: boolean;
}

interface CartActions {
  addItem: (item: Omit<CartItem, "quantity"> & { quantity?: number }) => void;
  removeItem: (cardId: string) => void;
  updateQuantity: (cardId: string, quantity: number) => void;
  clearCart: () => void;
  toggleCart: () => void;
  openCart: () => void;
  closeCart: () => void;
  totalItems: () => number;
  subtotal: () => number;
}

export type CartStore = CartState & CartActions;

// ---------------------------------------------------------------------------
// Store
// ---------------------------------------------------------------------------

const noopStorage: Parameters<typeof createJSONStorage>[0] = () => ({
  getItem: () => null,
  setItem: () => {},
  removeItem: () => {},
});

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      // ----- State ----------------------------------------------------------
      items: [],
      isOpen: false,

      // ----- Actions --------------------------------------------------------

      addItem: (item) => {
        const { items } = get();
        const existing = items.find((i) => i.cardId === item.cardId);

        if (existing) {
          // Increment quantity, clamped to maxQuantity
          set({
            items: items.map((i) =>
              i.cardId === item.cardId
                ? {
                    ...i,
                    quantity: Math.min(
                      i.quantity + (item.quantity ?? 1),
                      i.maxQuantity,
                    ),
                  }
                : i,
            ),
          });
        } else {
          // Add new item with default quantity of 1
          const newItem: CartItem = {
            ...item,
            quantity: Math.min(item.quantity ?? 1, item.maxQuantity),
          };
          set({ items: [...items, newItem] });
        }
      },

      removeItem: (cardId) => {
        set({ items: get().items.filter((i) => i.cardId !== cardId) });
      },

      updateQuantity: (cardId, quantity) => {
        set({
          items: get().items.map((i) => {
            if (i.cardId !== cardId) return i;
            // Clamp between 1 and maxQuantity
            const clamped = Math.max(1, Math.min(quantity, i.maxQuantity));
            return { ...i, quantity: clamped };
          }),
        });
      },

      clearCart: () => {
        set({ items: [] });
      },

      toggleCart: () => {
        set({ isOpen: !get().isOpen });
      },

      openCart: () => {
        set({ isOpen: true });
      },

      closeCart: () => {
        set({ isOpen: false });
      },

      // ----- Computed -------------------------------------------------------

      totalItems: () => {
        return get().items.reduce((sum, i) => sum + i.quantity, 0);
      },

      subtotal: () => {
        return get().items.reduce(
          (sum, i) => sum + i.price * i.quantity,
          0,
        );
      },
    }),
    {
      name: "sports-card-marketplace-cart",
      storage: createJSONStorage(
        () =>
          typeof window !== "undefined" ? localStorage : noopStorage(),
      ),
      // Only persist items, not the transient isOpen state
      partialize: (state) => ({ items: state.items }),
    },
  ),
);
