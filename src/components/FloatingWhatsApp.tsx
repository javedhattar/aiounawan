import React, { useState } from 'react';
import { restaurantConfig } from '../config/restaurantConfig';
import { getWhatsAppDirectUrl } from '../utils/whatsapp';

export const FloatingWhatsApp: React.FC = () => {
  const [showTooltip, setShowTooltip] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-40 flex items-center gap-3">
      {/* Tooltip */}
      <div
        className={`hidden sm:block px-3.5 py-1.5 rounded-xl bg-neutral-900 text-white text-xs font-bold shadow-xl border border-neutral-700 transition-all duration-300 ${
          showTooltip ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-2 pointer-events-none'
        }`}
      >
        Order on WhatsApp ({restaurantConfig.whatsappNumberDisplay})
      </div>

      {/* Pulsing Button */}
      <a
        href={getWhatsAppDirectUrl('Assalam-o-Alaikum AIOUNAWAN, I would like to place an order.')}
        target="_blank"
        rel="noopener noreferrer"
        onMouseEnter={() => setShowTooltip(true)}
        onMouseLeave={() => setShowTooltip(false)}
        className="relative group p-4 rounded-full bg-emerald-500 text-white shadow-2xl shadow-emerald-500/50 hover:bg-emerald-600 hover:scale-110 active:scale-95 transition-all duration-300 flex items-center justify-center"
        aria-label="Order on WhatsApp"
      >
        {/* Pulsing Rings */}
        <span className="absolute inset-0 rounded-full bg-emerald-500 animate-ping opacity-75 -z-10" />
        <span className="absolute -inset-1 rounded-full bg-emerald-400/40 blur-sm -z-10 group-hover:bg-emerald-400/70 transition-all" />

        <svg className="w-7 h-7 fill-current" viewBox="0 0 24 24">
          <path d="M12.012 2c-5.508 0-9.989 4.481-9.989 9.99 0 1.763.459 3.486 1.332 5.003L2 22l5.127-1.343c1.462.798 3.111 1.218 4.885 1.218 5.507 0 9.988-4.48 9.988-9.989 0-5.51-4.481-9.986-9.988-9.986zm0 18.293c-1.572 0-3.112-.422-4.457-1.22l-.32-.191-3.045.798.812-2.97-.209-.333c-.881-1.401-1.346-3.023-1.346-4.686 0-4.57 3.718-8.288 8.288-8.288 4.569 0 8.287 3.718 8.287 8.288 0 4.569-3.718 8.287-8.287 8.287z" />
        </svg>
      </a>
    </div>
  );
};
