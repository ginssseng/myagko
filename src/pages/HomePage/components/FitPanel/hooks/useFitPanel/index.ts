import { useState } from "react"
import type { FormEvent } from "react"
import { useNavigate } from "react-router"

import { DEFAULT_FIT_WIDTH } from "@constants/catalog"

import { parseWidth } from "@utils/width"

export const useFitPanel = () => {
    const [width, setWidth] = useState(String(DEFAULT_FIT_WIDTH))
    const [error, setError] = useState("")
    const navigate = useNavigate()
    const handleChange = (next: string) => {
        setWidth(next)
        setError("")
    }
    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault()
        const validWidth = parseWidth(width)
        if (validWidth === null) {
            setError("Укажите ширину от 1 до 2000 см.")
            return
        }
        navigate(`/catalog?width=${validWidth}`)
    }
    return { width, error, handleChange, handleSubmit }
}
