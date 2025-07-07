"use client"

import { useParams, useSearchParams } from "next/navigation"
import { useRef } from "react"

const SelectBrand = ({ brands }) => {
    const formRef = useRef<HTMLFormElement | null>(null)
    const [[brand]] = useSearchParams()
    const handleChange = () => {
        formRef.current?.submit()
    }
    // console.log(brand)
    return (
        <div className="max-w-screen-lg mx-auto px-4 pt-8">
            <form ref={ formRef } className="flex justify-between gap-4 flex-wrap">
                <div>
                    <label htmlFor="brand" className="block mb-2">Nos marques</label>
                    <select name="brand" id="brand" defaultValue={ brand } className="border px-3 py-2 rounded-lg" onClick={ handleChange }>
                        <option value="">Select a category</option>
                        {
                            brands &&
                            brands.map(brand =>
                                <option key={ brand.id } value={ brand.title } className="text-body">{ brand.title }</option>
                            )
                        }
                    </select>
                </div>
                <div className="mt-auto max-w-3xl w-full">
                    <input type="text" name="search" id="search" className="px-3 h-[38px] border w-full rounded-lg" placeholder="Recherch" />
                </div>
            </form>
        </div>
    )
}

export default SelectBrand