import { sdk } from "@lib/config";
import { getRegion } from "@lib/data/regions";
import Filter from "@modules/brand-products/components/filter";
import BrandProducts from "@modules/brand-products/templates";

const Brands = async (
    props: { 
        params: Promise<{ handle: string; countryCode: string }>,
        searchParams: Promise<{ product: string }>
    }) => {

    const { handle, countryCode } = await props.params
    const { product } = await props.searchParams
    const { brands } = await sdk.client.fetch(`/store/brands`)
    const [ brand ] = brands.filter(brand => brand.id === handle)
    const products = product 
    ? brand.products.filter(_product => _product.title.toLowerCase().includes(product?.toLowerCase())) 
    : brand.products
    
    const region = await getRegion(countryCode)
    if (!region) {
        return null
    }
    return (
        <>
            <div className="max-w-screen-lg mx-auto px-4 py-8">
                <Filter brands={ brands } brand={ brand } />
                <BrandProducts products={ products } region={ region } />
            </div>
        </>
    )
}

export default Brands