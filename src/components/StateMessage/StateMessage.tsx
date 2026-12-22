import type { ReactNode } from "react"

import styles from "./styles.module.scss"

type StateMessageProps = {
    title: string
    description: string
    children?: ReactNode
    isPage?: boolean
}
export const StateMessage = ({
    title,
    description,
    children,
    isPage = false,
}: StateMessageProps) => {
    const Heading = isPage ? "h1" : "h2"
    return (
        <div className={styles.StateMessage}>
            <Heading>{title}</Heading>
            <p>{description}</p>
            {children && <div className={styles.StateMessage__Actions}>{children}</div>}
        </div>
    )
}
