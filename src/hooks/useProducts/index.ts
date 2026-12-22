import { useRouteLoaderData } from "react-router"

import type { Product } from "@/types/product"

export const useProducts = () => useRouteLoaderData<Product[]>("root") ?? []
