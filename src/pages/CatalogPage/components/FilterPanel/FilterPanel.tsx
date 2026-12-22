import type { Ref } from "react"

import { Button } from "@components/Button"

import { CATEGORIES, COLORS, FABRICS } from "@constants/catalog"

import type { Product } from "@/types/product"

import { pluralize } from "@utils/format"

import type { Filters } from "../../types"
import { useFilterPanel } from "./hooks/useFilterPanel"

import styles from "./styles.module.scss"

type FilterPanelProps = {
    filters: Filters
    products: Product[]
    onApply: (next: Filters) => void
    onReset: () => void
    onClose: () => void
    headingRef: Ref<HTMLHeadingElement>
}
export const FilterPanel = ({
    filters,
    products,
    onApply,
    onReset,
    onClose,
    headingRef,
}: FilterPanelProps) => {
    const { draft, error, count, handleToggle, handleChange, handleReset, handleSubmit } =
        useFilterPanel({ filters, products, onApply, onReset })
    return (
        <form
            className={styles.FilterPanel}
            onSubmit={handleSubmit}
            onKeyDown={(event) => {
                if (event.key === "Escape") onClose()
            }}
            noValidate
        >
            <div className={styles.FilterPanel__Header}>
                <h2 ref={headingRef} tabIndex={-1}>
                    Фильтры
                </h2>
                <button className={styles.FilterPanel__Reset} type="button" onClick={handleReset}>
                    Сбросить
                </button>
                <button
                    type="button"
                    className={styles.FilterPanel__Close}
                    onClick={onClose}
                    aria-label="Закрыть фильтры"
                >
                    ×
                </button>
            </div>
            <fieldset>
                <legend>Тип дивана</legend>
                {CATEGORIES.map((category) => (
                    <label key={category} className={styles.FilterPanel__Check}>
                        <input
                            type="checkbox"
                            checked={draft.types.includes(category)}
                            onChange={() => handleToggle("types", category)}
                        />
                        {category}
                    </label>
                ))}
            </fieldset>
            <fieldset>
                <legend>Цена, ₽</legend>
                <div className={styles.FilterPanel__Price}>
                    <input
                        aria-label="Цена от"
                        placeholder="от 0"
                        inputMode="numeric"
                        value={draft.min}
                        onChange={(event) => handleChange("min", event.target.value)}
                    />
                    <input
                        aria-label="Цена до"
                        placeholder="до 150 000"
                        inputMode="numeric"
                        value={draft.max}
                        onChange={(event) => handleChange("max", event.target.value)}
                    />
                </div>
            </fieldset>
            <fieldset>
                <legend>Свободная ширина, см</legend>
                <input
                    aria-label="Свободная ширина, см"
                    placeholder="Не ограничена"
                    inputMode="numeric"
                    value={draft.width}
                    onChange={(event) => handleChange("width", event.target.value)}
                />
                <p className={styles.FilterPanel__Hint}>Измерьте доступное место вдоль стены</p>
            </fieldset>
            <fieldset>
                <legend>Цвет</legend>
                <div className={styles.FilterPanel__Colors}>
                    {COLORS.map(({ name, hex }) => (
                        <button
                            key={name}
                            type="button"
                            aria-pressed={draft.colors.includes(name)}
                            aria-label={name}
                            title={name}
                            onClick={() => handleToggle("colors", name)}
                            className={styles.FilterPanel__Color}
                        >
                            <span style={{ backgroundColor: hex }} />
                            <span>{name}</span>
                        </button>
                    ))}
                </div>
            </fieldset>
            <fieldset>
                <legend>Обивка</legend>
                {FABRICS.map((fabric) => (
                    <label key={fabric} className={styles.FilterPanel__Check}>
                        <input
                            type="checkbox"
                            checked={draft.fabrics.includes(fabric)}
                            onChange={() => handleToggle("fabrics", fabric)}
                        />
                        <span>{fabric[0].toUpperCase() + fabric.slice(1)}</span>
                    </label>
                ))}
            </fieldset>
            {error && (
                <p className={styles.FilterPanel__Error} role="alert">
                    {error}
                </p>
            )}
            <Button type="submit" fullWidth>
                <span className={styles.FilterPanel__DesktopApply}>Применить</span>
                <span className={styles.FilterPanel__MobileApply}>
                    Показать {pluralize(count, ["модель", "модели", "моделей"])}
                </span>
            </Button>
            <Button
                type="button"
                variant="secondary"
                fullWidth
                className={styles.FilterPanel__MobileReset}
                onClick={handleReset}
            >
                Сбросить
            </Button>
        </form>
    )
}
