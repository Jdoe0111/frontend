"use client"

import { useParams, usePathname, useRouter } from "next/navigation"
import { ChangeEvent, useRef } from "react"

const Filter = ({ brands, brand }) => {
    const formRef = useRef<HTMLFormElement | null>(null)
    const router = useRouter()
    const { handle } = useParams()
    
    const handleSubmit = (e) => {
        e.preventDefault()
        const title = e.target.title.value
        router.push(`/brands/${ handle }?product=${ title }`)
    }
    const handleChange = (e: ChangeEvent<HTMLSelectElement>) => {
        const id = e.target.value
        router.push(`/brands/${ id }`)
    }
    return (
        <form ref={ formRef } className="flex flex-col md:flex-row gap-4 justify-between mb-8" onSubmit={ handleSubmit }>
            <div className="w-full md:w-48 order-2 md:order-1">
                <span className="block font-bold text-tertiary-90 mb-2">Nos Marques</span>
                <select className="border-e-8 border-e-transparent w-full md:min-w-48 outline outline-1 outline-tertiary-20 rounded-lg px-2 py-1" defaultValue={ brand ? brand.id : '' } onChange={ handleChange }>
                    <option value='' disabled>Select a brand</option>
                    {
                        brands.map(brand =>
                            <option key={ brand.id } value={ brand.id }>{ brand.title }</option>
                        )
                    }
                </select>
            </div>
            <input type="text" name="title" className="border order-1 md:order-2 w-full rounded-lg px-2 py-1     self-end" placeholder="Recherch"/>
        </form>
    )
}

export default Filter