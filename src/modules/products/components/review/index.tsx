import { listReviews } from "@lib/data/reviews"
import ReviewForm from "./review-form"
import ProductReviews from "./productReviews"
import { getTranslations } from "next-intl/server"

const Review = async ({ productId, reviews }: { productId: string, reviews: [] }) => {
    const _reviews = reviews.filter(review => review.approved)
    const t = await getTranslations("review_form")
    return (
        <div className="max-w-screen-lg mx-auto px-4 py-8">
            <ProductReviews reviews={ _reviews } count={ _reviews?.length } limit={ 4 }/>
            <h2 className="text-2xl font-bold text-center my-8">{ t('title') }</h2>
            <ReviewForm productId={ productId }/>
        </div>
    )
}

export default Review