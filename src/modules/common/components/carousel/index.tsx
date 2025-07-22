"use client"

import { useState } from "react"
import { useTranslations } from 'next-intl';

interface Slide {
    id: string | number
    title: string
    description: string
    image: string
    buttonText: string
}

interface CarouselProps {
    slides: Slide[]
    locale: string
}

const Carousel = ({ slides, locale }: CarouselProps) => {
    const maxIndex = slides.length - 1
    const [currentIndex, setCurrentIndex] = useState<number>(0)
    const t = useTranslations('common.carousel');
    const goToNext = () => setCurrentIndex(prev => prev < maxIndex ? prev + 1 : prev)
    const goToPrevious = () => setCurrentIndex(prev => prev > 0 ? prev - 1 : prev)
    const goToSlide = (index: number) => setCurrentIndex(index)
    return (
        <div className="w-full">
            <div className="relative max-w-screen-lg mx-auto h-[600] flex rounded-lg md:h-96 overflow-hidden">
                {
                    slides.map((slide, index) =>
                        <div key={ slide.id } className={`absolute px-4 md:px-16 flex items-center transition-all duration-300 ease-in-out h-full min-w-full ${ index === currentIndex ? "translate-x-0" : index < currentIndex ? "-translate-x-full" : "translate-x-full" }`}>
                            <div className="md:flex items-center gap-8 w-full">
                                <div className="order-2 mb-4 md:mb-0 flex-1 overflow-hidden">
                                    <img src={ slide.image } className="min-h-full min-w-full rounded-md"/>
                                </div>
                                <div className="order-1 flex-1 w-full">
                                    <div className="flex flex-col justify-center w-full text-white">
                                        <h2 className="text-2xl lg:text-3xl min-w-full font-bold mb-4 uppercase">
                                            { `${ locale !== "fr" ? slide[`title_${ locale }`] : slide.title }` }
                                        </h2>
                                        <p className="mb-6 text-sm lg:text-base leading-relaxed">
                                            { `${ locale !== "fr" ? slide[`description_${ locale }`] : slide.description }` }
                                        </p>
                                        <button className="flex mb-4 md:mb-0 items-center justify-center bg-secondary-70 text-white px-6 py-2 w-full rounded-full font-semibold self-start">
                                            {t('discover_now')}
                                            <svg className="w-2.5 h-2.5 ms-2 text-white rtl:rotate-180" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 6 10">
                                                <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m1 9 4-4-4-4"/>
                                            </svg>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )
                }
                {/* Slider controls */}
                <button type="button" disabled={ currentIndex <= 0 } className="hidden md:flex absolute top-0 ltr:translate-x-1/2 start-0 z-30 items-center disabled:pointer-events-none justify-center h-full cursor-pointer group" onClick={ goToPrevious }>
                    <span className="inline-flex items-center justify-center w-10 h-10 rounded-full group-hover:bg-white/50">
                        <svg className="w-4 h-4 text-white dark:text-gray-800 rtl:rotate-180" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 6 10">
                            <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 1 1 5l4 4"/>
                        </svg>
                    </span>
                </button>
                <button type="button" disabled={ currentIndex >= maxIndex } className="hidden md:flex absolute top-0 ltr:-translate-x-1/2 end-0 z-30 items-center disabled:pointer-events-none justify-center h-full cursor-pointer group" onClick={ goToNext }>
                    <span className="inline-flex items-center justify-center w-10 h-10 rounded-full group-hover:bg-white/50">
                        <svg className="w-4 h-4 text-white dark:text-gray-800 rtl:rotate-180" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 6 10">
                            <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m1 9 4-4-4-4"/>
                        </svg>
                    </span>
                </button>
                {/* Mobile controller */}
                <button type="button" disabled={ currentIndex <= 0 } className="md:hidden flex absolute bottom-2 translate-x-1/2 start-0 z-30 items-center disabled:pointer-events-none justify-center cursor-pointer group" onClick={ goToPrevious }>
                    <span className="inline-flex items-center justify-center w-10 h-10 rounded-full group-hover:bg-white/50">
                        <svg className="w-4 h-4 text-white dark:text-gray-800 rtl:rotate-180" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 6 10">
                            <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 1 1 5l4 4"/>
                        </svg>
                    </span>
                </button>
                {/* Slider indicators */}
                <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex space-x-2 rtl:space-x-reverse">
                    {
                        slides.map((_, index) => (
                            <button key={ index } onClick={ () => goToSlide(index) } className={`w-8 h-1 rounded-full transition-all duration-300 ${ index === currentIndex ? 'bg-white shadow-lg' : 'bg-white/50 hover:bg-white/70'}`} />
                        ))
                    }
                </div>
                {/* Mobile controller */}
                <button type="button" disabled={ currentIndex >= maxIndex } className="md:hidden flex absolute bottom-2 -translate-x-1/2 end-0 z-30 items-center disabled:pointer-events-none justify-center cursor-pointer group" onClick={ goToNext }>
                    <span className="inline-flex items-center justify-center w-10 h-10 rounded-full group-hover:bg-white/50">
                        <svg className="w-4 h-4 text-white dark:text-gray-800 rtl:rotate-180" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 6 10">
                            <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m1 9 4-4-4-4"/>
                        </svg>
                    </span>
                </button>
            </div>
        </div>
    )
}

export default Carousel