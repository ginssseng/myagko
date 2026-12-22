import type { Product } from "./product"

export type CartItem = { productId: string; color: string; quantity: number }
export type CartLine = { item: CartItem; product: Product; total: number }
