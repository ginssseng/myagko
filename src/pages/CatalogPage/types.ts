export type Filters = {
    types: string[]
    min: string
    max: string
    width: string
    colors: string[]
    fabrics: string[]
}
export type CatalogSort = "popular" | "price-asc" | "price-desc" | "width"
export type CatalogView = "grid" | "list"
