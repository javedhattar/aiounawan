import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { restaurantConfig } from '../config/restaurantConfig';
import { CheckCircle, ExternalLink, Copy, Check, X } from 'lucide-react';

export const OrderConfirmationModal: React.FC = () => {
  const {
    isOrderModalOpen,
    setIsOrderModalOpen,
    placedOrderMessage,
    clearCart,
  } = useCart();

  const [copied, setCopied] = useState(false);

  if (!isOrderModalOpen || !placedOrderMessage) return null;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(placedOrderMessage);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleFinish = () => {
    clearCart();
    setIsOrderModalOpen(false);
  };

  return (
    <div className="fixed inset-0 z-50 bg-neutral-950/80 backdrop-blur-md flex items-center justify-center p-4 animate-fadeIn">
      <div className="relative max-w-lg w-full bg-white rounded-3xl overflow-hidden shadow-2xl border border-neutral-100 p-6 sm:p-8 space-y-6 text-center">
        
        <button
          onClick={handleFinish}
          className="absolute top-4 right-4 p-1.5 rounded-full bg-neutral-100 text-neutral-500 hover:text-neutral-800 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-inner">
          <CheckCircle className="w-10 h-10" />
        </div>

        <div className="space-y-2">
          <h3 className="text-2xl font-black text-neutral-900">Order Prepared for WhatsApp!</h3>
          <p className="text-xs text-neutral-600 font-medium leading-relaxed">
            Your food order list and customer details have been generated. Click the button below to open WhatsApp and send your order directly to{' '}
            <strong className="text-neutral-900">{restaurantConfig.name}</strong> ({restaurantConfig.whatsappNumberDisplay}).
          </p>
        </div>

        <div className="p-4 rounded-2xl bg-neutral-50 border border-neutral-200 text-left text-xs font-mono text-neutral-700 max-h-32 overflow-y-auto space-y-1">
          <p className="font-bold text-neutral-900 font-sans">Message Preview:</p>
          <p className="whitespace-pre-wrap">{decodeURIComponent(placedOrderMessage.split('text=')[1] || '')}</p>
        </div>

        <div className="space-y-3 pt-2">
          <a
            href={placedOrderMessage}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-4 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-sm shadow-xl shadow-emerald-600/30 flex items-center justify-center gap-2 transition-all cursor-pointer"
          >
            <ExternalLink className="w-4 h-4" />
            <span>Open WhatsApp Now</span>
          </a>

          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={handleCopyLink}
              className="py-2.5 px-3 rounded-xl bg-neutral-100 hover:bg-neutral-200 text-neutral-800 font-bold text-xs flex items-center justify-center gap-1.5 transition-colors"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied Link!' : 'Copy Order Link'}</span>
            </button>

            <button
              onClick={handleFinish}
              className="py-2.5 px-3 rounded-xl bg-neutral-900 hover:bg-neutral-800 text-white font-bold text-xs transition-colors"
            >
              Done & Clear Cart
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
