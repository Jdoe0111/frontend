import { listProducts } from "@lib/data/products"
import { HttpTypes } from "@medusajs/types"
import { Text } from "@medusajs/ui"

import InteractiveLink from "@modules/common/components/interactive-link"
import SectionSlider from "@modules/common/components/section-slider"
import ProductPreview from "@modules/products/components/product-preview"
import { getLocale, getTranslations } from "next-intl/server"

export default async function ProductRail({
  collection,
  title,
  region,
}: {
  collection: HttpTypes.StoreCollection
  title?: string
  region: HttpTypes.StoreRegion
}) {
  const t = await getTranslations("home")
  const {
    response: { products: pricedProducts },
  } = await listProducts({
    regionId: region.id,
    queryParams: {
      collection_id: collection?.id,
      fields: "*variants.calculated_price,*categories,*product_translations,*product_translations.*",
    },
  })

  if (!pricedProducts) {
    return null
  }
  const isPromotion = collection?.handle === "promotions"
  const locale = await getLocale()
  if (pricedProducts.length === 0) return null
  return (
    <SectionSlider title={ t(title || collection.title.toLowerCase()) } slidesLength={ pricedProducts.length }>
        {
          pricedProducts.map(product =>
            <ProductPreview key={ product.id } product={product} region={region} isFeatured isPromotion={ isPromotion } locale={ locale }/>
          )
        }
    </SectionSlider>
    // <div className="content-container py-12 small:py-24">
    //   <div className="flex justify-between mb-8">
    //     <Text className="txt-xlarge">{collection.title}</Text>
    //     <InteractiveLink href={`/collections/${collection.handle}`}>
    //       View all
    //     </InteractiveLink>
    //   </div>
    //   <ul className="grid grid-cols-2 small:grid-cols-3 gap-x-6 gap-y-24 small:gap-y-36">
    //     {pricedProducts &&
    //       pricedProducts.map((product) => (
    //         <li key={product.id}>
    //           <ProductPreview product={product} region={region} isFeatured />
    //         </li>
    //       ))}
    //   </ul>
    // </div>
  )
}
