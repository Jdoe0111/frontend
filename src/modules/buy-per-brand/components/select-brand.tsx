"use client"

import { useParams, useSearchParams } from "next/navigation"
import { useRef } from "react"
import { useTranslations } from 'next-intl';

interface Brand {
  id: string;
  title: string;
}

interface SelectBrandProps {
  brands: Brand[];
}

const SelectBrand = ({ brands }: SelectBrandProps) => {
    const t = useTranslations('buy_per_brand.select_brand');
    const formRef = useRef<HTMLFormElement | null>(null)
    const searchParams = useSearchParams();
    const brand = searchParams.get('brand') || '';
    const handleChange = () => {
        formRef.current?.submit()
    }
    // console.log(brand)
    return (
        <div className="max-w-screen-lg mx-auto px-4 pt-8">
            <form ref={ formRef } className="flex justify-between gap-4 flex-wrap">
                <div>
                    <label htmlFor="brand" className="block mb-2">{t('brands_label')}</label>
                    <select name="brand" id="brand" defaultValue={ brand } className="border px-3 py-2 rounded-lg" onClick={ handleChange }>
                        <option value="">{t('select_category')}</option>
                        {
                            brands &&
                            brands.map((brand: Brand) =>
                                <option key={ brand.id } value={ brand.title } className="text-body">{ brand.title }</option>
                            )
                        }
                    </select>
                </div>
                <div className="mt-auto max-w-3xl w-full">
                    <input type="text" name="search" id="search" className="px-3 h-[38px] border w-full rounded-lg" placeholder={t('search_placeholder')} />
                </div>
            </form>
        </div>
    )
}

export default SelectBrand