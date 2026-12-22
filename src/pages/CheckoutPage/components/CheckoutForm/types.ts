export type CheckoutValues = {
    name: string
    phone: string
    email: string
    city: string
    address: string
    apartment: string
    consent: boolean
}
export type CheckoutErrors = Partial<Record<keyof CheckoutValues, string>>
