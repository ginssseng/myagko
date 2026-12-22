import { CART_STORAGE_KEY, MAX_CART_QUANTITY } from "@constants/storage"

import type { CartItem } from "@/types/cart"

const isCartItem = (value: unknown): value is CartItem => {
    if (typeof value !== "object" || value === null) return false
    return (
        "productId" in value &&
        typeof value.productId === "string" &&
        "color" in value &&
        typeof value.color === "string" &&
        "quantity" in value &&
        typeof value.quantity === "number" &&
        Number.isInteger(value.quantity) &&
        value.quantity > 0 &&
        value.quantity <= MAX_CART_QUANTITY
    )
}

export const readCart = (): CartItem[] => {
    try {
        const raw = localStorage.getItem(CART_STORAGE_KEY)
        if (!raw) return []
        const data: unknown = JSON.parse(raw)
        if (!Array.isArray(data)) return []
        return data.filter(isCartItem)
    } catch {
        return []
    }
}

export const writeCart = (items: CartItem[]) => {
    try {
        localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items))
    } catch {
        // Корзина продолжает работать в памяти при недоступном хранилище.
    }
}
