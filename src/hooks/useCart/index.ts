import { useStore } from "zustand"
import { useShallow } from "zustand/react/shallow"

import { DELIVERY_PRICE } from "@constants/catalog"
import { MAX_CART_QUANTITY } from "@constants/storage"

import { CartStore } from "@stores/CartStore"

import type { CartItem, CartLine } from "@/types/cart"

import { useProducts } from "../useProducts"

const sameItem = (item: CartItem, productId: string, color: string) =>
    item.productId === productId && item.color === color

export const useCart = () => {
    const products = useProducts()
    const { items, setItems } = useStore(
        CartStore,
        useShallow((state) => ({ items: state.items, setItems: state.setItems }))
    )
    const lines: CartLine[] = items.flatMap((item) => {
        const product = products.find((entry) => entry.id === item.productId)
        return product && product.variants.some((variant) => variant.name === item.color)
            ? [{ item, product, total: product.price * item.quantity }]
            : []
    })
    const count = lines.reduce((sum, { item }) => sum + item.quantity, 0)
    const subtotal = lines.reduce((sum, line) => sum + line.total, 0)
    const delivery = count ? DELIVERY_PRICE : 0

    const addItem = (productId: string, color: string) => {
        setItems((previous) => {
            if (!previous.some((item) => sameItem(item, productId, color)))
                return [...previous, { productId, color, quantity: 1 }]
            return previous.map((item) =>
                sameItem(item, productId, color)
                    ? { ...item, quantity: Math.min(item.quantity + 1, MAX_CART_QUANTITY) }
                    : item
            )
        })
    }
    const updateQuantity = (productId: string, color: string, quantity: number) => {
        if (quantity < 1 || quantity > MAX_CART_QUANTITY || !Number.isInteger(quantity)) return
        setItems((previous) =>
            previous.map((item) =>
                sameItem(item, productId, color) ? { ...item, quantity } : item
            )
        )
    }
    const removeItem = (productId: string, color: string) => {
        setItems((previous) => previous.filter((item) => !sameItem(item, productId, color)))
    }
    const clearCart = () => setItems([])

    return {
        lines,
        count,
        subtotal,
        delivery,
        total: subtotal + delivery,
        addItem,
        updateQuantity,
        removeItem,
        clearCart,
    }
}
