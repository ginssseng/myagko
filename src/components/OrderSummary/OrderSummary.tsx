import type { ReactNode } from "react"

import { formatPrice } from "@utils/format"

import styles from "./styles.module.scss"

type OrderSummaryProps = {
    count: number
    subtotal: number
    delivery: number
    total: number
    children: ReactNode
}
export const OrderSummary = ({ count, subtotal, delivery, total, children }: OrderSummaryProps) => (
    <section className={styles.OrderSummary} aria-label="Итог заказа">
        <h2>ВАШ ЗАКАЗ</h2>
        <dl>
            <div>
                <dt>Товары ({count})</dt>
                <dd>{formatPrice(subtotal)}</dd>
            </div>
            <div>
                <dt>Доставка</dt>
                <dd>{formatPrice(delivery)}</dd>
            </div>
            <div className={styles.OrderSummary__Total}>
                <dt>Итого</dt>
                <dd>{formatPrice(total)}</dd>
            </div>
        </dl>
        {children}
    </section>
)
