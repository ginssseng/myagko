import { MAX_FIT_WIDTH } from "@constants/catalog"

export const parseWidth = (value: string | null) => {
    if (!value?.trim()) return null
    const width = Number(value)
    return Number.isInteger(width) && width > 0 && width <= MAX_FIT_WIDTH ? width : null
}
