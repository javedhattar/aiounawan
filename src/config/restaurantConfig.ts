import { BusinessConfig } from '../types';

export const restaurantConfig: BusinessConfig = {
  name: 'AIOUNAWAN',
  tagline: 'Delicious Food. Fresh Ingredients. Amazing Taste.',
  description: 'Enjoy delicious fast food prepared fresh with quality ingredients and served with the taste you love.',
  whatsappNumberDisplay: '0301-6756225',
  whatsappNumberFormatted: '923016756225',
  rawPhone: '03016756225',
  currency: 'Rs.',
  currencySymbol: '₨',
  deliveryFee: 150,
  freeDeliveryThreshold: 2000,
  openingHours: [
    { day: 'Monday', hours: '12:00 PM - 12:00 AM' },
    { day: 'Tuesday', hours: '12:00 PM - 12:00 AM' },
    { day: 'Wednesday', hours: '12:00 PM - 12:00 AM' },
    { day: 'Thursday', hours: '12:00 PM - 12:00 AM' },
    { day: 'Friday', hours: '12:00 PM - 01:00 AM' },
    { day: 'Saturday', hours: '12:00 PM - 01:00 AM' },
    { day: 'Sunday', hours: '12:00 PM - 12:00 AM' },
  ],
  socials: {
    facebook: 'https://facebook.com/AIOUNAWAN',
    instagram: 'https://instagram.com/AIOUNAWAN',
    tiktok: 'https://tiktok.com/@AIOUNAWAN',
    whatsapp: 'https://wa.me/923016756225',
  },
  addressNote: 'Contact us on WhatsApp for location and instant delivery details in your area.',
};
