import { sdk } from "@lib/config"

export const listOffers = async () => {
    const response = await sdk.client.fetch("store/offers")
    if (response.success) return { offers: response.offers }
}