"use client"

import Link from "next/link"
import { useParams, usePathname } from "next/navigation"
import React from "react"

/**
 * Use this component to create a Next.js `<Link />` that persists the current country code in the url,
 * without having to explicitly pass it as a prop.
 */
const LocalizedClientLink = ({
  children,
  href,
  ...props
}: {
  children?: React.ReactNode
  href: string
  className?: string
  onClick?: () => void
  passHref?: true
  [x: string]: any
}) => {
  const { countryCode } = useParams()
  const pathname = usePathname().match(/\/\w{2}(\/\w+)/)?.[1] || '/'
  
  return (
    <Link href={`/${countryCode}${href}`} className={
      pathname === href ?
      "block py-2 px-3 text-white bg-secondary-70 rounded-sm md:bg-transparent md:text-body md:font-bold md:underline md:p-0" :
      "block py-2 px-3 text-body rounded-sm hover:bg-gray-100 md:hover:bg-transparent md:border-0 md:hover:text-secondary-70 md:p-0 "
    } {...props}>
      {children}
    </Link>
  )
}

export default LocalizedClientLink
