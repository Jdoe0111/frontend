"use client"

import { Customer } from "@medusajs/js-sdk/dist/admin/customer"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { useParams, usePathname } from "next/navigation"
import { useEffect, useRef, useState } from "react"
import { useTranslations } from 'next-intl';

const UserMenu = ({ className }: { className?: string }) => {
    const { countryCode } = useParams()
    const currentPath = usePathname().split(`/${countryCode}`)[1]
    const [open, setOpen] = useState(false)
    const dropdownRef = useRef<HTMLDivElement>(null);
    const t = useTranslations('layout.user_menu');
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);
    return (
        <div ref={ dropdownRef } className={`relative z-50 text-current ${ className }`}>
            <button type="button" className="inline-flex items-center font-medium justify-center px-4 py-2 text-xs rounded-lg cursor-pointer hover:bg-[#0001] transition-colors" onClick={ () => setOpen(prev => !prev) }>
                <svg className="h-4 w-4 me-1" viewBox="0 0 17 15" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M8.16058 9.43046C9.09178 9.43569 10.0036 9.16444 10.7805 8.65108C11.5574 8.13772 12.1645 7.40534 12.5249 6.54669C12.8853 5.68804 12.9828 4.74175 12.805 3.82767C12.6271 2.91359 12.1821 2.07285 11.5261 1.41191C10.8701 0.750981 10.0327 0.299595 9.11997 0.114924C8.20725 -0.0697476 7.26026 0.0206044 6.39893 0.374536C5.5376 0.728469 4.80068 1.33006 4.2815 2.10311C3.76233 2.87617 3.48425 3.78591 3.48249 4.71712C3.48003 5.33382 3.59909 5.94495 3.83288 6.51561C4.06667 7.08627 4.41061 7.60528 4.84504 8.04299C5.27947 8.48069 5.79588 8.82851 6.36477 9.06658C6.93367 9.30464 7.54389 9.42829 8.16058 9.43046ZM8.16058 1.41339C8.81469 1.41012 9.45505 1.60109 10.0005 1.96212C10.546 2.32314 10.972 2.83797 11.2246 3.44135C11.4772 4.04473 11.545 4.70952 11.4194 5.35147C11.2938 5.99341 10.9804 6.58363 10.519 7.04732C10.0577 7.51101 9.46904 7.8273 8.82773 7.95612C8.18642 8.08494 7.5213 8.02049 6.91666 7.77093C6.31202 7.52137 5.79507 7.09794 5.43131 6.55429C5.06756 6.01064 4.87337 5.37124 4.87336 4.71712C4.87306 3.84358 5.21874 3.00548 5.83477 2.38614C6.4508 1.7668 7.28705 1.41665 8.16058 1.41229V1.41339ZM10.3344 9.88307C10.2215 9.84854 10.1017 9.84316 9.98621 9.86742C9.87068 9.89168 9.76316 9.9448 9.67369 10.0218L8.16058 11.3081L6.64747 10.0218C6.55759 9.94552 6.45008 9.89286 6.3347 9.86863C6.21931 9.84439 6.0997 9.84936 5.98672 9.88307C5.01322 10.1958 0.161133 11.8653 0.161133 14.2881C0.161714 14.4725 0.235227 14.6491 0.365624 14.7795C0.496022 14.9099 0.672712 14.9835 0.85712 14.984H15.4673C15.6518 14.9835 15.8284 14.9099 15.9588 14.7795C16.0892 14.6491 16.1628 14.4725 16.1633 14.2881C16.16 11.8653 11.3079 10.1969 10.3344 9.88307ZM1.92202 13.5866C3.13816 12.5698 4.54574 11.807 6.06161 11.3433L7.71348 12.7518C7.83868 12.8612 7.99929 12.9214 8.16554 12.9214C8.33178 12.9214 8.49239 12.8612 8.6176 12.7518L10.2695 11.3433C11.7794 11.8211 13.1843 12.5825 14.409 13.5866H1.92202Z" fill="white"/>
                </svg>
                {t('account')}
            </button>
            <div className={`z-50 ${ open ? "" : "hidden" } text-body my-4 text-base list-none bg-white divide-y divide-gray-100 rounded-lg shadow-sm absolute bottom-100 left-0`}>
                <ul className="py-2 font-medium w-28" role="none">
                    <li>
                        <LocalizedClientLink href="/account">
                            <button className="px-4 text-sm whitespace-nowrap py-2 w-full text-start hover:text-body hover:bg-gray-100" onClick={ () => setOpen(false) }>
                                {t('profile')}
                            </button>
                        </LocalizedClientLink>
                    </li>
                </ul>
            </div>
        </div>
    )
}

export default UserMenu
