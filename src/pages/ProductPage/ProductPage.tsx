import { Link, useParams } from "react-router"

import { getProductImage, hero } from "@assets/products"

import { Breadcrumbs } from "@components/Breadcrumbs"
import { Button, ButtonLink } from "@components/Button"
import { StateMessage } from "@components/StateMessage"

import { useProducts } from "@hooks/useProducts"

import type { Product } from "@/types/product"

import { formatPrice } from "@utils/format"

import { useProductPage } from "./hooks/useProductPage"

import styles from "./styles.module.scss"

const ProductDetails = ({ product }: { product: Product }) => {
    const { id, name, sub, price, width, description, dimensions, variants, fabric } = product
    const {
        color,
        setColor,
        isInterior,
        setIsInterior,
        fitWidth,
        remaining,
        ratio,
        handleAdd,
        catalogSearch,
    } = useProductPage(product)
    const hasInterior = id === "oblako"
    const catalogUrl = { pathname: "/catalog", search: catalogSearch }
    const details = [
        `Обивка: ${fabric}`,
        ...(hasInterior
            ? [
                  "Каркас: дерево и фанера",
                  "Назначение: отдых в гостиной",
                  "Механизм: не раскладывается",
              ]
            : [`Тип: ${product.type.toLowerCase()}`, `Размеры: ${dimensions}`]),
        "Доставка: при оформлении заказа",
    ]
    return (
        <article className={styles.ProductPage}>
            <Breadcrumbs
                items={[
                    { label: "Главная", to: "/" },
                    { label: "Каталог", to: `/catalog${catalogSearch ? `?${catalogSearch}` : ""}` },
                    { label: name },
                ]}
            />
            <div className={styles.ProductPage__Main}>
                <div className={styles.Gallery}>
                    <img
                        className={styles.Gallery__Image}
                        src={isInterior && hasInterior ? hero : getProductImage(id)}
                        alt={
                            isInterior && hasInterior
                                ? `Диван ${name} в интерьере`
                                : `Диван ${name}`
                        }
                    />
                    {hasInterior && (
                        <>
                            <div className={styles.Gallery__Thumbnails}>
                                <button
                                    type="button"
                                    aria-label="Фото дивана"
                                    aria-pressed={!isInterior}
                                    onClick={() => setIsInterior(false)}
                                >
                                    <img src={getProductImage(id)} alt="" />
                                </button>
                                <button
                                    type="button"
                                    aria-label="Фото дивана в интерьере"
                                    aria-pressed={isInterior}
                                    onClick={() => setIsInterior(true)}
                                >
                                    <img src={hero} alt="" />
                                </button>
                            </div>
                            <p>В интерьере — визуализация модели</p>
                        </>
                    )}
                </div>
                <div className={styles.ProductPage__Info}>
                    <p className={styles.ProductPage__Sub}>{sub.replace(" · ", " диван · ")}</p>
                    <h1>{name.toUpperCase()}</h1>
                    <p className={styles.ProductPage__Price}>{formatPrice(price)}</p>
                    <p className={styles.ProductPage__Description}>{description}</p>
                    <div className={styles.ProductPage__Colors}>
                        <p>Цвет: {color.toLowerCase()}</p>
                        <div>
                            {variants.map(({ name: variant, hex }) => (
                                <button
                                    type="button"
                                    key={variant}
                                    style={{ backgroundColor: hex }}
                                    aria-label={variant}
                                    title={variant}
                                    aria-pressed={color === variant}
                                    onClick={() => setColor(variant)}
                                />
                            ))}
                        </div>
                    </div>
                    <Button fullWidth onClick={handleAdd} className={styles.ProductPage__Add}>
                        В корзину
                    </Button>
                    <section className={styles.ProductPage__Fit} aria-label="Подбор по размеру">
                        <h2>Подбор по размеру</h2>
                        <p className={remaining < 0 ? styles.ProductPage__FitError : undefined}>
                            {width} см из {fitWidth} см ·{" "}
                            {remaining >= 0
                                ? `запас ${remaining} см`
                                : `не хватает ${-remaining} см`}
                        </p>
                        <div className={styles.ProductPage__Bar} aria-hidden="true">
                            <span
                                style={{ width: `${ratio}%` }}
                                className={remaining < 0 ? styles.ProductPage__BarError : undefined}
                            />
                        </div>
                        <div className={styles.ProductPage__FitHint}>
                            <span>Ширина модели. Проверьте глубину отдельно.</span>
                            <Link to="/#fit">Изменить ширину</Link>
                        </div>
                    </section>
                    <div className={styles.ProductPage__Dimensions}>
                        <h2>Размеры (Ш × Г × В)</h2>
                        <p>{dimensions}</p>
                        <p className={styles.ProductPage__MobileDetails}>
                            Обивка: {fabric}.{hasInterior && " Не раскладывается."}
                        </p>
                    </div>
                </div>
            </div>
            <div className={styles.ProductPage__Details}>
                {hasInterior && <img src={hero} alt="Диван Облако в гостиной" />}
                <section>
                    <h2>ДЕТАЛИ</h2>
                    <ul>
                        {details.map((detail) => (
                            <li key={detail}>{detail}</li>
                        ))}
                    </ul>
                </section>
            </div>
            {!hasInterior && (
                <Link className={styles.ProductPage__Back} to={catalogUrl}>
                    ← Продолжить выбор
                </Link>
            )}
        </article>
    )
}

export const ProductPage = () => {
    const { id } = useParams()
    const product = useProducts().find((entry) => entry.id === id)
    if (!product)
        return (
            <StateMessage isPage title="ТОВАР НЕ НАЙДЕН" description="Этой модели нет в каталоге.">
                <ButtonLink to="/catalog">Перейти в каталог</ButtonLink>
            </StateMessage>
        )
    return <ProductDetails key={product.id} product={product} />
}
