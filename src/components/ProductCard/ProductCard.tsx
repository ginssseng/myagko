import { Link } from "react-router"

import { getProductImage } from "@assets/products"

import type { Product } from "@/types/product"

import { formatPrice } from "@utils/format"

import styles from "./styles.module.scss"

type ProductCardProps = {
    product: Product
    variant?: "grid" | "list" | "featured"
    search?: string
}
export const ProductCard = ({ product, search, variant = "grid" }: ProductCardProps) => {
    const { id, name, sub, price, dimensions, isNew } = product
    const variantClass = {
        grid: "",
        list: styles["ProductCard--List"],
        featured: styles["ProductCard--Featured"],
    }[variant]
    return (
        <Link
            to={{ pathname: `/product/${id}`, search }}
            className={`${styles.ProductCard} ${variantClass}`}
            aria-label={`${name}, ${formatPrice(price)}`}
        >
            <div className={styles.ProductCard__Visual}>
                <img src={getProductImage(id)} alt={`Диван ${name}`} loading="lazy" />
                {isNew && variant !== "list" && (
                    <span className={styles.ProductCard__Badge}>Новинка</span>
                )}
            </div>
            <div className={styles.ProductCard__Info}>
                <h3 className={styles.ProductCard__Name}>{name}</h3>
                <strong className={styles.ProductCard__Price}>{formatPrice(price)}</strong>
                <p className={styles.ProductCard__Description}>{sub}</p>
                <p className={styles.ProductCard__Dimensions}>{dimensions}</p>
            </div>
        </Link>
    )
}
