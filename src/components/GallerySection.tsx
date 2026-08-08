import React, { useState } from 'react';
import { galleryData } from '../data/galleryData';
import { GalleryImage } from '../types';
import { Maximize2, X } from 'lucide-react';

type GalleryCategory = 'All' | 'Burgers' | 'Pizza' | 'Fries' | 'Chicken' | 'Drinks' | 'Restaurant';

const CATEGORIES: GalleryCategory[] = [
  'All',
  'Burgers',
  'Pizza',
  'Fries',
  'Chicken',
  'Drinks',
  'Restaurant',
];

export const GallerySection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('All');
  const [activeImage, setActiveImage] = useState<GalleryImage | null>(null);

  const filteredGallery =
    activeCategory === 'All'
      ? galleryData
      : galleryData.filter((item) => item.category === activeCategory);

  return (
    <section id="gallery" className="py-20 bg-neutral-50 scroll-mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-10">
          <span className="text-xs font-black uppercase tracking-widest text-red-600 bg-red-100 px-3 py-1 rounded-full">
            FOOD & ATMOSPHERE
          </span>
          <h2 className="text-3xl sm:text-5xl font-black text-neutral-900 tracking-tight">
            Our Food Gallery
          </h2>
          <p className="text-neutral-600 text-sm sm:text-base font-medium">
            Take a glance at our freshly prepared burgers, pizzas, crispy fried chicken, and hygienic kitchen.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center justify-center gap-2 overflow-x-auto pb-6 scrollbar-none">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-full text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                activeCategory === cat
                  ? 'bg-neutral-900 text-white shadow-md'
                  : 'bg-white text-neutral-600 hover:bg-neutral-200 border border-neutral-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {filteredGallery.map((item) => (
            <div
              key={item.id}
              onClick={() => setActiveImage(item)}
              className="group relative h-48 sm:h-60 rounded-3xl overflow-hidden cursor-pointer bg-neutral-200 shadow-sm border border-neutral-200"
            >
              <img
                src={item.image}
                alt={item.title}
                referrerPolicy="no-referrer"
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-neutral-900/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center p-4 text-center text-white">
                <Maximize2 className="w-6 h-6 mb-2 text-red-400" />
                <p className="font-bold text-sm">{item.title}</p>
                <span className="text-[10px] text-neutral-300 uppercase tracking-widest mt-1">
                  {item.category}
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Lightbox Modal */}
      {activeImage && (
        <div className="fixed inset-0 z-50 bg-neutral-950/90 backdrop-blur-md flex items-center justify-center p-4 animate-fadeIn">
          <div className="relative max-w-4xl w-full bg-neutral-900 rounded-3xl overflow-hidden border border-neutral-800 shadow-2xl">
            <button
              onClick={() => setActiveImage(null)}
              className="absolute top-4 right-4 z-10 p-2 rounded-full bg-neutral-800 text-white hover:bg-neutral-700 transition-colors"
              aria-label="Close Lightbox"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="relative max-h-[75vh] overflow-hidden bg-neutral-950 flex items-center justify-center">
              <img
                src={activeImage.image}
                alt={activeImage.title}
                referrerPolicy="no-referrer"
                className="max-h-[75vh] w-auto object-contain"
              />
            </div>

            <div className="p-6 bg-neutral-900 flex items-center justify-between text-white border-t border-neutral-800">
              <div>
                <h3 className="text-xl font-bold">{activeImage.title}</h3>
                <span className="text-xs text-neutral-400 uppercase tracking-wider">
                  Category: {activeImage.category}
                </span>
              </div>

              <button
                onClick={() => setActiveImage(null)}
                className="px-5 py-2 rounded-xl bg-red-600 text-white font-bold text-xs hover:bg-red-700 transition-colors"
              >
                Close Preview
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
