import React from 'react';
import { FoodCategory } from '../types';

interface CategoryFilterProps {
  categories: FoodCategory[];
  activeCategory: FoodCategory;
  onSelectCategory: (category: FoodCategory) => void;
}

export const CategoryFilter: React.FC<CategoryFilterProps> = ({
  categories,
  activeCategory,
  onSelectCategory,
}) => {
  return (
    <div className="flex items-center gap-2 overflow-x-auto pb-4 pt-1 scrollbar-none scroll-smooth">
      {categories.map((category) => {
        const isActive = activeCategory === category;
        return (
          <button
            key={category}
            onClick={() => onSelectCategory(category)}
            className={`px-5 py-2.5 rounded-full text-sm font-bold whitespace-nowrap transition-all duration-200 cursor-pointer ${
              isActive
                ? 'bg-red-600 text-white shadow-lg shadow-red-600/30 scale-105'
                : 'bg-neutral-100 hover:bg-neutral-200 text-neutral-700 hover:text-neutral-900 border border-neutral-200'
            }`}
          >
            {category}
          </button>
        );
      })}
    </div>
  );
};
