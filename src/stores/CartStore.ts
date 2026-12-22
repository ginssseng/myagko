import { createStore } from "zustand/vanilla"

import type { CartItem } from "@/types/cart"

import { readCart, writeCart } from "@utils/localStorage"

type CartState = {
    items: CartItem[]
    setItems: (next: CartItem[] | ((previous: CartItem[]) => CartItem[])) => void
}

export const CartStore = createStore<CartState>()((set) => ({
    items: readCart(),
    setItems: (next) =>
        set((state) => ({ items: typeof next === "function" ? next(state.items) : next })),
}))

CartStore.subscribe((state, previous) => {
    if (state.items !== previous.items) writeCart(state.items)
})
