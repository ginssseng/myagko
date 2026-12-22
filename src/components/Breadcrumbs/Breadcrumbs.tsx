import { Link } from "react-router"

import styles from "./styles.module.scss"

type Crumb = { label: string; to?: string }
export const Breadcrumbs = ({ items }: { items: Crumb[] }) => (
    <nav className={styles.Breadcrumbs} aria-label="Путь до страницы">
        <ol>
            {items.map(({ label, to }, index) => (
                <li key={`${label}-${index}`}>
                    {to ? <Link to={to}>{label}</Link> : <span aria-current="page">{label}</span>}
                </li>
            ))}
        </ol>
    </nav>
)
