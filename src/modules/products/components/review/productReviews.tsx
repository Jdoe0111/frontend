"use client"

import { useState } from "react"
import { useTranslations } from 'next-intl';

const ProductReviews = ({ reviews, count, limit }) => {
    const t = useTranslations('review_form');
    const [_reviews, setReviews] = useState(reviews.slice(0, limit))
    const handleClick = () => setReviews(reviews)
    return (
        <div className="mb-4">
            <h2 className="text-2xl font-bold text-center mb-8">{t('reviews_title')}</h2>
            {
                count > 0 ?
                _reviews.map(review =>
                    <div key={ review.id } className="border-b pb-4 mb-4">
                        <div className="flex mb-2">
                        <span>{ review.full_name }</span>
                        <span className="mx-3">|</span>
                        <div className="flex items-center gap-0.5 me-3">
                            {
                                Array.from({ length: 5 }, (_, index) => 
                                    review.rating >= index + 1 ?
                                    <svg key={ index } className="h-4 w-4 mx-auto text-body" viewBox="0 0 16 15" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M7.60634 0.222137L9.9015 5.05428L15.207 5.74405L11.32 9.41969L12.3037 14.6787L7.60634 12.1177L2.90943 14.6787L3.89313 9.41969L0.00619507 5.74405L5.31165 5.05428L7.60634 0.222137Z"/>
                                    </svg> :
                                    <svg key={ index } className="h-4 w-4 mx-auto" viewBox="0 0 16 15" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                                        <path fillRule="evenodd" clipRule="evenodd" d="M7.60634 0.222137L9.9015 5.05428L15.207 5.74405L11.32 9.41969L12.3037 14.6787L7.60634 12.1177L2.90943 14.6787L3.89313 9.41969L0.00619507 5.74405L5.31165 5.05428L7.60634 0.222137ZM7.60634 2.41118L6.15966 5.45716C6.02302 5.74546 5.7488 5.94455 5.43232 5.98587L2.08818 6.42021L4.5383 8.73744C4.77026 8.95672 4.87497 9.27883 4.81627 9.59249L4.19599 12.9075L7.15698 11.2932C7.4373 11.1406 7.77585 11.1406 8.05617 11.2932L11.0172 12.9075L10.3969 9.59249C10.3382 9.27883 10.4429 8.95672 10.6749 8.73744L13.125 6.42021L9.78036 5.98587C9.46388 5.94455 9.19013 5.74546 9.05302 5.45716L7.60634 2.41118Z"/>
                                    </svg>
                                )
                            }
                        </div>
                        <span>{ new Date(review.created_at).toLocaleDateString('fr-FR').replaceAll('/', '-') }</span>
                        </div>
                        <p className="text-sm text-gray-500">{ review.content }</p>
                    </div>
                ) :
                <p>{t('no_reviews')}</p>
            }
            {
                count > _reviews.length &&
                <button className="px-4 py-2 mx-auto block border border-body rounded-full text-sm font-bold" onClick={ handleClick }>{t('see_all')}</button>
            }
        </div>
    )
}

export default ProductReviews