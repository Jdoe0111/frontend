"use client"

import { StoreProductCategory } from "@medusajs/types";
import { useEffect, useRef, useState } from "react";
import { useTranslations } from 'next-intl';

const RecursiveCategoryItem = ({ 
    category, 
    locale,
    onSelectCategory 
}: { 
    category: StoreProductCategory; 
    locale: string;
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
            <div className="flex items-center justify-between p-2 rounded-md hover:bg-gray-100">
                {/* Button to select the category */}
                <button type="button" onClick={handleSelect} className="flex-grow text-start">
                    { locale === "fr" ? category.name : JSON.parse(category.metadata?.translation)?.[locale]?.title }
                </button>
                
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
                <ul className="pl-4 border-l-2 border-gray-200 ms-2">
                    {category.category_children.map((child) => (
                        <RecursiveCategoryItem 
                            key={child.id} 
                            locale={locale}
                            category={child} 
                            onSelectCategory={onSelectCategory}
                        />
                    ))}
                </ul>
            )}
        </li>
    );
};

/**
 * The main dropdown component that manages its open/closed state.
 */
const Dropdown = ({ 
    locale,
    categories, 
    selectedCategory, 
    onSelectCategory 
}: { 
    locale: string,
    categories: StoreProductCategory[]; 
    selectedCategory: StoreProductCategory | null;
    onSelectCategory: (category: StoreProductCategory | null) => void;
}) => {
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);
    const t = useTranslations('common.dropdown');

    // Close dropdown on click outside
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
        onSelectCategory(category);
        setIsOpen(false);
    };
    
    const clearSelection = (e: React.MouseEvent) => {
        e.stopPropagation();
        onSelectCategory(null);
        setIsOpen(false);
    }

    return (
        <div className="relative" ref={dropdownRef}>
            {/* Dropdown Toggle Button */}
            <button
                type="button"
                onClick={() => setIsOpen(!isOpen)}
                className="flex items-center justify-center h-full px-4 text-sm font-medium text-gray-700 bg-tertiary-50 rounded-l-full hover:bg-gray-200 w-auto"
            >
                <span className="truncate flex-grow text-start">
                    {selectedCategory ? locale === "fr" ? selectedCategory.name : JSON.parse(selectedCategory.metadata?.translation)?.[locale]?.title : t('category')}
                </span>
                <svg className={`w-4 h-4 ms-2 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
            </button>

            {/* Dropdown Menu */}
            {isOpen && (
                <div className="absolute z-10 w-64 mt-2 bg-white border border-gray-200 rounded-lg shadow-lg">
                    <ul className="p-2 max-h-80 overflow-y-auto">
                        {/* Option to clear selection */}
                         <li className="list-none text-sm font-semibold">
                            <button 
                                type="button" 
                                onClick={clearSelection} 
                                className="w-full text-start p-2 rounded-md hover:bg-gray-100"
                            >
                                {t('category')}
                            </button>
                        </li>
                         <hr className="my-1"/>
                        {categories.map((category) => (
                           <RecursiveCategoryItem 
                                key={category.id} 
                                locale={locale}
                                category={category} 
                                onSelectCategory={handleSelect}
                            />
                        ))}
                    </ul>
                </div>
            )}
        </div>
    );
};

export default Dropdown