import { listProducts } from "@lib/data/products"
import { ProductDTO, StoreRegion } from "@medusajs/types"
import ProductPreview from "@modules/products/components/product-preview"
import { getLocale } from "next-intl/server"

const BrandProducts = async ({ products, region, }: { products: ProductDTO[], region: StoreRegion }) => {
    const results = await Promise.allSettled(products.map((product) =>
        listProducts({
        regionId: region.id,
        queryParams: {
            id: product.id,
            fields: "*variants.calculated_price,*categories,*product_translations,*product_translations.*"
        },
        })
    ))
    const pricedProducts = results.map(result => result.status === "fulfilled" && result.value.response.products[0])
    const locale = await getLocale()
    return (
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {
                pricedProducts.map(product =>
                    product &&
                    <ProductPreview key={ product.id } product={ product } region={ region } locale={ locale }/>
                )
            }
        </div>
    )
}

export default BrandProducts