import React from 'react';
import { offersData } from '../data/offersData';
import { useCart } from '../context/CartContext';
import { restaurantConfig } from '../config/restaurantConfig';
import { Tag, Sparkles, Check, ShoppingBag } from 'lucide-react';
import { getSingleItemWhatsAppUrl } from '../utils/whatsapp';

export const SpecialOffers: React.FC = () => {
  const { addOfferToCart } = useCart();

  return (
    <section id="offers" className="py-20 bg-neutral-900 text-white scroll-mt-12 relative overflow-hidden">
      {/* Background Accent Gradients */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-red-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-red-950 border border-red-800 text-red-400 text-xs font-bold tracking-wider uppercase">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>EXCLUSIVE VALUE COMBOS</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-white">
            Special Deals & Family Combos
          </h2>
          <p className="text-neutral-400 text-sm sm:text-base font-medium">
            Save big with our discounted mega deals prepared for families, couples, and students!
          </p>
        </div>

        {/* Deals Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {offersData.map((offer) => (
            <div
              key={offer.id}
              className="bg-neutral-950 rounded-3xl overflow-hidden border border-neutral-800 flex flex-col justify-between hover:border-red-600/60 transition-all duration-300 group shadow-xl"
            >
              <div>
                {/* Image & Discount Badge */}
                <div className="relative h-48 overflow-hidden bg-neutral-900">
                  <img
                    src={offer.image}
                    alt={offer.title}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 bg-red-600 text-white font-black text-xs px-3 py-1.5 rounded-full shadow-lg flex items-center gap-1.5">
                    <Tag className="w-3.5 h-3.5" />
                    <span>{offer.badge}</span>
                  </div>
                </div>

                {/* Offer Content */}
                <div className="p-6 space-y-4">
                  <div>
                    <h3 className="text-xl font-black text-white group-hover:text-red-400 transition-colors">
                      {offer.title}
                    </h3>
                    <p className="text-xs text-neutral-400 mt-1">{offer.description}</p>
                  </div>

                  {/* Included Items List */}
                  <div className="space-y-1.5 pt-2 border-t border-neutral-800">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-amber-400">
                      What's Included:
                    </p>
                    <ul className="space-y-1">
                      {offer.items.map((itemStr, idx) => (
                        <li key={idx} className="flex items-center gap-2 text-xs text-neutral-300 font-medium">
                          <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                          <span>{itemStr}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Price & Action Footer */}
              <div className="p-6 pt-0 space-y-3">
                <div className="flex items-baseline justify-between border-t border-neutral-800 pt-3">
                  <div>
                    <span className="text-xs text-neutral-500 line-through font-semibold block">
                      {restaurantConfig.currency} {offer.originalPrice}
                    </span>
                    <span className="text-2xl font-black text-amber-400">
                      {restaurantConfig.currency} {offer.discountedPrice}
                    </span>
                  </div>

                  <span className="text-[11px] font-bold text-emerald-400 bg-emerald-950/80 px-2.5 py-1 rounded-full border border-emerald-800">
                    Save {restaurantConfig.currency} {offer.originalPrice - offer.discountedPrice}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => addOfferToCart(offer)}
                    className="py-2.5 px-2 bg-red-600 hover:bg-red-700 text-white font-bold text-xs rounded-xl transition-all shadow-lg shadow-red-600/30 flex items-center justify-center gap-1.5 active:scale-95 cursor-pointer"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    <span>Add Deal</span>
                  </button>

                  <a
                    href={getSingleItemWhatsAppUrl(offer.title, offer.discountedPrice)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-2.5 px-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl transition-all shadow-lg shadow-emerald-600/30 flex items-center justify-center gap-1 active:scale-95 cursor-pointer"
                  >
                    <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                      <path d="M12.012 2c-5.508 0-9.989 4.481-9.989 9.99 0 1.763.459 3.486 1.332 5.003L2 22l5.127-1.343c1.462.798 3.111 1.218 4.885 1.218 5.507 0 9.988-4.48 9.988-9.989 0-5.51-4.481-9.986-9.988-9.986zm0 18.293c-1.572 0-3.112-.422-4.457-1.22l-.32-.191-3.045.798.812-2.97-.209-.333c-.881-1.401-1.346-3.023-1.346-4.686 0-4.57 3.718-8.288 8.288-8.288 4.569 0 8.287 3.718 8.287 8.288 0 4.569-3.718 8.287-8.287 8.287z" />
                    </svg>
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
