import bereg from "./bereg.jpg"
import duga from "./duga.jpg"
import hero from "./hero.jpg"
import kontur from "./kontur.jpg"
import liniya from "./liniya.jpg"
import oblako from "./oblako.jpg"
import takt from "./takt.jpg"

const images: Record<string, string> = { bereg, duga, kontur, liniya, oblako, takt }
export const getProductImage = (id: string) => images[id]
export { hero }
