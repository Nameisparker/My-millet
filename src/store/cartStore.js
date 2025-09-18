import { create } from 'zustand'

export const useCartStore = create((set, get) => ({
  items: [],

  addToCart: (product, quantity = 1) => {
    const { items } = get()
    const index = items.findIndex((i) => i.id === product.id)
    if (index !== -1) {
      const newItems = [...items]
      newItems[index] = {
        ...newItems[index],
        quantity: newItems[index].quantity + quantity,
      }
      set({ items: newItems })
    } else {
      set({ items: [...items, { ...product, quantity }] })
    }
  },

  removeFromCart: (id) => {
    const { items } = get()
    set({ items: items.filter((i) => i.id !== id) })
  },

  updateQuantity: (id, quantity) => {
    const { items } = get()
    if (quantity <= 0) {
      set({ items: items.filter((i) => i.id !== id) })
      return
    }
    set({
      items: items.map((i) => (i.id === id ? { ...i, quantity } : i)),
    })
  },

  clearCart: () => set({ items: [] }),

  getSubtotal: () => {
    const { items } = get()
    return items.reduce((sum, i) => sum + i.price * i.quantity, 0)
  },
}))


