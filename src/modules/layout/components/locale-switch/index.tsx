"use client"

import { getLocale } from "next-intl/server"
import { useParams, usePathname } from "next/navigation"
import { useEffect, useRef, useState } from "react"
import { useTranslations } from 'next-intl';

const LocaleSwitch = ({ className }: { className?: string }) => {
    const [open, setOpen] = useState(false)
    const [locale, setLocale] = useState<string | null>(null)
    const dropdownRef = useRef<HTMLDivElement>(null);
    const t = useTranslations('layout.locale_switch');
    const LOCALES = [
        { code: "en", label: t('en') },
        { code: "fr", label: t('fr') },
        { code: "ar", label: t('ar') },
    ];
    const handleLocaleChange = (locale: string) => {
        document.cookie = `lang=${ locale }; path=/`
        setLocale(locale)
        setOpen(false)
        window.location.reload()
    }
    useEffect(() => {
        (async () => {
            const locale = document.cookie.match(/lang=(\w{2})/)?.[1] || "fr"
            setLocale(locale)
        })()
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
                { locale?.toUpperCase() }
                <svg className="h-3 w-3 ms-2" stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg"><path d="M233.4 406.6c12.5 12.5 32.8 12.5 45.3 0l192-192c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L256 338.7 86.6 169.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l192 192z"></path></svg>
            </button>
            <div className={`z-50 ${ open ? "" : "hidden" } text-body my-4 text-base list-none bg-white divide-y divide-gray-100 rounded-lg shadow-sm absolute bottom-100 left-0`}>
                <ul className="py-2 font-medium" role="none">
                    {
                        LOCALES.map(locale =>
                            <li key={ locale.code }>
                                <button onClick={ () => handleLocaleChange(locale.code) } className="block px-4 py-2 text-sm hover:bg-gray-100 whitespace-nowrap">
                                    { locale.label }       
                                </button>
                            </li>
                        )
                    }
                </ul>
            </div>
        </div>
    )
}

export default LocaleSwitch
