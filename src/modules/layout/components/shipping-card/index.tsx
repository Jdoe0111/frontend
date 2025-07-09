"use client"

import { useEffect, useRef, useState } from "react"
import { useTranslations } from 'next-intl';

const ShippingCard = () => {
    const [isOpen, setIsOpen] = useState(false)
    const backDropRef = useRef<HTMLDivElement | null>(null)
    const t = useTranslations('layout.shipping_card');

    const handleOpen = () => {
        setIsOpen(true)
        document.body.classList.add("overflow-hidden")
    }
    const handleClose = (event: MouseEvent) => {
        event.stopPropagation()
        if (event.target === backDropRef.current)
        {
            setIsOpen(false)
            document.body.classList.remove("overflow-hidden")
        }
    }
    useEffect(() => {
        backDropRef.current?.addEventListener("click", handleClose)
        return () => backDropRef.current?.removeEventListener("click", handleClose)
    }, [])
    return (
        <>
            <button 
                className="text-xs font-semibold italic md:underline md:text-sm uppercase"
                onClick={ handleOpen }
            >
                    {t('free_shipping')}
            </button>
            <div ref={ backDropRef } className={`${ isOpen ? "flex" : "hidden" } justify-center fixed bg-[#0001] w-full h-full z-[60] start-0 top-0 overflow-hidden`}>
                <div className="bg-white py-4 px-6 max-w-lg w-full h-fit text-body rounded-xl mt-8 relative z-[70]">
                    <p className="flex items-center w-fit mx-auto px-2 justify-center uppercase text-lg font-bold text-secondary-70 bg-secondary-0 rounded-lg mb-4">
                        <svg className="h-6 w-6 me-3 text-secondary-70" viewBox="0 0 23 17" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                            <path d="M2.32031 0.0698242H16.3203V4.06982H19.3203L22.3203 8.06982V13.0698H20.3203C20.3203 13.8655 20.0042 14.6285 19.4416 15.1911C18.879 15.7538 18.116 16.0698 17.3203 16.0698C16.5247 16.0698 15.7616 15.7538 15.199 15.1911C14.6364 14.6285 14.3203 13.8655 14.3203 13.0698H8.32031C8.32031 13.8655 8.00424 14.6285 7.44163 15.1911C6.87902 15.7538 6.11596 16.0698 5.32031 16.0698C4.52466 16.0698 3.7616 15.7538 3.19899 15.1911C2.63638 14.6285 2.32031 13.8655 2.32031 13.0698H0.320312V2.06982C0.320312 1.53939 0.531026 1.03068 0.906099 0.655611C1.28117 0.280538 1.78988 0.0698242 2.32031 0.0698242ZM16.3203 5.56982V8.06982H20.7903L18.8203 5.56982H16.3203ZM5.32031 11.5698C4.92249 11.5698 4.54096 11.7279 4.25965 12.0092C3.97835 12.2905 3.82031 12.672 3.82031 13.0698C3.82031 13.4676 3.97835 13.8492 4.25965 14.1305C4.54096 14.4118 4.92249 14.5698 5.32031 14.5698C5.71814 14.5698 6.09967 14.4118 6.38097 14.1305C6.66228 13.8492 6.82031 13.4676 6.82031 13.0698C6.82031 12.672 6.66228 12.2905 6.38097 12.0092C6.09967 11.7279 5.71814 11.5698 5.32031 11.5698ZM17.3203 11.5698C16.9225 11.5698 16.541 11.7279 16.2597 12.0092C15.9783 12.2905 15.8203 12.672 15.8203 13.0698C15.8203 13.4676 15.9783 13.8492 16.2597 14.1305C16.541 14.4118 16.9225 14.5698 17.3203 14.5698C17.7181 14.5698 18.0997 14.4118 18.381 14.1305C18.6623 13.8492 18.8203 13.4676 18.8203 13.0698C18.8203 12.672 18.6623 12.2905 18.381 12.0092C18.0997 11.7279 17.7181 11.5698 17.3203 11.5698ZM7.32031 10.0698L13.3203 4.06982L11.9103 2.64982L7.32031 7.23982L5.23031 5.14982L3.82031 6.56982L7.32031 10.0698Z"/>
                        </svg>
                        {t('conditions')}
                    </p>
                    <ul className="space-y-2">
                        <li className="ms-4 list-disc space-x-2 space-x-reverse">
                            <span className="font-bold text-base uppercase">{t('casablanca_center')}</span>
                            <span className="text-sm font-bold">{t('casablanca_center_shipping')}</span>
                        </li>
                        <li className="ms-4 list-disc space-x-2 space-x-reverse">
                            <span className="font-bold text-base uppercase">{t('casablanca_region')}</span>
                            <span className="text-sm font-bold">{t('casablanca_region_shipping')}</span>
                            <span className="block text-sm">{t('casablanca_region_fee')}</span>
                        </li>
                        <li className="ms-4 list-disc space-x-2 space-x-reverse">
                            <span className="font-bold text-base uppercase">{t('outside_casablanca')}</span>
                            <span className="text-sm font-bold">{t('outside_casablanca_shipping')}</span>
                            <span className="block text-sm">{t('outside_casablanca_fee')}</span>
                        </li>
                    </ul>
                </div>
            </div>
        </>
    )
}

export default ShippingCard