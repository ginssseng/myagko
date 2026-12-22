import { Breadcrumbs } from "@components/Breadcrumbs"
import { ButtonLink } from "@components/Button"
import { StateMessage } from "@components/StateMessage"

import { useCart } from "@hooks/useCart"

import { CheckoutForm } from "./components/CheckoutForm"

import styles from "./styles.module.scss"

export const CheckoutPage = () => {
    const { count } = useCart()
    if (!count)
        return (
            <StateMessage
                isPage
                title="ПОКА ПУСТО"
                description="Добавьте диван в корзину, чтобы оформить заказ."
            >
                <ButtonLink to="/catalog">Перейти в каталог</ButtonLink>
            </StateMessage>
        )
    return (
        <section className={styles.CheckoutPage}>
            <Breadcrumbs
                items={[
                    { label: "Главная", to: "/" },
                    { label: "Корзина", to: "/cart" },
                    { label: "Оформление" },
                ]}
            />
            <h1>ОФОРМЛЕНИЕ</h1>
            <CheckoutForm />
        </section>
    )
}
