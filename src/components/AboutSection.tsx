import React from 'react';
import { restaurantConfig } from '../config/restaurantConfig';
import { Heart, CheckCircle2 } from 'lucide-react';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-neutral-900 text-white scroll-mt-12 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          
          {/* Image composition */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-3xl overflow-hidden border-4 border-neutral-800 shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&q=80&w=1000"
                alt="AIOUNAWAN Kitchen & Food Preparation"
                referrerPolicy="no-referrer"
                loading="lazy"
                className="w-full h-[400px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/80 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl bg-neutral-900/90 backdrop-blur-md border border-neutral-700">
                <p className="text-xs font-bold text-amber-400 uppercase tracking-wider">Hygienic & Fresh</p>
                <p className="text-sm font-semibold text-white mt-0.5">Crafted with passion in every bite</p>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-3">
              <span className="text-xs font-black uppercase tracking-widest text-red-400 bg-red-950 px-3 py-1 rounded-full border border-red-800/60">
                ABOUT OUR RESTAURANT
              </span>
              <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
                Welcome to <span className="text-red-500">{restaurantConfig.name}</span>
              </h2>
            </div>

            <blockquote className="p-4 rounded-2xl bg-neutral-800/60 border-l-4 border-red-500 text-base sm:text-lg font-semibold text-neutral-200 italic">
              "At AIOUNAWAN, our mission is simple: serve delicious, fresh and satisfying fast food with great taste and quality."
            </blockquote>

            <p className="text-neutral-300 text-sm sm:text-base leading-relaxed font-normal">
              We started AIOUNAWAN to bring food lovers an uncompromised fast-food experience. Whether you crave crispy zinger burgers, cheesy stuffed crust pizzas, aromatic chicken shawarmas, or loaded fries, we prepare each meal hot and fresh using premium ingredients and traditional flavor marinades.
            </p>

            {/* Core Values List */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {[
                'Fresh & Selected Ingredients',
                'Strict Hygienic Kitchen Standards',
                'Unbeatable Flavor & Quality',
                'Affordable Family Pricing',
                'Fast & Friendly Service',
                'Convenient WhatsApp Ordering',
              ].map((value, idx) => (
                <div key={idx} className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-red-500 shrink-0" />
                  <span className="text-sm font-bold text-neutral-200">{value}</span>
                </div>
              ))}
            </div>

            <div className="pt-4 flex items-center gap-4">
              <div className="flex items-center gap-2 text-xs font-bold text-amber-400 bg-amber-950/60 px-4 py-2 rounded-xl border border-amber-800/50">
                <Heart className="w-4 h-4 fill-amber-400" />
                <span>100% Customer Satisfaction Focused</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
