import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, ShoppingBag, Flame, Sparkles, Clock, ShieldCheck } from 'lucide-react';
import { restaurantConfig } from '../config/restaurantConfig';
import { getWhatsAppDirectUrl } from '../utils/whatsapp';

export const Hero: React.FC = () => {
  const scrollToMenu = () => {
    const menuSection = document.querySelector('#menu');
    if (menuSection) {
      menuSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden bg-neutral-950 text-white">
      {/* Background Graphic Accents */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-red-600/20 rounded-full blur-3xl -z-0 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-amber-500/15 rounded-full blur-3xl -z-0 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-6 text-center lg:text-left"
          >
            {/* Tag Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-950/80 border border-red-800/50 text-red-400 text-xs sm:text-sm font-bold shadow-lg">
              <Flame className="w-4 h-4 text-orange-500 animate-pulse" />
              <span>PREMIUM PAKISTANI FAST FOOD</span>
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            </div>

            {/* Brand & Headline */}
            <div className="space-y-3">
              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight leading-tight">
                <span className="text-white block">{restaurantConfig.name}</span>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-orange-400 to-amber-400">
                  Delicious Food.
                </span>{' '}
                <span className="text-white block sm:inline">Fresh Taste.</span>
              </h1>
              <p className="text-lg sm:text-xl text-neutral-300 font-medium max-w-2xl mx-auto lg:mx-0">
                {restaurantConfig.description}
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <button
                onClick={scrollToMenu}
                className="w-full sm:w-auto px-8 py-4 rounded-xl bg-red-600 hover:bg-red-700 text-white font-black text-base shadow-xl shadow-red-600/40 transition-all hover:scale-105 active:scale-95 flex items-center justify-center gap-3 group"
              >
                <ShoppingBag className="w-5 h-5" />
                <span>Order Now</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={scrollToMenu}
                className="w-full sm:w-auto px-8 py-4 rounded-xl bg-neutral-800 hover:bg-neutral-700 text-neutral-100 font-bold text-base border border-neutral-700 transition-all hover:border-neutral-500 flex items-center justify-center gap-2"
              >
                <span>View Menu</span>
              </button>

              <a
                href={getWhatsAppDirectUrl('Assalam-o-Alaikum AIOUNAWAN, I want to see the menu and place an order on WhatsApp.')}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-6 py-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-base shadow-xl shadow-emerald-600/30 transition-all hover:scale-105 flex items-center justify-center gap-2"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M12.012 2c-5.508 0-9.989 4.481-9.989 9.99 0 1.763.459 3.486 1.332 5.003L2 22l5.127-1.343c1.462.798 3.111 1.218 4.885 1.218 5.507 0 9.988-4.48 9.988-9.989 0-5.51-4.481-9.986-9.988-9.986zm0 18.293c-1.572 0-3.112-.422-4.457-1.22l-.32-.191-3.045.798.812-2.97-.209-.333c-.881-1.401-1.346-3.023-1.346-4.686 0-4.57 3.718-8.288 8.288-8.288 4.569 0 8.287 3.718 8.287 8.288 0 4.569-3.718 8.287-8.287 8.287z" />
                </svg>
                <span>Order on WhatsApp</span>
              </a>
            </div>

            {/* Quick Trust Badges */}
            <div className="pt-6 grid grid-cols-3 gap-4 border-t border-neutral-800/80 text-neutral-300">
              <div className="flex flex-col sm:flex-row items-center sm:items-start gap-2">
                <Clock className="w-5 h-5 text-red-500 shrink-0" />
                <div className="text-center sm:text-left">
                  <p className="text-xs font-bold text-white">Fast Service</p>
                  <p className="text-[11px] text-neutral-400">Quick Prep & Delivery</p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center sm:items-start gap-2">
                <ShieldCheck className="w-5 h-5 text-amber-400 shrink-0" />
                <div className="text-center sm:text-left">
                  <p className="text-xs font-bold text-white">Fresh & Hygienic</p>
                  <p className="text-[11px] text-neutral-400">Quality Ingredients</p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center sm:items-start gap-2">
                <Flame className="w-5 h-5 text-orange-500 shrink-0" />
                <div className="text-center sm:text-left">
                  <p className="text-xs font-bold text-white">Amazing Taste</p>
                  <p className="text-[11px] text-neutral-400">100% Satisfaction</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column Visual Composition */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-5 relative flex justify-center"
          >
            {/* Glowing Ring */}
            <div className="absolute inset-0 bg-gradient-to-tr from-red-600 to-amber-500 rounded-full blur-2xl opacity-30 animate-pulse" />

            <div className="relative w-full max-w-md aspect-square rounded-3xl overflow-hidden border-4 border-neutral-800 shadow-2xl group">
              <img
                src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=1000"
                alt="AIOUNAWAN Delicious Zinger Burger and Fast Food"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />

              {/* Floating Badge 1 - Top Left */}
              <div className="absolute top-4 left-4 bg-neutral-900/90 backdrop-blur-md border border-neutral-700/80 p-3 rounded-2xl shadow-xl flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-orange-500/20 text-orange-400 flex items-center justify-center font-bold">
                  🔥
                </div>
                <div>
                  <p className="text-xs font-black text-amber-300">Hot Selling</p>
                  <p className="text-sm font-bold text-white">Double Zinger Burger</p>
                </div>
              </div>

              {/* Floating Badge 2 - Bottom Right */}
              <div className="absolute bottom-4 right-4 bg-neutral-900/90 backdrop-blur-md border border-neutral-700/80 p-3 rounded-2xl shadow-xl flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold">
                  ⚡
                </div>
                <div>
                  <p className="text-xs font-black text-emerald-400">Easy WhatsApp</p>
                  <p className="text-sm font-bold text-white">Direct Order in Seconds</p>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
