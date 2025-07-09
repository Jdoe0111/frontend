"use client"

import ProductPreview from "@modules/products/components/product-preview"
import { useEffect, useState } from "react"

const Tabs = ({ products, locale }) => {
    const categories: string[] = Array.from(new Set(products.map(product => product.categories?.[0].name)))
    const [selectedCategory, setSelectedCategory] = useState()
    const [cateProducts, setCateProducts] = useState([])
    
    const handleClick = (name) => {
        const filteredProducts = products.filter(product => product.categories[0]?.name === name)
        setSelectedCategory(name)
        setCateProducts(filteredProducts)
    }

    useEffect(() => {
        handleClick(categories?.[0])
    }, [])
    return (
        <div className="max-w-screen-lg mx-auto py-8 px-4">
            <h4 className="text-3xl font-bold text-center">Catégories Populaires</h4>
            <ul className="grid grid-cols-2 md:flex justify-center items-center gap-4 my-8">
                {
                    categories.map(category =>
                        category === selectedCategory ?
                        <li key={ category }>
                            <button className="bg-primary-70 text-white font-bold text-sm py-2.5 px-7 w-full md:w-fit rounded-full capitalize" onClick={ () => handleClick(category) }>{ category }</button>
                        </li> :
                        <li key={ category }>
                            <button className="bg-tertiary-50 text-body font-bold text-sm py-2.5 px-7 w-full md:w-fit rounded-full capitalize" onClick={ () => handleClick(category) }>{ category }</button>
                        </li>
                    )
                }
            </ul>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-5">
                {
                    cateProducts &&
                    cateProducts.map(product =>
                        <ProductPreview key={ product.id } product={ product } locale={ locale }/>
                    )
                }
            </div>
        </div>
    )
}

export default Tabs