import { listCollections } from "@lib/data/collections"
import { getRegion } from "@lib/data/regions"
import ProductRail from "@modules/home/components/featured-products/product-rail"
import OffersRail from "@modules/home/components/offers/offers-rail"

const Promotions = async ({ params }: { params: Promise<{ countryCode: string }> }) => {
    const { countryCode } = await params
    const region = await getRegion(countryCode)
    const { collections } = await listCollections({
        handle: "promotions"
    })

    if (!region) {
        return null
    }
    return (
        collections.length > 0 &&
        <div className="max-w-screen-lg mx-auto px-4 py-8">
            <ProductRail collection={ collections[0] } region={ region }/>
            <OffersRail region={ region } />
        </div>
    )
}

export default Promotions