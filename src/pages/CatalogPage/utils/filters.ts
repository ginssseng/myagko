import { CATEGORIES, COLORS, FABRICS } from "@constants/catalog"

import type { Product } from "@/types/product"

import { parseWidth } from "@utils/width"

import type { CatalogSort, Filters } from "../types"

const getNumber = (value: string) => {
    if (!value.trim()) return null
    const number = Number(value)
    return Number.isFinite(number) && number >= 0 ? number : null
}

export const getFilters = (params: URLSearchParams): Filters => ({
    types: params.getAll("type").filter((type) => CATEGORIES.includes(type)),
    min: params.get("min") ?? "",
    max: params.get("max") ?? "",
    width: params.get("width") ?? "",
    colors: params.getAll("color").filter((color) => COLORS.some(({ name }) => name === color)),
    fabrics: params.getAll("fabric").filter((fabric) => FABRICS.includes(fabric)),
})

export const getFilterParams = (filters: Filters, previous: URLSearchParams) => {
    const params = new URLSearchParams(previous)
    for (const key of ["type", "min", "max", "width", "color", "fabric", "filters"])
        params.delete(key)
    filters.types.forEach((value) => params.append("type", value))
    filters.colors.forEach((value) => params.append("color", value))
    filters.fabrics.forEach((value) => params.append("fabric", value))
    if (filters.min.trim()) params.set("min", filters.min)
    if (filters.max.trim()) params.set("max", filters.max)
    if (filters.width.trim()) params.set("width", filters.width)
    return params
}

export const validateFilters = ({ min, max, width }: Filters) => {
    const minimum = getNumber(min)
    const maximum = getNumber(max)
    if ((min.trim() && minimum === null) || (max.trim() && maximum === null))
        return "Укажите корректную стоимость."
    if (minimum !== null && maximum !== null && minimum > maximum)
        return "Минимальная цена не должна превышать максимальную."
    if (width.trim() && parseWidth(width) === null) return "Укажите ширину от 1 до 2000 см."
    return ""
}

export const filterProducts = (products: Product[], filters: Filters, sort: CatalogSort) => {
    const { types, colors, fabrics } = filters
    const min = getNumber(filters.min),
        max = getNumber(filters.max),
        width = parseWidth(filters.width)
    const result = products.filter(
        (product) =>
            (!types.length || types.includes(product.type)) &&
            (!colors.length || product.variants.some((variant) => colors.includes(variant.name))) &&
            (!fabrics.length || fabrics.includes(product.fabric)) &&
            (min === null || product.price >= min) &&
            (max === null || product.price <= max) &&
            (width === null || product.width <= width)
    )
    if (sort === "price-asc") result.sort((a, b) => a.price - b.price)
    if (sort === "price-desc") result.sort((a, b) => b.price - a.price)
    if (sort === "width") result.sort((a, b) => a.width - b.width)
    return result
}
