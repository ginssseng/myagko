import { useEffect, useRef } from "react"
import { useSearchParams } from "react-router"

import { useProducts } from "@hooks/useProducts"

import { parseWidth } from "@utils/width"

import type { CatalogSort, CatalogView, Filters } from "../../types"
import { filterProducts, getFilterParams, getFilters } from "../../utils/filters"

export const useCatalogPage = () => {
    const products = useProducts()
    const [params, setParams] = useSearchParams()
    const filters = getFilters(params)
    const sortParam = params.get("sort")
    const sort: CatalogSort =
        sortParam === "price-asc" || sortParam === "price-desc" || sortParam === "width"
            ? sortParam
            : "popular"
    const view: CatalogView = params.get("view") === "list" ? "list" : "grid"
    const isFilterScreen = params.get("filters") === "1"
    const filterHeadingRef = useRef<HTMLHeadingElement>(null)
    const filterTriggerRef = useRef<HTMLButtonElement>(null)
    const wasFilterScreen = useRef(false)
    useEffect(() => {
        if (window.matchMedia("(max-width: 960px)").matches) {
            if (isFilterScreen) filterHeadingRef.current?.focus()
            else if (wasFilterScreen.current) filterTriggerRef.current?.focus()
        }
        wasFilterScreen.current = isFilterScreen
    }, [isFilterScreen])
    const filteredProducts = filterProducts(products, filters, sort)
    const width = parseWidth(filters.width)
    const search = new URLSearchParams(params)
    search.delete("filters")
    const updateParam = (key: string, value: string | null) => {
        const next = new URLSearchParams(params)
        if (value) next.set(key, value)
        else next.delete(key)
        setParams(next, { preventScrollReset: true })
    }
    const applyFilters = (next: Filters) =>
        setParams(getFilterParams(next, params), { preventScrollReset: true })
    const resetFilters = () => applyFilters(getFilters(new URLSearchParams()))
    const changeCategory = (category: string) =>
        applyFilters({ ...filters, types: category ? [category] : [] })
    const changeSort = (next: CatalogSort) => updateParam("sort", next === "popular" ? null : next)
    const changeView = (next: CatalogView) => updateParam("view", next === "grid" ? null : next)
    const openFilters = () => updateParam("filters", "1")
    const closeFilters = () => updateParam("filters", null)
    return {
        filters,
        sort,
        view,
        isFilterScreen,
        filterHeadingRef,
        filterTriggerRef,
        filteredProducts,
        products,
        width,
        search: search.toString(),
        applyFilters,
        resetFilters,
        changeCategory,
        changeSort,
        changeView,
        openFilters,
        closeFilters,
    }
}
