import React, { useState, useEffect } from 'react';
import { ShoppingBag, Menu as MenuIcon, X, Phone, UtensilsCrossed } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { restaurantConfig } from '../config/restaurantConfig';
import { getWhatsAppDirectUrl } from '../utils/whatsapp';

export const Navbar: React.FC = () => {
  const { totalCount, setIsCartOpen } = useCart();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Menu', href: '#menu' },
    { name: 'Offers', href: '#offers' },
    { name: 'Why Us', href: '#why-us' },
    { name: 'About', href: '#about' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Contact', href: '#contact' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-md py-3 border-b border-amber-100'
          : 'bg-gradient-to-b from-neutral-900/80 to-transparent text-white py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, '#home')}
            className="flex items-center gap-2 group cursor-pointer"
          >
            <div className="w-10 h-10 rounded-xl bg-red-600 flex items-center justify-center text-white shadow-lg shadow-red-600/30 group-hover:scale-105 transition-transform">
              <UtensilsCrossed className="w-6 h-6" />
            </div>
            <div>
              <span
                className={`text-2xl font-black tracking-tight block ${
                  isScrolled ? 'text-neutral-900' : 'text-white'
                }`}
              >
                AIOUNAWAN
              </span>
              <span className="text-[10px] font-semibold tracking-widest text-red-500 uppercase block -mt-1">
                Fast Food
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className={`text-sm font-semibold transition-colors hover:text-red-600 ${
                  isScrolled ? 'text-neutral-700' : 'text-neutral-100 hover:text-white'
                }`}
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Action Controls */}
          <div className="flex items-center gap-3">
            {/* Phone Quick Link */}
            <a
              href={getWhatsAppDirectUrl('Assalam-o-Alaikum AIOUNAWAN, I would like to inquire about your menu.')}
              target="_blank"
              rel="noopener noreferrer"
              className={`hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold transition-all border ${
                isScrolled
                  ? 'border-emerald-500 text-emerald-700 bg-emerald-50 hover:bg-emerald-100'
                  : 'border-emerald-400/50 text-emerald-300 bg-emerald-950/40 hover:bg-emerald-900/50'
              }`}
            >
              <Phone className="w-3.5 h-3.5 text-emerald-500 animate-pulse" />
              <span>{restaurantConfig.whatsappNumberDisplay}</span>
            </a>

            {/* Shopping Cart Button */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative p-2.5 rounded-xl bg-red-600 text-white shadow-lg shadow-red-600/30 hover:bg-red-700 transition-all active:scale-95 flex items-center gap-2"
              aria-label="View Shopping Cart"
            >
              <ShoppingBag className="w-5 h-5" />
              <span className="hidden md:inline text-xs font-bold uppercase tracking-wider pr-1">
                Cart
              </span>
              {totalCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-amber-400 text-neutral-950 text-xs font-black w-5 h-5 rounded-full flex items-center justify-center border-2 border-white animate-bounce">
                  {totalCount}
                </span>
              )}
            </button>

            {/* Mobile Hamburger Toggle */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`lg:hidden p-2 rounded-xl transition-colors ${
                isScrolled ? 'text-neutral-900 hover:bg-neutral-100' : 'text-white hover:bg-white/10'
              }`}
              aria-label="Toggle navigation menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-neutral-900 text-white border-b border-neutral-800 px-6 py-6 space-y-4 shadow-2xl animate-fadeIn">
          <div className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="text-lg font-semibold text-neutral-200 hover:text-red-500 py-2 border-b border-neutral-800/60 transition-colors"
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="pt-2 flex flex-col gap-3">
            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                setIsCartOpen(true);
              }}
              className="w-full py-3 rounded-xl bg-red-600 font-bold text-white flex items-center justify-center gap-2 shadow-lg shadow-red-600/30"
            >
              <ShoppingBag className="w-5 h-5" />
              <span>View Cart ({totalCount} items)</span>
            </button>

            <a
              href={getWhatsAppDirectUrl('Assalam-o-Alaikum AIOUNAWAN, I want to place an order.')}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3 rounded-xl bg-emerald-600 font-bold text-white flex items-center justify-center gap-2 shadow-lg shadow-emerald-600/30"
            >
              <Phone className="w-5 h-5" />
              <span>WhatsApp: {restaurantConfig.whatsappNumberDisplay}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
