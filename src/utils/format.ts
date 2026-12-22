const priceFormatter = new Intl.NumberFormat("ru-RU")
export const formatPrice = (price: number) => `${priceFormatter.format(price)} ₽`
export const pluralize = (count: number, forms: [string, string, string]) => {
    const lastTwo = count % 100
    const last = count % 10
    if (lastTwo >= 11 && lastTwo <= 14) return `${count} ${forms[2]}`
    if (last === 1) return `${count} ${forms[0]}`
    return `${count} ${last >= 2 && last <= 4 ? forms[1] : forms[2]}`
}
