import { HttpTypes } from "@medusajs/types"
import ProductRail from "@modules/home/components/featured-products/product-rail"
import CategoryRail from "../categories-rail"
import OffersRail from "../offers/offers-rail"
import React from "react"

export default async function FeaturedProducts({
  collections,
  region,
}: {
  collections: HttpTypes.StoreCollection[]
  region: HttpTypes.StoreRegion
}) {

  const [popularProducts] = collections.filter(col => col.handle === "popular-products")
  const [bestSells] = collections.filter(col => col.handle === "best-sells")
    return (
      <>
        <li key={ 0 }>
          <CategoryRail region={ region } />
        </li>
        <li key={ 1 }>
          <OffersRail region={ region } />
        </li>
        <li key={ 2 }>
          <ProductRail title={"popular_products"} collection={popularProducts} region={region} />
        </li>
        <li key={ 3 }>
          <ProductRail title={"best_sells"} collection={bestSells} region={region} />
        </li>
      </>
    )
}
