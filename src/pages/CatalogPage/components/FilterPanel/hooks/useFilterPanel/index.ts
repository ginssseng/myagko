import { useState } from "react"
import type { FormEvent } from "react"

import type { Product } from "@/types/product"

import type { Filters } from "../../../../types"
import { filterProducts, getFilters, validateFilters } from "../../../../utils/filters"

type UseFilterPanelProps = {
    filters: Filters
    products: Product[]
    onApply: (next: Filters) => void
    onReset: () => void
}

export const useFilterPanel = ({ filters, products, onApply, onReset }: UseFilterPanelProps) => {
    const [draft, setDraft] = useState(filters)
    const [error, setError] = useState("")
    const handleToggle = (group: "types" | "colors" | "fabrics", value: string) =>
        setDraft((previous) => ({
            ...previous,
            [group]: previous[group].includes(value)
                ? previous[group].filter((entry) => entry !== value)
                : [...previous[group], value],
        }))
    const handleChange = (key: "min" | "max" | "width", value: string) => {
        setDraft((previous) => ({ ...previous, [key]: value }))
        setError("")
    }
    const handleReset = () => {
        setDraft(getFilters(new URLSearchParams()))
        setError("")
        onReset()
    }
    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault()
        const message = validateFilters(draft)
        setError(message)
        if (!message) onApply(draft)
    }
    const count = filterProducts(products, draft, "popular").length
    return { draft, error, count, handleToggle, handleChange, handleReset, handleSubmit }
}
