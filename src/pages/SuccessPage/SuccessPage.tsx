import { Navigate, useLocation } from "react-router"

import { ButtonLink } from "@components/Button"
import { StateMessage } from "@components/StateMessage"

import styles from "./styles.module.scss"

export const SuccessPage = () => {
    const state: unknown = useLocation().state
    if (
        typeof state !== "object" ||
        state === null ||
        !("confirmed" in state) ||
        state.confirmed !== true
    )
        return <Navigate to="/catalog" replace />
    return (
        <section className={styles.SuccessPage}>
            <StateMessage
                isPage
                title="ЗАКАЗ ПРИНЯТ"
                description="Спасибо! Это демонстрационное оформление. Оплата не списывается."
            >
                <ButtonLink to="/catalog">Вернуться в каталог</ButtonLink>
            </StateMessage>
        </section>
    )
}
