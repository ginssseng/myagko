import { useState } from "react"
import { useNavigate, useSearchParams } from "react-router"

import { DEFAULT_FIT_WIDTH } from "@constants/catalog"

import { useCart } from "@hooks/useCart"

import type { Product } from "@/types/product"

import { parseWidth } from "@utils/width"

export const useProductPage = (product: Product) => {
    const [params] = useSearchParams()
    const selectedColor = product.variants.find((variant) =>
        params.getAll("color").includes(variant.name)
    )?.name
    const [color, setColor] = useState(selectedColor ?? product.colorName)
    const [isInterior, setIsInterior] = useState(false)
    const { addItem } = useCart()
    const navigate = useNavigate()
    const fitWidth = parseWidth(params.get("width")) ?? DEFAULT_FIT_WIDTH
    const remaining = fitWidth - product.width
    const ratio = Math.min(100, (product.width / fitWidth) * 100)
    const handleAdd = () => {
        addItem(product.id, color)
        navigate("/cart")
    }
    return {
        color,
        setColor,
        isInterior,
        setIsInterior,
        fitWidth,
        remaining,
        ratio,
        handleAdd,
        catalogSearch: params.toString(),
    }
}
