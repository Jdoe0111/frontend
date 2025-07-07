import { listProducts } from "@lib/data/products"
import { HttpTypes } from "@medusajs/types"
import Tabs from "./tabs"

const categories = [
    "Soins du corps",
    "Soins du visage",
    "hygiène",
    "Soins des cheveux",
]

interface Category {
    [key:string]: string | []
}

const CategoryRail = async ({ collection, region }: { collection: HttpTypes.StoreCollection, region: HttpTypes.StoreRegion}) => {
    const {
    response: { products },
    } = await listProducts({
        regionId: region.id,
        queryParams: {
        collection_id: collection.id,
        fields: "*variants.calculated_price,*categories",
        },
    })
    
    return (
        <Tabs products={ products }/>
    )
}

export default CategoryRail