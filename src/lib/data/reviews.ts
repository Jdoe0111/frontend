import { sdk } from "@lib/config"
import { HttpTypes } from "@medusajs/types"
import { getCacheOptions } from "./cookies"

export const listReviews = async (query?: Record<string, any>) => {
  const next = {
    ...(await getCacheOptions("reviews")),
  }

  const limit = query?.limit || 100

  return sdk.client
    .fetch(
      "/store/review",
      {
        query: {
          fields:
            "",
          limit,
          ...query,
        },
        next,
        cache: "force-cache",
      }
    )
    .then(({ reviews }) => reviews)
}
