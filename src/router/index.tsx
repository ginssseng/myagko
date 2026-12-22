import { createBrowserRouter, createHashRouter } from "react-router"

import { getProducts } from "@api/products"

import { AppLayout } from "@layouts/AppLayout"

import { CartPage } from "@pages/CartPage"
import { CatalogPage } from "@pages/CatalogPage"
import { CheckoutPage } from "@pages/CheckoutPage"
import { HomePage } from "@pages/HomePage"
import { NotFoundPage } from "@pages/NotFoundPage"
import { ProductPage } from "@pages/ProductPage"
import { SuccessPage } from "@pages/SuccessPage"

import { ErrorState, LoadingState } from "./components/LoadState"

const createRouter =
    import.meta.env.VITE_ROUTER_MODE === "hash" ? createHashRouter : createBrowserRouter

export const router = createRouter([
    {
        id: "root",
        path: "/",
        Component: AppLayout,
        loader: ({ request }) => getProducts(request.signal),
        shouldRevalidate: () => false,
        HydrateFallback: LoadingState,
        ErrorBoundary: ErrorState,
        children: [
            { index: true, Component: HomePage },
            { path: "catalog", Component: CatalogPage },
            { path: "product/:id", Component: ProductPage },
            { path: "cart", Component: CartPage },
            { path: "checkout", Component: CheckoutPage },
            { path: "success", Component: SuccessPage },
            { path: "*", Component: NotFoundPage },
        ],
    },
])
