import { useEffect } from "react"
import { Link, Outlet, useLocation } from "react-router"

import { useCart } from "@hooks/useCart"

import styles from "./styles.module.scss"

export const AppLayout = () => {
    const { count } = useCart()
    const { pathname, hash } = useLocation()
    useEffect(() => {
        if (hash) {
            document.getElementById(hash.slice(1))?.scrollIntoView()
        } else {
            window.scrollTo(0, 0)
        }
    }, [pathname, hash])
    return (
        <div className={styles.AppLayout}>
            <a className={styles.AppLayout__Skip} href="#main">
                Перейти к содержимому
            </a>
            <header className={styles.Header}>
                <div className={styles.Header__Inner}>
                    <Link className={styles.Header__Logo} to="/" aria-label="МЯГКО, главная">
                        МЯГКО
                    </Link>
                    <nav aria-label="Основная навигация" className={styles.Header__Nav}>
                        <Link to="/catalog">Каталог</Link>
                        <Link className={styles.Header__Fit} to="/#fit">
                            Подбор по размеру
                        </Link>
                    </nav>
                    <Link
                        to="/cart"
                        className={styles.Header__Cart}
                        aria-label={`Корзина, ${count} товаров`}
                    >
                        Корзина <span className={styles.Header__CountDesktop}>({count})</span>
                        <span className={styles.Header__CountMobile}>{count}</span>
                    </Link>
                </div>
            </header>
            <main className={styles.AppLayout__Main} id="main">
                <Outlet />
            </main>
            <footer className={styles.Footer}>
                <div className={styles.Footer__Inner}>
                    <Link to="/" className={styles.Footer__Logo}>
                        МЯГКО
                    </Link>
                    <div>
                        <p>Диваны для вашего пространства</p>
                        <p className={styles.Footer__Note}>Учебный проект · 2026</p>
                    </div>
                </div>
            </footer>
        </div>
    )
}
