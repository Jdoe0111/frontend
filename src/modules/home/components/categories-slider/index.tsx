import { listCategories } from "@lib/data/categories"
import CardsSlider from "@modules/home/templates/cards-slider"
import { getLocale } from "next-intl/server"

const categories = [
    { name: "Solaires", image: "images/categories/solaires.png" },
    { name: "Soins du visage", image: "images/categories/soins_du_visage.png" },
    { name: "Soins du cheveux", image: "images/categories/soins_du_cheveux.png" },
    { name: "Bébé & maman", image: "ima ges/categories/bébé_&_maman.png" },
    { name: "Soins du corps", image: "images/categories/soins_du_corps.png" },
    { name: "Maquillage", image: "images/categories/maquillage.jpg" },
    { name: "Hygiène ", image: "images/categories/hygiène.png" },
    { name: "Sante", image: "images/categories/sante.png" },
    { name: "Compliments alimentaires", image: "images/categories/compliments_alimentaires.jpg" },
]

const CategoriesSlider = async () => {
    const categories = await listCategories().then(cats => cats.filter(cat => cat.parent_category_id === null))
    const locale = await getLocale()
    const url = process.env.BACKEND_URL
    
    return (
        <div className="hidden md:block mb-4">
            <CardsSlider slidesLength={ categories.length }>
                {
                    categories.map(category =>
                        <a href={`store?category=${ category.id }`} key={ category.id }>
                            <div className="flex items-center h-full text-sm font-semibold">
                                {
                                    category.metadata?.image ?
                                    <img src={ `${ url }${ category.metadata?.image as string }` } alt={ category.name } className="w-12 h-12 object-contain rounded-xl me-3"/> :
                                    null
                                }
                                <span className="whitespace-nowrap">{ locale === "fr" ? category.name : JSON.parse(category.metadata?.translation)?.[locale]?.title }</span>
                            </div>
                        </a>
                    )
                }
            </CardsSlider>
        </div>
    )
}

export default CategoriesSlider