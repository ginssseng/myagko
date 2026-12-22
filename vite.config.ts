import react from "@vitejs/plugin-react"
import { fileURLToPath, URL } from "node:url"
import { defineConfig } from "vite"

const folders = [
    "assets",
    "api",
    "components",
    "constants",
    "hooks",
    "layouts",
    "pages",
    "router",
    "stores",
    "styles",
    "utils",
]

export default defineConfig({
    plugins: [react()],
    base: `${process.env.PAGES_BASE_PATH ?? ""}/`,
    resolve: {
        alias: {
            "@": fileURLToPath(new URL("./src", import.meta.url)),
            ...Object.fromEntries(
                folders.map((folder) => [
                    `@${folder}`,
                    fileURLToPath(new URL(`./src/${folder}`, import.meta.url)),
                ])
            ),
        },
    },
})
