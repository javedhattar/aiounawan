import React from 'react';
import { restaurantConfig } from '../config/restaurantConfig';
import { getWhatsAppDirectUrl } from '../utils/whatsapp';
import { UtensilsCrossed, Phone, ArrowUpRight } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-neutral-950 text-white border-t border-neutral-900 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          
          {/* Brand Info */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-xl bg-red-600 flex items-center justify-center text-white font-black shadow-md">
                <UtensilsCrossed className="w-5 h-5" />
              </div>
              <span className="text-2xl font-black tracking-tight text-white">
                {restaurantConfig.name}
              </span>
            </div>

            <p className="text-xs text-neutral-400 font-medium leading-relaxed max-w-sm">
              {restaurantConfig.description}
            </p>

            {/* Direct WhatsApp Callout */}
            <div className="pt-2 flex items-center gap-3">
              <div className="p-3 rounded-2xl bg-neutral-900 border border-neutral-800 flex items-center gap-3">
                <Phone className="w-4 h-4 text-emerald-400" />
                <span className="text-xs font-bold text-neutral-200">
                  {restaurantConfig.whatsappNumberDisplay}
                </span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-black uppercase tracking-wider text-red-500">Quick Links</h4>
            <ul className="space-y-2 text-xs font-semibold text-neutral-400">
              {['Home', 'Menu', 'Offers', 'About', 'Gallery', 'Contact'].map((item) => (
                <li key={item}>
                  <a
                    href={`#${item.toLowerCase()}`}
                    onClick={(e) => scrollToSection(e, `#${item.toLowerCase()}`)}
                    className="hover:text-white transition-colors"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Service & Socials */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="text-xs font-black uppercase tracking-wider text-red-500">
              Customer Support & Ordering
            </h4>

            <p className="text-xs text-neutral-400">
              For quick takeaway orders or home delivery inquiries, send us a WhatsApp message directly:
            </p>

            <a
              href={getWhatsAppDirectUrl('Assalam-o-Alaikum AIOUNAWAN, I would like to order or ask a question.')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-lg transition-all"
            >
              <span>Order via WhatsApp</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>

            {/* Editable Social Placeholders */}
            <div className="pt-2 space-y-2">
              <p className="text-[11px] font-bold uppercase tracking-wider text-neutral-500">
                Connect With Us
              </p>
              <div className="flex items-center gap-3">
                <a
                  href={restaurantConfig.socials.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded-lg bg-neutral-900 border border-neutral-800 text-xs text-neutral-300 hover:text-white hover:border-neutral-700"
                >
                  Facebook
                </a>
                <a
                  href={restaurantConfig.socials.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded-lg bg-neutral-900 border border-neutral-800 text-xs text-neutral-300 hover:text-white hover:border-neutral-700"
                >
                  Instagram
                </a>
                <a
                  href={restaurantConfig.socials.tiktok}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded-lg bg-neutral-900 border border-neutral-800 text-xs text-neutral-300 hover:text-white hover:border-neutral-700"
                >
                  TikTok
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom copyright */}
        <div className="pt-8 border-t border-neutral-900/80 text-center text-xs text-neutral-500 font-medium">
          <p>© 2026 {restaurantConfig.name}. All Rights Reserved.</p>
        </div>

      </div>
    </footer>
  );
};
