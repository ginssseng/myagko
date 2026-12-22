import { ButtonLink } from "@components/Button"
import { StateMessage } from "@components/StateMessage"

export const NotFoundPage = () => (
    <StateMessage
        isPage
        title="СТРАНИЦА НЕ НАЙДЕНА"
        description="Проверьте адрес или вернитесь к каталогу."
    >
        <ButtonLink to="/catalog">Перейти в каталог</ButtonLink>
    </StateMessage>
)
