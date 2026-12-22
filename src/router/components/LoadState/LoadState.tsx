import { Button } from "@components/Button"
import { StateMessage } from "@components/StateMessage"

import styles from "./styles.module.scss"

export const LoadingState = () => (
    <div className={styles.LoadState} role="status">
        <StateMessage isPage title="МЯГКО" description="Загружаем каталог…" />
    </div>
)
export const ErrorState = () => (
    <div className={styles.LoadState}>
        <StateMessage
            isPage
            title="НЕ УДАЛОСЬ ЗАГРУЗИТЬ КАТАЛОГ"
            description="Попробуйте обновить страницу."
        >
            <Button onClick={() => window.location.reload()}>Повторить попытку</Button>
        </StateMessage>
    </div>
)
