import { listBrands } from "@lib/data/brands"
import getImageUrl from "@lib/util/getImageUrl"
import { HttpTypes } from "@medusajs/types"

// import ProductPreview from "@modules/brands/components/product-preview"
import SectionSlider from "@modules/common/components/section-slider"
import { getTranslations } from "next-intl/server"

export default async function BrandsRail({
  region,
}: {
  region: HttpTypes.StoreRegion
}) {
  const { brands } = await listBrands()
  const t = await getTranslations("home")
  if (!brands) {
    return null
  }
  
  if (brands.length === 0) return null
  return (
    <SectionSlider title={ t("brands") } slidesLength={ brands.length }>
        {
            brands.map(brand =>
              <a key={ brand.id } href={ `/brands/${ brand.id }` } className="flex justify-center items-center">
                <img src={ brand.image ? getImageUrl(brand.image) : "#" } alt={ brand.title } className="max-h-20 object-contain"/>
              </a>
            )
        }
    </SectionSlider>
  )
}