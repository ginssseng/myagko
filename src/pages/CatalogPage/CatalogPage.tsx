import { Breadcrumbs } from "@components/Breadcrumbs"
import { Button } from "@components/Button"
import { ProductCard } from "@components/ProductCard"
import { StateMessage } from "@components/StateMessage"

import { CATEGORIES } from "@constants/catalog"

import { pluralize } from "@utils/format"

import { FilterPanel } from "./components/FilterPanel"
import { useCatalogPage } from "./hooks/useCatalogPage"
import type { CatalogSort } from "./types"

import styles from "./styles.module.scss"

export const CatalogPage = () => {
    const {
        filters,
        view,
        sort,
        width,
        search,
        isFilterScreen,
        filterHeadingRef,
        filterTriggerRef,
        products,
        filteredProducts,
        applyFilters,
        resetFilters,
        changeCategory,
        changeView,
        changeSort,
        openFilters,
        closeFilters,
    } = useCatalogPage()
    const category = filters.types.length > 1 ? null : (filters.types[0] ?? "")
    const filterKey = JSON.stringify(filters)
    return (
        <div
            className={`${styles.CatalogPage} ${isFilterScreen ? styles["CatalogPage--FiltersOpen"] : ""}`}
        >
            <div className={styles.CatalogPage__Header}>
                <Breadcrumbs items={[{ label: "Главная", to: "/" }, { label: "Каталог" }]} />
                <div className={styles.CatalogPage__Title}>
                    <h1>ДИВАНЫ</h1>
                    <p>Формы, ткани и размеры для жизни</p>
                </div>
                <nav aria-label="Категории диванов" className={styles.CatalogPage__Categories}>
                    {["", ...CATEGORIES].map((item) => (
                        <button
                            key={item}
                            type="button"
                            aria-pressed={category === item}
                            onClick={() => changeCategory(item)}
                        >
                            {item || "Все диваны"}
                        </button>
                    ))}
                </nav>
            </div>
            <div className={styles.CatalogPage__Layout}>
                <aside className={styles.CatalogPage__Filters}>
                    <FilterPanel
                        key={filterKey}
                        filters={filters}
                        products={products}
                        onApply={applyFilters}
                        onReset={resetFilters}
                        onClose={closeFilters}
                        headingRef={filterHeadingRef}
                    />
                </aside>
                <section className={styles.CatalogPage__Results} aria-label="Товары каталога">
                    <div className={styles.CatalogPage__Toolbar}>
                        <Button
                            className={styles.CatalogPage__FilterButton}
                            variant="secondary"
                            onClick={openFilters}
                            ref={filterTriggerRef}
                            aria-expanded={isFilterScreen}
                        >
                            Фильтры
                        </Button>
                        <p className={styles.CatalogPage__Count} aria-live="polite">
                            {pluralize(filteredProducts.length, ["модель", "модели", "моделей"])}
                        </p>
                        <label className={styles.CatalogPage__Sort}>
                            <span className={styles.CatalogPage__VisuallyHidden}>Сортировка</span>
                            <select
                                value={sort}
                                onChange={(event) => changeSort(event.target.value as CatalogSort)}
                            >
                                <option value="popular">Сначала популярные</option>
                                <option value="price-asc">Сначала дешевле</option>
                                <option value="price-desc">Сначала дороже</option>
                                <option value="width">По ширине</option>
                            </select>
                        </label>
                        <div className={styles.CatalogPage__Views} aria-label="Вид каталога">
                            <button
                                type="button"
                                aria-label="Сетка"
                                aria-pressed={view === "grid"}
                                onClick={() => changeView("grid")}
                            >
                                ▦ <span>Сетка</span>
                            </button>
                            <button
                                type="button"
                                aria-label="Список"
                                aria-pressed={view === "list"}
                                onClick={() => changeView("list")}
                            >
                                ≡ <span>Список</span>
                            </button>
                        </div>
                    </div>
                    {width !== null && (
                        <div className={styles.CatalogPage__Fit}>
                            <span>Подбор по ширине: до {width} см</span>
                            <button
                                type="button"
                                onClick={() => applyFilters({ ...filters, width: "" })}
                                aria-label="Убрать ограничение по ширине"
                            >
                                ×
                            </button>
                        </div>
                    )}
                    {filteredProducts.length ? (
                        <div
                            className={`${styles.CatalogPage__Products} ${view === "list" ? styles["CatalogPage__Products--List"] : ""}`}
                        >
                            {filteredProducts.map((product) => (
                                <ProductCard
                                    key={product.id}
                                    product={product}
                                    variant={view}
                                    search={search}
                                />
                            ))}
                        </div>
                    ) : (
                        <StateMessage
                            title="НИЧЕГО НЕ НАЙДЕНО"
                            description="Попробуйте изменить параметры фильтров или сбросить их."
                        >
                            <Button onClick={resetFilters}>Сбросить фильтры</Button>
                        </StateMessage>
                    )}
                </section>
            </div>
        </div>
    )
}
