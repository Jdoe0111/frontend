import { listCategories } from "@lib/data/categories"
import CategoriesSlider from "@modules/home/components/categories-slider"
import ContactCard from "@modules/layout/components/contact-card"
import LocaleSwitch from "@modules/layout/components/locale-switch"
import MobileNavbar from "@modules/layout/components/mobile-navbar"
import Search from "@modules/layout/components/search"
import Link from "next/link"
import TopBar from "../top-bar"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import AllCategories from "@modules/layout/components/all-categories"
import { retrieveCustomer } from "@lib/data/customer"
import { retrieveCart } from "@lib/data/cart"
import PromotionsBtn from "@modules/layout/components/promotions-btn"
import { getLocale, getTranslations } from 'next-intl/server';

export default async function Nav() {
// const regions = await listRegions().then((regions: StoreRegion[]) => regions)
    const t = await getTranslations('layout.nav');
    const categories = await listCategories()
    const customer = await retrieveCustomer().catch(() => null)    
    const { items } = await retrieveCart() || {}
    const locale = await getLocale()
        
    const navLinks = [
        { name: t('home'), active: true, to: "/" },
        { name: t('shop_by_brand'), active: false, to: "/brands" },
        // { name: t('about_us'), active: false, to: "/about" },
        { name: t('contact'), active: false, to: "/contact" },
    ]
    return (
        <>
            <TopBar customer={ customer }/>
            <nav className="bg-white relative z-[49]">
                <div className="max-w-screen-lg flex items-center md:block mx-auto p-4">
                    <div className="w-full flex flex-wrap items-center justify-between">
                        <a href="/" className="text-lg font-semibold">
                            <img src="/images/logo.svg" alt="Logo" className="max-h-11"/>
                        </a>
                        <Search className="hidden md:flex" categories={ categories } locale={ locale }/>
                        <ContactCard className="hidden md:block"/>
                    </div>
                    <hr className="hidden md:block my-4"/>
                    <div className="hidden md:block absolute md:static min-h-screen md:min-h-fit bg-white top-0 start-0 z-50 w-full md:w-auto">
                        <div className="flex md:hidden items-center px-2 py-3 text-body">
                            <LocalizedClientLink href="/cart" className="relative py-2 px-4 bg-primary-20 rounded-lg flex items-center text-sm font-semibold">
                                <svg className="h-4 w-4 me-2" stroke="currentColor" fill="none" strokeWidth="3" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>
                                {t('my_cart')}
                                {
                                    items && items.length > 0 &&
                                    <div className="absolute inline-flex items-center justify-center w-2 h-2 text-xs font-bold text-white bg-red-500 rounded-full -top-0.5 -end-0.5"></div>
                                }
                            </LocalizedClientLink>
                            <LocaleSwitch className="ms-auto me-2" />
                        </div>

                        <ul className="text-sm flex flex-col md:items-center md:p-0 md:flex-row md:space-x-6 rtl:space-x-reverse md:mt-0 md:border-0 md:bg-white dark:bg-gray-800 md:dark:bg-gray-900 dark:border-gray-700">
                            <div className="me-auto hidden md:flex">
                                {/* <button className="flex bg-tertiary-50 px-4 py-2.5 rounded-full items-center">
                                    <svg className="h-5 w-5 me-2" stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 20 20" aria-hidden="true" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" d="M3 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 10a1 1 0 011-1h6a1 1 0 110 2H4a1 1 0 01-1-1zM3 15a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd"></path></svg>
                                    Toutes les Catégories
                                </button> */}
                                <AllCategories categories={ categories } locale={ locale }/>
                                <PromotionsBtn />
                            </div>
                            {
                                navLinks.map(link =>
                                    <LocalizedClientLink key={ link.name } href={ link.to }>{ link.name }</LocalizedClientLink>
                                )
                            }
                            <li className="hidden md:block">
                                <LocalizedClientLink href="/cart" className="relative py-2 px-4 bg-primary-20 rounded-lg flex items-center text-sm font-semibold">
                                    <svg className="h-4 w-4 me-2" stroke="currentColor" fill="none" strokeWidth="3" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>
                                    {t('my_cart')}
                                    {
                                        items && items.length > 0 &&
                                        <div className="absolute inline-flex items-center justify-center w-2 h-2 text-xs font-bold text-white bg-red-500 rounded-full -top-0.5 -end-0.5"></div>
                                    }
                                </LocalizedClientLink>
                            </li>
                        </ul>
                        <hr className="hidden md:block mt-4"/>
                    </div>
                    <MobileNavbar navLinks={ navLinks } />
                </div>
                {/* <Search className="flex max-w-screen-lg mx-auto md:hidden mb-4 px-4" categories={ categories }/> */}
            </nav>
        </>
    )
}
