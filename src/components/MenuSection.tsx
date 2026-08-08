import React, { useState, useMemo } from 'react';
import { menuData } from '../data/menuData';
import { FoodCategory } from '../types';
import { CategoryFilter } from './CategoryFilter';
import { SearchBar } from './SearchBar';
import { MenuCard } from './MenuCard';
import { Utensils } from 'lucide-react';

const CATEGORIES: FoodCategory[] = [
  'All',
  'Burgers',
  'Pizza',
  'Shawarma & Wraps',
  'Fried Chicken',
  'Fries',
  'Sandwiches',
  'Drinks',
];

export const MenuSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<FoodCategory>('All');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredItems = useMemo(() => {
    return menuData.filter((item) => {
      const matchesCategory =
        activeCategory === 'All' || item.category === activeCategory;
      const matchesSearch =
        item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.category.toLowerCase().includes(searchTerm.toLowerCase());

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchTerm]);

  return (
    <section id="menu" className="py-20 bg-neutral-50/80 scroll-mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-10">
          <span className="text-xs font-black uppercase tracking-widest text-red-600 bg-red-100 px-3 py-1 rounded-full">
            EXPLORE OUR MENU
          </span>
          <h2 className="text-3xl sm:text-5xl font-black text-neutral-900 tracking-tight">
            Fresh Fast Food Made to Order
          </h2>
          <p className="text-neutral-600 text-sm sm:text-base font-medium">
            Select your favorite burgers, pizza, shawarmas, and fries. Add them to your cart or order directly via WhatsApp!
          </p>
        </div>

        {/* Filter and Search Bar Row */}
        <div className="space-y-6 mb-10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-4 sm:p-6 rounded-3xl border border-neutral-200/80 shadow-sm">
            <div className="flex-1 overflow-hidden">
              <CategoryFilter
                categories={CATEGORIES}
                activeCategory={activeCategory}
                onSelectCategory={setActiveCategory}
              />
            </div>
            <div className="shrink-0">
              <SearchBar searchTerm={searchTerm} onSearchChange={setSearchTerm} />
            </div>
          </div>
        </div>

        {/* Results Info */}
        <div className="flex items-center justify-between mb-6 px-1">
          <p className="text-sm font-bold text-neutral-600">
            Showing <span className="text-red-600 font-extrabold">{filteredItems.length}</span> items
            {activeCategory !== 'All' && <span> in <span className="text-neutral-900">{activeCategory}</span></span>}
            {searchTerm && <span> for "<span className="text-neutral-900">{searchTerm}</span>"</span>}
          </p>
        </div>

        {/* Menu Grid */}
        {filteredItems.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredItems.map((item) => (
              <MenuCard key={item.id} item={item} />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-3xl p-12 text-center border border-neutral-200 space-y-4 my-8">
            <div className="w-16 h-16 bg-neutral-100 text-neutral-400 rounded-2xl flex items-center justify-center mx-auto">
              <Utensils className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-neutral-800">No food items found</h3>
            <p className="text-neutral-500 text-sm max-w-md mx-auto">
              We couldn't find anything matching your search. Try searching for "burger", "pizza", "fries", or select a different category.
            </p>
            <button
              onClick={() => {
                setActiveCategory('All');
                setSearchTerm('');
              }}
              className="px-6 py-2.5 bg-red-600 text-white font-bold text-sm rounded-xl hover:bg-red-700 transition-colors"
            >
              Reset Filters
            </button>
          </div>
        )}

      </div>
    </section>
  );
};
