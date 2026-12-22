import { Link } from "react-router"

import { hero } from "@assets/products"

import { ButtonLink } from "@components/Button"
import { ProductCard } from "@components/ProductCard"

import { useProducts } from "@hooks/useProducts"

import { FitPanel } from "./components/FitPanel"

import styles from "./styles.module.scss"

export const HomePage = () => {
    const products = useProducts()
    return (
        <div className={styles.HomePage}>
            <section className={styles.Hero} aria-labelledby="hero-title">
                <div className={styles.Hero__Text}>
                    <p className={styles.Hero__Eyebrow}>Диваны, которые становятся домом</p>
                    <h1 id="hero-title">
                        МЯГКАЯ
                        <br className={styles.Hero__Break} /> СТОРОНА
                        <br className={styles.Hero__Break} /> ДОМА
                    </h1>
                    <p className={styles.Hero__Description}>
                        Простые формы. Тактильные ткани.
                        <br />
                        Подберите диван, который впишется в ваш интерьер и размер комнаты.
                    </p>
                    <p className={styles.Hero__MobileDescription}>Диваны для вашего пространства</p>
                    <ButtonLink className={styles.Hero__Action} to="/catalog">
                        Смотреть каталог
                    </ButtonLink>
                </div>
                <figure className={styles.Hero__Image}>
                    <img src={hero} alt="Диван Облако в светлой гостиной" />
                    <figcaption>Облако · букле · молочный</figcaption>
                </figure>
            </section>
            <FitPanel />
            <section className={styles.Popular} aria-labelledby="popular-title">
                <div className={styles.Popular__Heading}>
                    <h2 id="popular-title">
                        <span>ПОПУЛЯРНЫЕ МОДЕЛИ</span>
                        <span>ПОПУЛЯРНОЕ</span>
                    </h2>
                    <Link to="/catalog">Весь каталог</Link>
                </div>
                <div className={styles.Popular__Grid}>
                    {products.slice(0, 4).map((product, index) => (
                        <div
                            key={product.id}
                            className={index === 3 ? styles.Popular__Mobile : undefined}
                        >
                            <ProductCard product={product} variant="featured" />
                        </div>
                    ))}
                </div>
            </section>
        </div>
    )
}
