import React, { useState } from 'react';
import { Plus, Minus, Flame, ShoppingBag } from 'lucide-react';
import { MenuItem } from '../types';
import { useCart } from '../context/CartContext';
import { restaurantConfig } from '../config/restaurantConfig';
import { getSingleItemWhatsAppUrl } from '../utils/whatsapp';

interface MenuCardProps {
  item: MenuItem;
}

export const MenuCard: React.FC<MenuCardProps> = ({ item }) => {
  const { cart, addToCart, updateQuantity } = useCart();
  const [qty, setQty] = useState(1);

  const cartItem = cart.find((i) => i.menuItem.id === item.id);
  const isInCart = Boolean(cartItem);

  return (
    <div className="bg-white rounded-3xl overflow-hidden border border-neutral-100 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group">
      {/* Image Container */}
      <div className="relative h-48 sm:h-52 overflow-hidden bg-neutral-100">
        <img
          src={item.image}
          alt={item.name}
          referrerPolicy="no-referrer"
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
          {item.popular && (
            <span className="bg-red-600 text-white text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full shadow-md flex items-center gap-1">
              <Flame className="w-3 h-3 fill-white" /> Popular
            </span>
          )}
          {item.spicy && (
            <span className="bg-orange-500 text-white text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full shadow-md">
              🌶️ Spicy
            </span>
          )}
        </div>

        <div className="absolute top-3 right-3 bg-neutral-900/80 backdrop-blur-md text-white text-xs font-bold px-2.5 py-1 rounded-full border border-neutral-700">
          {item.category}
        </div>
      </div>

      {/* Card Content */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        <div>
          <div className="flex items-start justify-between gap-2">
            <h3 className="text-lg font-black text-neutral-900 group-hover:text-red-600 transition-colors">
              {item.name}
            </h3>
          </div>
          <p className="text-xs text-neutral-500 mt-1 line-clamp-2 leading-relaxed">
            {item.description}
          </p>
        </div>

        {/* Price & Action Buttons */}
        <div className="pt-2 border-t border-neutral-100 space-y-3">
          <div className="flex items-baseline justify-between">
            <div className="flex items-baseline gap-2">
              <span className="text-xl font-black text-neutral-900">
                {restaurantConfig.currency} {item.price}
              </span>
              {item.originalPrice && (
                <span className="text-xs text-neutral-400 line-through font-semibold">
                  {restaurantConfig.currency} {item.originalPrice}
                </span>
              )}
            </div>

            {/* Quick Quantity Counter inside card */}
            <div className="flex items-center gap-1 bg-neutral-100 p-1 rounded-xl">
              <button
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="w-6 h-6 rounded-lg bg-white text-neutral-700 flex items-center justify-center font-bold text-xs hover:bg-neutral-200"
                aria-label="Decrease quantity"
              >
                <Minus className="w-3 h-3" />
              </button>
              <span className="w-6 text-center text-xs font-bold text-neutral-800">{qty}</span>
              <button
                onClick={() => setQty((q) => q + 1)}
                className="w-6 h-6 rounded-lg bg-white text-neutral-700 flex items-center justify-center font-bold text-xs hover:bg-neutral-200"
                aria-label="Increase quantity"
              >
                <Plus className="w-3 h-3" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            {/* Add to Cart Button */}
            <button
              onClick={() => {
                if (isInCart && cartItem) {
                  updateQuantity(item.id, cartItem.quantity + qty);
                } else {
                  addToCart(item, qty);
                }
              }}
              className="py-2.5 px-3 rounded-xl bg-neutral-900 hover:bg-red-600 text-white font-bold text-xs transition-colors flex items-center justify-center gap-1.5 shadow-sm active:scale-95 cursor-pointer"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>{isInCart ? 'Add More' : 'Add to Cart'}</span>
            </button>

            {/* Instant WhatsApp Order Button */}
            <a
              href={getSingleItemWhatsAppUrl(item.name, item.price * qty)}
              target="_blank"
              rel="noopener noreferrer"
              className="py-2.5 px-3 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-300 font-bold text-xs transition-colors flex items-center justify-center gap-1 active:scale-95 cursor-pointer"
            >
              <svg className="w-3.5 h-3.5 fill-current text-emerald-600" viewBox="0 0 24 24">
                <path d="M12.012 2c-5.508 0-9.989 4.481-9.989 9.99 0 1.763.459 3.486 1.332 5.003L2 22l5.127-1.343c1.462.798 3.111 1.218 4.885 1.218 5.507 0 9.988-4.48 9.988-9.989 0-5.51-4.481-9.986-9.988-9.986zm0 18.293c-1.572 0-3.112-.422-4.457-1.22l-.32-.191-3.045.798.812-2.97-.209-.333c-.881-1.401-1.346-3.023-1.346-4.686 0-4.57 3.718-8.288 8.288-8.288 4.569 0 8.287 3.718 8.287 8.288 0 4.569-3.718 8.287-8.287 8.287z" />
              </svg>
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
