import React, { useState } from 'react';
import { restaurantConfig } from '../config/restaurantConfig';
import { getWhatsAppDirectUrl } from '../utils/whatsapp';
import { OpeningHours } from './OpeningHours';
import { Phone, MapPin, Send, MessageSquare, ShoppingBag } from 'lucide-react';

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    message: '',
  });

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Assalam-o-Alaikum ${restaurantConfig.name}, my name is ${formData.name || 'Customer'} (Phone: ${formData.phone || 'N/A'}).\n\nMessage: ${formData.message}`;
    const url = `https://wa.me/${restaurantConfig.whatsappNumberFormatted}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  };

  const scrollToMenu = () => {
    const menuSection = document.querySelector('#menu');
    if (menuSection) {
      menuSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="contact" className="py-20 bg-neutral-50 scroll-mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-14">
          <span className="text-xs font-black uppercase tracking-widest text-red-600 bg-red-100 px-3 py-1 rounded-full">
            GET IN TOUCH
          </span>
          <h2 className="text-3xl sm:text-5xl font-black text-neutral-900 tracking-tight">
            Contact & Location
          </h2>
          <p className="text-neutral-600 text-sm sm:text-base font-medium">
            Have a question, catering request, or order inquiry? Reach out directly via WhatsApp!
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column - Contact Cards & Info */}
          <div className="lg:col-span-6 space-y-6">
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-neutral-200/80 shadow-sm space-y-6">
              <div>
                <h3 className="text-2xl font-black text-neutral-900">{restaurantConfig.name}</h3>
                <p className="text-sm text-neutral-500 font-medium mt-1">
                  {restaurantConfig.tagline}
                </p>
              </div>

              {/* Direct WhatsApp Callout Box */}
              <div className="p-5 rounded-2xl bg-emerald-50 border border-emerald-200 space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center font-bold">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-emerald-800 uppercase tracking-wider">
                      WhatsApp Orders & Inquiry
                    </p>
                    <p className="text-xl font-black text-emerald-950">
                      {restaurantConfig.whatsappNumberDisplay}
                    </p>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <a
                    href={getWhatsAppDirectUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-3 px-4 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-md flex items-center justify-center gap-2 transition-all cursor-pointer"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>Chat on WhatsApp</span>
                  </a>

                  <button
                    onClick={scrollToMenu}
                    className="flex-1 py-3 px-4 bg-red-600 hover:bg-red-700 text-white font-bold text-xs rounded-xl shadow-md flex items-center justify-center gap-2 transition-all cursor-pointer"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    <span>Order Now</span>
                  </button>
                </div>
              </div>

              {/* Location Note Box */}
              <div className="flex items-start gap-3 p-4 rounded-2xl bg-neutral-50 border border-neutral-200/80">
                <MapPin className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-neutral-900 uppercase tracking-wider">
                    Location & Delivery
                  </h4>
                  <p className="text-xs text-neutral-600 font-medium mt-1">
                    {restaurantConfig.addressNote}
                  </p>
                </div>
              </div>
            </div>

            {/* Opening Hours Widget */}
            <OpeningHours />
          </div>

          {/* Right Column - Contact Form */}
          <div className="lg:col-span-6 bg-white p-6 sm:p-8 rounded-3xl border border-neutral-200/80 shadow-sm space-y-6">
            <div>
              <h3 className="text-2xl font-black text-neutral-900">Send Us a Message</h3>
              <p className="text-xs text-neutral-500 font-medium mt-1">
                Fill out the form below to send an instant message query via WhatsApp.
              </p>
            </div>

            <form onSubmit={handleFormSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-neutral-700 uppercase tracking-wider mb-1.5">
                  Your Full Name
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. Muhammad Ali"
                  className="w-full px-4 py-3 rounded-xl border border-neutral-200 text-sm font-medium focus:ring-2 focus:ring-red-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-neutral-700 uppercase tracking-wider mb-1.5">
                  Mobile Number
                </label>
                <input
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="0300 1234567"
                  className="w-full px-4 py-3 rounded-xl border border-neutral-200 text-sm font-medium focus:ring-2 focus:ring-red-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-neutral-700 uppercase tracking-wider mb-1.5">
                  Your Message or Special Request
                </label>
                <textarea
                  rows={4}
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Type your question or delivery requirement here..."
                  className="w-full px-4 py-3 rounded-xl border border-neutral-200 text-sm font-medium focus:ring-2 focus:ring-red-500 focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-lg shadow-emerald-600/30 flex items-center justify-center gap-2 transition-all active:scale-95 cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>Send Message via WhatsApp</span>
              </button>
            </form>
          </div>

        </div>

      </div>
    </section>
  );
};
