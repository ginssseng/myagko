import { Breadcrumbs } from "@components/Breadcrumbs"
import { ButtonLink } from "@components/Button"
import { OrderSummary } from "@components/OrderSummary"
import { StateMessage } from "@components/StateMessage"

import { useCart } from "@hooks/useCart"

import { pluralize } from "@utils/format"

import { CartItemRow } from "./components/CartItemRow"

import styles from "./styles.module.scss"

export const CartPage = () => {
    const { count, lines, subtotal, delivery, total, updateQuantity, removeItem } = useCart()
    return (
        <section className={styles.CartPage}>
            <Breadcrumbs items={[{ label: "Главная", to: "/" }, { label: "Корзина" }]} />
            <h1>КОРЗИНА</h1>
            {count === 0 ? (
                <StateMessage
                    title="ПОКА ПУСТО"
                    description="Добавьте диван из каталога, чтобы оформить заказ."
                >
                    <ButtonLink to="/catalog">Перейти в каталог</ButtonLink>
                </StateMessage>
            ) : (
                <>
                    <p className={styles.CartPage__Count} aria-live="polite">
                        {pluralize(count, ["товар", "товара", "товаров"])}
                    </p>
                    <div className={styles.CartPage__Layout}>
                        <section className={styles.CartPage__Items} aria-label="Товары в корзине">
                            {lines.map((line) => (
                                <CartItemRow
                                    key={`${line.item.productId}-${line.item.color}`}
                                    line={line}
                                    onQuantityChange={(quantity) =>
                                        updateQuantity(
                                            line.item.productId,
                                            line.item.color,
                                            quantity
                                        )
                                    }
                                    onRemove={() =>
                                        removeItem(line.item.productId, line.item.color)
                                    }
                                />
                            ))}
                        </section>
                        <OrderSummary
                            count={count}
                            subtotal={subtotal}
                            delivery={delivery}
                            total={total}
                        >
                            <ButtonLink fullWidth to="/checkout">
                                Перейти к оформлению
                            </ButtonLink>
                        </OrderSummary>
                        <ButtonLink
                            className={styles.CartPage__Continue}
                            to="/catalog"
                            variant="secondary"
                        >
                            Продолжить выбор
                        </ButtonLink>
                    </div>
                </>
            )}
        </section>
    )
}
