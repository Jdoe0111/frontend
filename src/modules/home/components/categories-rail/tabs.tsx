"use client"

import ProductPreview from "@modules/products/components/product-preview"
import { useTranslations } from "next-intl"
import { useState } from "react"

const Tabs = ({ categories, locale }) => {
    // const categories: string[] = Array.from(new Set(products.map(product => product.categories?.[0].name)))
    const [selectedCategory, setSelectedCategory] = useState<string>(categories[0]?.id || null)
    const [products, setProducts] = useState(categories[0]?.products || [])
    const tCategories = useTranslations("categories")
    const handleClick = (id: string) => {
        const [category] = categories.filter(category => category.id === id)
        setSelectedCategory(id)
        setProducts(category?.products)
    }
    if (categories.length === 0) return null
    return (
        <div className="max-w-screen-lg mx-auto py-8 px-4">
            <h4 className="text-3xl font-bold text-center">{ tCategories('popular') }</h4>
            <ul className="grid grid-cols-2 md:flex justify-center items-center gap-4 my-8">
                {
                    categories.map(category =>
                        category.id === selectedCategory ?
                        <li key={ category.id }>
                            <button className="bg-primary-70 text-white font-bold text-sm py-2.5 px-7 w-full md:w-fit rounded-full capitalize" onClick={ () => handleClick(category.id) }>{ locale !== "fr" ? JSON.parse(category.metadata?.translation)?.[locale]?.title : category.name }</button>
                        </li> :
                        <li key={ category.id }>
                            <button className="bg-tertiary-50 text-body font-bold text-sm py-2.5 px-7 w-full md:w-fit rounded-full capitalize" onClick={ () => handleClick(category.id) }>{ locale !== "fr" ? JSON.parse(category.metadata?.translation)?.[locale]?.title : category.name }</button>
                        </li>
                    )
                }
            </ul>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-5">
                {
                    products &&
                    products.map(product =>
                        <ProductPreview key={ product.id } product={ product } locale={ locale }/>
                    )
                }
            </div>
        </div>
    )
}

export default Tabs