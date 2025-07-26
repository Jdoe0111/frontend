import { listProducts } from "@lib/data/products"
import { HttpTypes } from "@medusajs/types"
import Tabs from "./tabs"
import { getLocale } from "next-intl/server"
import { listCategories } from "@lib/data/categories"

const categories = [
    "Soins du corps",
    "Soins du visage",
    "hygiène",
    "Soins des cheveux",
]

interface Category {
    [key:string]: string | []
}

const getPopular: any = (categories: any[]) => {
    const cats = []
    for (const category of categories)
    {
        if (category.metadata.is_popular) cats.push(category)
        if (category.category_children.length > 0) cats.push(...getPopular(category.category_children))
    }
    return cats
}

const CategoryRail = async () => {
    const categories = await listCategories()
    const popularCategories = categories ? getPopular(categories) : []
    const locale = await getLocale()
    return (
        <Tabs categories={ popularCategories } locale={ locale }/>
    )
}

export default CategoryRail