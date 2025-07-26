"use client"

import { StoreProductCategory } from "@medusajs/types";
import LocalizedClientLink from "@modules/common/components/localized-client-link";
import { useEffect, useRef, useState } from "react";
import { useTranslations } from 'next-intl';

const RecursiveCategoryItem = ({ 
    category, 
    onSelectCategory,
    locale
}: { 
    category: StoreProductCategory; 
    onSelectCategory: (category: StoreProductCategory) => void;
}) => {
    const [isExpanded, setIsExpanded] = useState(false);
    const hasChildren = category.category_children && category.category_children.length > 0;

    const handleExpandToggle = (e: React.MouseEvent) => {
        e.stopPropagation(); // Prevents the category from being selected
        setIsExpanded(!isExpanded);
    };

    const handleSelect = (e: React.MouseEvent) => {
        e.stopPropagation();
        onSelectCategory(category);
    };

    return (
        <li className="list-none text-sm">
            <div className="flex items-center justify-between px-2 rounded-md hover:bg-gray-100">
                {/* Button to select the category */}
                <LocalizedClientLink href={`/store?category=${ category.id }`} className="flex py-2.5 rounded-full text-left items-center" onClick={ handleSelect }>
                    { locale === "fr" ? category.name : JSON.parse(category.metadata?.translation)?.[locale]?.title }
                </LocalizedClientLink>
                
                {/* Button to expand/collapse children */}
                {hasChildren && (
                    <button type="button" onClick={handleExpandToggle} className="p-1 rounded-full hover:bg-gray-200">
                        <svg 
                            className={`w-4 h-4 transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`} 
                            fill="none" 
                            stroke="currentColor" 
                            viewBox="0 0 24 24"
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                    </button>
                )}
            </div>
            
            {/* Recursive rendering of children */}
            {hasChildren && isExpanded && (
                <ul className="ps-4 border-l-2 border-gray-200 ms-2">
                    {category.category_children.map((child) => (
                        <RecursiveCategoryItem 
                            key={child.id} 
                            category={child} 
                            locale={locale}
                            onSelectCategory={onSelectCategory}
                        />
                    ))}
                </ul>
            )}
        </li>
    );
};

const AllCategories = ({ 
    categories, 
    locale
}: { 
    categories: StoreProductCategory[]; 
}) => {
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);
    const t = useTranslations('layout.all_categories');

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleSelect = (category: StoreProductCategory) => {
        setIsOpen(false);
    };
    
    return (
        <div className="relative" ref={dropdownRef}>
            {/* Dropdown Toggle Button */}
            <button
                type="button"
                onClick={() => setIsOpen(!isOpen)}
                className="flex bg-tertiary-50 px-4 py-2.5 rounded-full items-center"
            >
                {/* {selectedCategory ? selectedCategory.name : 'Catégorie'} */}
                <svg className="h-5 w-5 me-2 rtl:rotate-180" stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 20 20" aria-hidden="true" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" d="M3 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 10a1 1 0 011-1h6a1 1 0 110 2H4a1 1 0 01-1-1zM3 15a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd"></path></svg>
                {t('button')}
                <svg className={`w-4 h-4 ms-2 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
            </button>

            {/* Dropdown Menu */}
            {isOpen && (
                <div className="absolute z-50 py-2 w-72 mt-2 bg-white border border-gray-200 rounded-lg shadow-lg">
                    <ul className="px-2 max-h-80 overflow-y-auto">
                        <li className="list-none text-sm font-semibold">
                            <LocalizedClientLink
                                href="/store"
                                onClick={handleSelect}
                                className="w-full block p-2 text-start rounded-md hover:bg-gray-100"
                            >
                                {t('link')}
                            </LocalizedClientLink>
                        </li>
                         <hr className="my-1"/>
                        {categories.map((category) => (
                           <RecursiveCategoryItem 
                                key={category.id} 
                                category={category}
                                onSelectCategory={handleSelect}
                                locale={locale}
                            />
                        ))}
                    </ul>
                </div>
            )}
        </div>
    );
};

export default AllCategories