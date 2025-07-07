"use client"

import { useState } from "react"
import LocaleSwitch from "../locale-switch"
import LocalizedClientLink from "@modules/common/components/localized-client-link"

interface MobileNavbarProps {
    navLinks: {
        name: string
        active: boolean
        to: string
    }[]
}

const MobileNavbar = ({ navLinks }: MobileNavbarProps) => {
    const [open, setOpen] = useState<boolean>(false)
    const handleToggle = () => {
        if (!open)
        {
            setOpen(prev => !prev)
            document.body.classList.add("overflow-hidden", "max-h-screen")
        }
        else 
        {
            setOpen(prev => !prev)
            document.body.classList.remove("overflow-hidden", "max-h-screen")
        }
    }
    return (
        <div className="md:hidden">
            <div className="flex">
                <button className="md:hidden me-4 py-2 px-4 bg-primary-20 rounded-lg flex items-center text-sm font-semibold whitespace-nowrap">
                    <svg className="h-4 w-4 me-2" stroke="currentColor" fill="none" strokeWidth="3" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>
                    Mon Panier
                </button>
                <button type="button" className="inline-flex items-center border border-secondary-20 p-1 w-10 h-10 justify-center text-sm rounded-lg md:hidden hover:bg-secondary-0" onClick={ handleToggle }>
                    <svg className="w-full h-full text-secondary-70" stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg">
                        <path fill="none" strokeLinecap="round" strokeMiterlimit="10" strokeWidth="48" d="M88 152h336M88 256h336M88 360h336"></path>
                    </svg>
                </button>
            </div>
            <div className={`${ open ? "" : "hidden" } absolute md:static min-h-screen md:min-h-fit bg-white top-0 start-0 z-50 w-full md:block md:w-auto`}>
                <div className="flex md:hidden items-center px-2 py-3 text-body">
                    <LocaleSwitch className="me-auto" />
                    <button type="button" className="flex items-center border border-secondary-20 p-1 w-10 h-10 justify-center text-sm rounded-lg hover:bg-secondary-0" onClick={ handleToggle }>
                        <svg className="h-5 w-5" stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg">
                            <path d="m289.94 256 95-95A24 24 0 0 0 351 127l-95 95-95-95a24 24 0 0 0-34 34l95 95-95 95a24 24 0 1 0 34 34l95-95 95 95a24 24 0 0 0 34-34z"></path>
                        </svg>
                    </button>
                </div>

                <ul className="text-sm flex flex-col md:items-center md:p-0 md:flex-row md:space-x-8 rtl:space-x-reverse md:mt-0 md:border-0 md:bg-white dark:bg-gray-800 md:dark:bg-gray-900 dark:border-gray-700">
                    <div className="me-auto hidden md:flex">
                        <button className="flex bg-tertiary-50 px-4 py-2.5 rounded-full items-center">
                            <svg className="h-5 w-5 me-2" stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 20 20" aria-hidden="true" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" d="M3 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 10a1 1 0 011-1h6a1 1 0 110 2H4a1 1 0 01-1-1zM3 15a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd"></path></svg>
                            Toutes les Catégories
                        </button>
                        <button className="ms-3 bg-red-50 border border-red-500 text-red-500 px-4 py-2.5 rounded-full items-center">
                            Nos promotions
                        </button>
                    </div>
                    {
                        navLinks.map(link =>
                            <LocalizedClientLink key={ link.name } href={ link.to }>{ link.name }</LocalizedClientLink>
                        )
                    }
                    <li className="hidden md:block">
                        <button className="py-2 px-4 bg-primary-20 rounded-lg flex items-center text-sm font-semibold">
                            <svg className="h-4 w-4 me-2" stroke="currentColor" fill="none" strokeWidth="3" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>
                            Mon Panier
                        </button>
                    </li>
                </ul>
                <hr className="hidden md:block my-4"/>
            </div>
        </div>
    )
}

export default MobileNavbar