import { sdk } from "@lib/config"

export const listBrands = async () => {
    const response = await sdk.client.fetch("store/brands")
    if (response.success) return { brands: response.brands }
}