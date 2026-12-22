import { Link } from "react-router"

import { getProductImage } from "@assets/products"

import { MAX_CART_QUANTITY } from "@constants/storage"

import type { CartLine } from "@/types/cart"

import { formatPrice } from "@utils/format"

import styles from "./styles.module.scss"

type CartItemRowProps = {
    line: CartLine
    onQuantityChange: (quantity: number) => void
    onRemove: () => void
}
export const CartItemRow = ({ line, onQuantityChange, onRemove }: CartItemRowProps) => {
    const { product, item, total } = line
    const { name, id, fabric, dimensions } = product
    const { quantity, color } = item
    return (
        <article className={styles.CartItemRow}>
            <Link to={`/product/${id}`} className={styles.CartItemRow__Image}>
                <img src={getProductImage(id)} alt={`Диван ${name}`} />
            </Link>
            <div className={styles.CartItemRow__Info}>
                <Link to={`/product/${id}`}>
                    <h2>{name}</h2>
                </Link>
                <p>
                    {color} · {fabric}
                </p>
                <p className={styles.CartItemRow__Dimensions}>{dimensions}</p>
                <div className={styles.CartItemRow__Actions}>
                    <div
                        className={styles.CartItemRow__Quantity}
                        aria-label={`Количество, ${name}`}
                    >
                        <button
                            type="button"
                            aria-label={`Уменьшить количество ${name}`}
                            disabled={quantity <= 1}
                            onClick={() => onQuantityChange(quantity - 1)}
                        >
                            −
                        </button>
                        <span aria-live="polite">{quantity}</span>
                        <button
                            type="button"
                            aria-label={`Увеличить количество ${name}`}
                            disabled={quantity >= MAX_CART_QUANTITY}
                            onClick={() => onQuantityChange(quantity + 1)}
                        >
                            +
                        </button>
                    </div>
                    <strong className={styles.CartItemRow__Price}>{formatPrice(total)}</strong>
                    <button
                        type="button"
                        className={styles.CartItemRow__Remove}
                        onClick={onRemove}
                        aria-label={`Удалить ${name}`}
                    >
                        Удалить
                    </button>
                </div>
            </div>
        </article>
    )
}
