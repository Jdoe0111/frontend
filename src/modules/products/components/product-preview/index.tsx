import { Text } from "@medusajs/ui"
import { listProducts } from "@lib/data/products"
import { getProductPrice } from "@lib/util/get-product-price"
import { HttpTypes } from "@medusajs/types"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import Thumbnail from "../thumbnail"
import PreviewPrice from "./price"
import { useTranslations } from 'next-intl';
import getImageUrl from "@lib/util/getImageUrl"

export default function ProductPreview({
  product,
  isFeatured,
  isPromotion,
  locale,
  // region,
}: {
  product: HttpTypes.StoreProduct
  isFeatured?: boolean
  isPromotion?: boolean
  locale?: string
  // region: HttpTypes.StoreRegion
}) {
  // const pricedProduct = await listProducts({
  //   regionId: region.id,
  //   queryParams: { id: [product.id!] },
  // }).then(({ response }) => response.products[0])

  // if (!pricedProduct) {
  //   return null
  // }

  const { cheapestPrice } = getProductPrice({
    product,
  })
  const t = useTranslations('products.product_preview');
  const productInfo = locale === "fr" ? product : product.product_translations?.filter(product => product?.locale === locale)?.[0] || {}
  const catTranslation = JSON.parse(product.categories?.[0]?.metadata?.translation || "{}")?.[locale]
  console.log(cheapestPrice)
  return (
    <LocalizedClientLink href={`/products/${product.handle}`} className="group">
      <div data-testid="product-wrapper">
        {/* <Thumbnail
          thumbnail={product.thumbnail}
          images={product.images}
          size="full"
          isFeatured={isFeatured}
        />
        <div className="flex txt-compact-medium mt-4 justify-between">
          <Text className="text-ui-fg-subtle" data-testid="product-title">
            {product.title}
          </Text>
          <div className="flex items-center gap-x-2">
            {cheapestPrice && <PreviewPrice price={cheapestPrice} />}
          </div>
        </div> */}
        <div className="px-2">
            <div className="rounded-xl overflow-hidden">
                {/* image with tag */}
                <div className="relative h-52 mb-4 overflow-hidden">
                    <img src={ product.thumbnail || "#" } alt="Product" className="max-w-full max-h-full h-full object-contain rounded-xl" />
                    {
                      isPromotion || (cheapestPrice?.calculated_price_number < cheapestPrice?.original_price_number)
                      ? <span className="absolute start-2 top-2 bg-red-500 text-white text-xs rounded-full font-semibold py-1 px-2">{t('promo')}</span>
                      : <span className="absolute start-2 top-2 bg-secondary-70 text-white text-xs rounded-full font-semibold py-1 px-2">{t('nouveau')}</span>
                    }
                </div>
                {/* category */}
                <span className="text-sm text-secondary-70 mb-1">{ catTranslation?.title || product.categories?.[0]?.name }</span>
                {/* title */}
                <p className="text-body font-semibold mb-5">{ productInfo?.title }</p>
                {/* price */}
                {/* <span className="text-sm text-secondary-70">{ product.variants?.[0]?.calculated_price?.original_amount } { `${product.variants?.[0]?.calculated_price?.currency_code}`.toUpperCase() }</span> */}
                {cheapestPrice && <PreviewPrice price={cheapestPrice} />}
                
            </div>
        </div>
      </div>
    </LocalizedClientLink>
  )
}
