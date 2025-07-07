"use client"

import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { usePathname, useRouter } from "next/navigation"

const PromotionsBtn = () => {
    const pathname = usePathname().split('/').at(-1)
    return (
        <LocalizedClientLink href={ '/promotions' } className={`ms-3 border border-red-500 ${ pathname === "promotions" ? "bg-red-500 text-white" : "bg-red-50 text-red-500" } px-4 py-2.5 rounded-full items-center`}>
            Nos promotions
        </LocalizedClientLink>
    )
}

export default PromotionsBtn