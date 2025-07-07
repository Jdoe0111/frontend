"use client"

import Link from "next/link"
import { useParams, usePathname } from "next/navigation"
import { useEffect, useRef, useState } from "react"

const LOCALES = [
    { code: "en", label: "English (EN)" },
    { code: "fr", label: "French (FR)" },
    { code: "ar", label: "Arabic (AR)" },
]

const LocaleSwitch = ({ className }: { className?: string }) => {
    const { countryCode } = useParams()
    const currentPath = usePathname().split(`/${countryCode}`)[1]
    const [open, setOpen] = useState(false)
    const dropdownRef = useRef<HTMLDivElement>(null);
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
            <button type="button" className="inline-flex items-center font-medium justify-center px-4 py-2 text-sm rounded-lg cursor-pointer hover:bg-[#0001] transition-colors" onClick={ () => setOpen(prev => !prev) }>
                FR
                <svg className="h-3 w-3 ms-2" stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg"><path d="M233.4 406.6c12.5 12.5 32.8 12.5 45.3 0l192-192c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L256 338.7 86.6 169.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l192 192z"></path></svg>
            </button>
            <div className={`z-50 ${ open ? "" : "hidden" } text-body my-4 text-base list-none bg-white divide-y divide-gray-100 rounded-lg shadow-sm absolute bottom-100 left-0`}>
                <ul className="py-2 font-medium" role="none">
                    {
                        LOCALES.map(locale =>
                            <li key={ locale.code }>
                                <Link href={`/${locale.code}${currentPath}`} className="block px-4 py-2 text-sm hover:bg-gray-100 whitespace-nowrap">
                                    { locale.label }       
                                </Link>
                            </li>
                        )
                    }
                </ul>
            </div>
        </div>
    )
}

export default LocaleSwitch
