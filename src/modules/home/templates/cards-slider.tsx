"use client"

import { useEffect, useState } from "react"

interface SlidesPerView {
    mobile: number
    desktop: number
}

type SectionSliderProps = {
  title?: string
  slidesLength: number
  slidesPerView?: SlidesPerView
  children: React.ReactNode
}

const CardsSlider = ({ title, slidesLength,  slidesPerView, children }: SectionSliderProps) => {
    const [slides, setSlides] = useState<number>(5)
    const maxOffset = Math.ceil((slidesLength - slides) / slides)
    const [offset, setOffset] = useState<number>(0)
    const translateX = -(offset * (100))
    const goToNext = () => setOffset(prev => prev < maxOffset ? prev + 1 : prev)
    const goToPrevious = () => setOffset(prev => prev > 0 ? prev - 1 : prev)
    // const gotTo = (index: number) => setOffset(index)
    useEffect(() => {
        const updateSlidesPerView = () => {
            if (window.innerWidth < 768) setSlides(slidesPerView?.mobile || 2)
            else setSlides(slidesPerView?.desktop || 5)
        }
        updateSlidesPerView()

        window.addEventListener("resize", updateSlidesPerView)

        return () => window.removeEventListener("resize", updateSlidesPerView)
        
    }, [slides])
    return (
        <div className="relative max-w-screen-lg mx-auto px-4 py-1">
            <div className="flex items-center justify-between">
                {
                    title &&
                    <h4 className="text-2xl md:text-3xl font-bold">{ title }</h4>
                }
                <div>
                    <button type="button" className="absolute z-20 top-1/2 -translate-y-1/2 start-4 flex rounded-full w-7 h-7 bg-tertiary-50 items-center disabled:pointer-events-none justify-center cursor-pointer group" onClick={ goToPrevious }>
                        <span className="inline-flex items-center justify-center w-10 h-10 rounded-full group-hover:bg-white/50">
                            <svg className="w-3 h-3 text-body dark:text-gray-800 rtl:rotate-180" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 6 10">
                                <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M5 1 1 5l4 4"/>
                            </svg>
                        </span>
                    </button>
                    <button type="button" className="absolute z-20 top-1/2 -translate-y-1/2 end-4 flex rounded-full w-7 h-7 bg-tertiary-50 items-center disabled:pointer-events-none justify-center cursor-pointer group" onClick={ goToNext }>
                        <span className="inline-flex items-center justify-center w-10 h-10 rounded-full group-hover:bg-white/50">
                            <svg className="w-3 h-3 text-body dark:text-gray-800 rtl:rotate-180" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 6 10">
                                <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="m1 9 4-4-4-4"/>
                            </svg>
                        </span>
                    </button>
                </div>
            </div>
            <div className="px-8 overflow-hidden">
                <div className={`flex [&>*]:px-2 [&>*]:flex-shrink-0 [&>*]:w-1/2 [&>*]:md:w-1/5 relative max-w-full transition-all duration-500`} style={{ transform: `translateX(${ translateX }%)` }}>
                    { children }
                </div>
            </div>
            {/* <div className="flex space-x-3 w-fit mx-auto">
                {
                    Array.from({ length: maxOffset + 1 }, (_, i) => i).map(indicator =>
                        <button 
                            key={ indicator } 
                            className={`flex w-3 h-3 transition-colors duration-200 ${ offset === indicator ? "bg-secondary-70" : "bg-gray-200" } rounded-full`} 
                            onClick={ () => gotTo(indicator) }></button>
                    )
                }
            </div> */}
        </div>
    )
}

export default CardsSlider