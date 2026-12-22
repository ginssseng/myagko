import type { Color, Product } from "@/types/product"

const isRecord = (value: unknown): value is Record<string, unknown> =>
    typeof value === "object" && value !== null

const isColor = (value: unknown): value is Color =>
    isRecord(value) &&
    typeof value.name === "string" &&
    typeof value.hex === "string" &&
    /^#[0-9a-f]{6}$/i.test(value.hex)

const isProduct = (value: unknown): value is Product => {
    if (!isRecord(value)) return false
    const stringFields = [
        "id",
        "name",
        "sub",
        "dimensions",
        "color",
        "colorName",
        "type",
        "fabric",
        "description",
    ]
    return (
        stringFields.every((field) => typeof value[field] === "string" && value[field] !== "") &&
        typeof value.price === "number" &&
        Number.isFinite(value.price) &&
        value.price > 0 &&
        typeof value.width === "number" &&
        Number.isFinite(value.width) &&
        value.width > 0 &&
        Array.isArray(value.variants) &&
        value.variants.length > 0 &&
        value.variants.every(isColor) &&
        typeof value.isNew === "boolean"
    )
}

export const getProducts = async (signal: AbortSignal): Promise<Product[]> => {
    const response = await fetch(`${import.meta.env.BASE_URL}products.json`, { signal })
    if (!response.ok) throw new Error("Не удалось загрузить каталог")
    const data: unknown = await response.json()
    if (!Array.isArray(data) || !data.every(isProduct))
        throw new Error("Некорректные данные каталога")
    return data
}
