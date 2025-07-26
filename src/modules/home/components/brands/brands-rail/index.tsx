import { listBrands } from "@lib/data/brands"
import { HttpTypes } from "@medusajs/types"

// import ProductPreview from "@modules/brands/components/product-preview"
import SectionSlider from "@modules/common/components/section-slider"

export default async function BrandsRail({
  region,
}: {
  region: HttpTypes.StoreRegion
}) {
  const { brands } = await listBrands()

  if (!brands) {
    return null
  }
  
  if (brands.length === 0) return null
  return (
    <SectionSlider title={ "Nos Marques" } slidesLength={ brands.length }>
        {
            brands.map(brand =>
              <a key={ brand.id } href={ `/brands/${ brand.id }` }>
                <img src={ brand.image } alt={ brand.title } className="max-h-20 object-contain"/>
              </a>
            )
        }
    </SectionSlider>
  )
}