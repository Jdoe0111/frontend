"use client"

import Minus from "@modules/common/icons/Minus"
import Plus from "@modules/common/icons/Plus"
import { useRef, useState } from "react"
import { useTranslations } from 'next-intl';

const MAX_ITEMS = 5

const Accordion = ({ items, locale }) => {
    const t = useTranslations('review_form');
    const [faqs, setFaqs] = useState(items.slice(0, MAX_ITEMS))
    const [target, setTarget] = useState(null)
    const handleOpen = (id: string) => setTarget(prev => prev === id ? null : id)
    const handleShowAll = () => setFaqs(items)
    const accordionRef = useRef<HTMLDivElement | null>(null)
    return (
        <>
            <div ref={ accordionRef } className="space-y-2">
                {
                    faqs.map(item =>
                        <div key={ item.id } className={`border ${ target === item.id ? "" : "border-t-0" }`}>
                            <button className="px-6 py-3 w-full border-b" onClick={ () => handleOpen(item.id) }>
                                <div className="flex items-center gap-3">
                                    {
                                        target === item.id
                                        ? <Minus />
                                        : <Plus />
                                    }
                                    <span className="font-bold">
                                        { item[`question${ locale !== "fr" ? `_${ locale }` : '' }`] }
                                    </span>
                                </div>
                            </button>
                            <div className={`${ target === item.id ? "max-h-fit" : "max-h-0" } overflow-hidden`}>
                                <div className="px-6 py-3 text-mute">
                                    <p>{ item[`answer${ locale !== "fr" ? `_${ locale }` : '' }`] }</p>
                                </div>
                            </div>
                        </div>
                    )
                }
            </div>
            {
                items.length > faqs.length &&
                <button className="px-4 py-2 mt-8 mx-auto block border border-body rounded-full text-sm font-bold" onClick={ handleShowAll }>{t('see_all_faq')}</button>
            }
        </>
    )
}

export default Accordion