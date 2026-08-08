import React from 'react';
import { reviewsData } from '../data/reviewsData';
import { Star, Quote } from 'lucide-react';

export const ReviewsSection: React.FC = () => {
  return (
    <section className="py-20 bg-neutral-900 text-white scroll-mt-12 border-t border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-14">
          <span className="text-xs font-black uppercase tracking-widest text-amber-400 bg-amber-950 px-3 py-1 rounded-full border border-amber-800/60">
            CUSTOMER LOVE
          </span>
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            What Our Foodies Say
          </h2>
          <p className="text-neutral-400 text-sm sm:text-base font-medium">
            Read reviews from local families, students, and fast food lovers.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {reviewsData.map((review) => (
            <div
              key={review.id}
              className="bg-neutral-950 p-6 rounded-3xl border border-neutral-800 flex flex-col justify-between space-y-4 hover:border-red-600/50 transition-all duration-300"
            >
              <div className="space-y-3">
                <Quote className="w-8 h-8 text-red-500/40" />

                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < review.rating ? 'text-amber-400 fill-amber-400' : 'text-neutral-700'
                      }`}
                    />
                  ))}
                </div>

                <p className="text-sm text-neutral-300 italic leading-relaxed">
                  "{review.comment}"
                </p>
              </div>

              <div className="pt-4 border-t border-neutral-800 flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-bold text-white">{review.author}</h4>
                  <p className="text-[11px] text-neutral-500">Verified Customer</p>
                </div>
                <span className="text-[10px] text-neutral-500">{review.date}</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
