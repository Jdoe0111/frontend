"use client"

import { StoreProductCategory } from "@medusajs/types";
import Dropdown from "@modules/common/components/dropdown";
import { useEffect, useState } from "react";
import { useTranslations } from 'next-intl';

export default function Search({ categories, locale, className }: { categories: StoreProductCategory[], locale: string, className?: string }) {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState<StoreProductCategory | null>(null);
    const t = useTranslations('common.search');

    // --- FORM SUBMISSION ---
    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        // This is where you would trigger your search logic
        console.log({
            query: searchTerm,
            category_id: selectedCategory ? selectedCategory.id : 'all',
            category_handle: selectedCategory ? selectedCategory.handle : 'all',
        });
        // Example: router.push(`/search?query=${searchTerm}&category=${selectedCategory?.handle || ''}`);
        alert(`Searching for "${searchTerm}" in category: ${ locale === "fr" ? selectedCategory?.name : JSON.parse(selectedCategory?.metadata?.translation)?.[locale]?.title || 'All Categories'}`);
    };

    return (
        <form onSubmit={handleSearch} className={`flex rtl:flex-row-reverse flex-1 max-w-lg ${ className }`}>
            {/* Category Dropdown Component */}
            <Dropdown 
                locale={locale}
                categories={categories}
                selectedCategory={selectedCategory}
                onSelectCategory={setSelectedCategory}
            />

            {/* Search Input */}
            <div className="relative w-full">
                <input
                    type="search"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="block p-3 w-full z-20 text-sm text-gray-900 bg-tertiary-50 rounded-r-full focus:outline-none rtl:ps-16"
                    placeholder={t('placeholder')}
                    required
                />
                {/* Submit Button */}
                <button
                    type="submit"
                    className="absolute top-0 right-0 p-3 text-sm font-medium h-full px-4 text-white bg-primary-70 rounded-r-full hover:bg-primary-90"
                >
                    <svg className="w-4 h-4" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 20">
                        <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m19 19-4-4m0-7A7 7 0 1 1 1 8a7 7 0 0 1 14 0Z"/>
                    </svg>
                </button>
            </div>
        </form>
    );
}