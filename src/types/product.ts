export type Color = { name: string; hex: string }
export type Product = {
    id: string
    name: string
    sub: string
    dimensions: string
    price: number
    color: string
    colorName: string
    width: number
    type: string
    fabric: string
    description: string
    variants: Color[]
    isNew: boolean
}
