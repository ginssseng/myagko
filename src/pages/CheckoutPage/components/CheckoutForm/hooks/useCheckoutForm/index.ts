import { useState } from "react"
import type { FormEvent } from "react"
import { useNavigate } from "react-router"

import { useCart } from "@hooks/useCart"

import type { CheckoutErrors, CheckoutValues } from "../../types"

const initialValues: CheckoutValues = {
    name: "",
    phone: "",
    email: "",
    city: "",
    address: "",
    apartment: "",
    consent: false,
}
const validate = (values: CheckoutValues): CheckoutErrors => {
    const errors: CheckoutErrors = {}
    if (values.name.trim().length < 2) errors.name = "Укажите имя и фамилию."
    const phone = values.phone.replace(/\D/g, "")
    if (
        !/^\+?[\d\s()-]+$/.test(values.phone.trim()) ||
        phone.length !== 11 ||
        !["7", "8"].includes(phone[0])
    )
        errors.phone = "Укажите телефон из 11 цифр (например, +7 900 000-00-00)."
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim()))
        errors.email = "Укажите корректную электронную почту."
    if (!values.city.trim()) errors.city = "Укажите город."
    if (!values.address.trim()) errors.address = "Укажите улицу и дом."
    if (!values.consent) errors.consent = "Подтвердите согласие для оформления."
    return errors
}

export const useCheckoutForm = () => {
    const [values, setValues] = useState(initialValues)
    const [errors, setErrors] = useState<CheckoutErrors>({})
    const { count, clearCart } = useCart()
    const navigate = useNavigate()
    const handleChange = <K extends keyof CheckoutValues>(key: K, value: CheckoutValues[K]) => {
        setValues((previous) => ({ ...previous, [key]: value }))
        setErrors((previous) => ({ ...previous, [key]: undefined }))
    }
    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault()
        if (!count) return
        const nextErrors = validate(values)
        setErrors(nextErrors)
        const firstError = Object.keys(nextErrors)[0]
        if (firstError) {
            const field = event.currentTarget.elements.namedItem(firstError)
            if (field instanceof HTMLElement) field.focus()
            return
        }
        clearCart()
        navigate("/success", { replace: true, state: { confirmed: true } })
    }
    return { values, errors, handleChange, handleSubmit }
}
