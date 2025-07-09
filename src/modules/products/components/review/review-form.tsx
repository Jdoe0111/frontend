'use client'

import { sdk } from '@lib/config'
import { useState } from 'react'
import { useTranslations } from 'next-intl';

interface ReviewData {
  rating: number
  title: string
  content: string
  full_name: string
  email: string
  productId?: string
}

const ReviewForm = ({ productId }: { productId: string }) => {
  const t = useTranslations('review_form');
  const [formData, setFormData] = useState<ReviewData>({
    rating: 0,
    title: '',
    content: '',
    full_name: '',
    email: '',
    productId,
  })
  const [error, setError] = useState<Partial<ReviewData>>({})
  const [message, setMessage] = useState<string | null>(null)
  const [hoveredStar, setHoveredStar] = useState(0)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    // Basic validation
    if (!formData.rating || !formData.title || !formData.content || !formData.full_name || !formData.email) {
      return
    }
    await sdk.client.fetch('/store/review', {
      method: "POST",
      body: formData
    })
    setMessage(t('success_message'))
    // Reset form
    setFormData({
      rating: 0,
      title: '',
      content: '',
      full_name: '',
      email: ''
    })
  }

  const handleStarClick = (rating: number) => {
    setFormData(prev => ({ ...prev, rating }))
  }

  const handleStarHover = (rating: number) => {
    setHoveredStar(rating)
  }

  const handleStarLeave = () => {
    setHoveredStar(0)
  }

  const renderStars = () => {
    return Array.from({ length: 5 }, (_, index) => {
      const starValue = index + 1
      const isFilled = starValue <= (hoveredStar || formData.rating)
      
      return (
        <button
          key={index}
          type="button"
          onClick={() => handleStarClick(starValue)}
          onMouseEnter={() => handleStarHover(starValue)}
          onMouseLeave={handleStarLeave}
          className={`text-3xl transition-colors duration-200 ${
            isFilled ? 'text-yellow-400' : 'text-gray-300'
          } hover:text-yellow-400 rounded`}
          aria-label={`Rate ${starValue} stars`}
        >
          ★
        </button>
      )
    })
  }

  return (
    message ? 
    <p className="text-mute text-center">{ message }</p> :
    <form onSubmit={handleSubmit} className="space-y-6 border rounded-xl p-10">
      {/* Star Rating */}
      <div>
        <label className="block text-sm font-medium text-tertiary-90 mb-2">
          {t('rating_label')}
        </label>
        <div className="flex gap-1">
          {renderStars()}
        </div>
        {/* {formData.rating > 0 && (
          <p className="text-sm text-gray-600 mt-1">
            You rated {formData.rating} out of 5 stars
          </p>
        )} */}
      </div>

      {/* Title Input */}
      <div>
        <label htmlFor="title" className="block text-sm font-medium text-tertiary-90 mb-2">
          {t('title_label')}
        </label>
        <input
          type="text"
          id="title"
          value={formData.title}
          onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
          className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm"
          placeholder={t('title_placeholder')}
          required
        />
      </div>

      {/* Review Textarea */}
      <div>
        <label htmlFor="content" className="block text-sm font-medium text-tertiary-90 mb-2">
          {t('content_label')}
        </label>
        <textarea
          id="content"
          rows={5}
          value={formData.content}
          onChange={(e) => setFormData(prev => ({ ...prev, content: e.target.value }))}
          className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm resize-vertical"
          placeholder={t('content_placeholder')}
          required
        />
      </div>

      {/* Name and Email */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label htmlFor="full_name" className="block text-sm font-medium text-tertiary-90 mb-2">
            {t('full_name_label')}
          </label>
          <input
            type="text"
            id="full_name"
            value={formData.full_name}
            onChange={(e) => setFormData(prev => ({ ...prev, full_name: e.target.value }))}
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm"
            placeholder={t('full_name_placeholder')}
            required
          />
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-medium text-tertiary-90 mb-2">
            {t('email_label')}
          </label>
          <input
            type="email"
            id="email"
            value={formData.email}
            onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm"
            placeholder={t('email_placeholder')}
            required
          />
        </div>
      </div>

      {/* Submit Button */}
      <div>
        <button
          type="submit"
          className="w-72 mx-auto block bg-secondary-70 text-white py-3 px-4 rounded-md hover:bg-secondary-90 transition-colors duration-200 font-medium"
        >
          {t('submit')}
        </button>
      </div>
    </form>
  )
}

export default ReviewForm