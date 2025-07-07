import { sdk } from "@lib/config"
import Filter from "@modules/brand-products/components/filter"

const BrandsPage = async () => {
    const { brands } = await sdk.client.fetch(`/store/brands`)
    return (
        <div className="max-w-screen-lg mx-auto px-4 py-8">
            <Filter brands={ brands } brand={ '' } />
        </div>
    )
}

export default BrandsPage