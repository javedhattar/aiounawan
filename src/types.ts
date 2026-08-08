export type FoodCategory = 
  | 'All' 
  | 'Burgers' 
  | 'Pizza' 
  | 'Shawarma & Wraps' 
  | 'Fried Chicken' 
  | 'Fries' 
  | 'Sandwiches' 
  | 'Drinks';

export interface MenuItem {
  id: string;
  name: string;
  category: FoodCategory;
  description: string;
  price: number;
  originalPrice?: number;
  image: string;
  popular?: boolean;
  spicy?: boolean;
  available: boolean;
}

export interface SpecialOffer {
  id: string;
  title: string;
  badge: string;
  description: string;
  items: string[];
  originalPrice: number;
  discountedPrice: number;
  image: string;
  popular?: boolean;
}

export interface CartItem {
  menuItem: MenuItem;
  quantity: number;
  selectedOptions?: string[];
}

export type OrderType = 'Delivery' | 'Pickup';

export interface OrderDetails {
  customerName: string;
  phone: string;
  orderType: OrderType;
  deliveryAddress: string;
  additionalNotes: string;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  comment: string;
  date: string;
  avatar?: string;
}

export interface GalleryImage {
  id: string;
  title: string;
  category: 'Burgers' | 'Pizza' | 'Fries' | 'Chicken' | 'Drinks' | 'Restaurant';
  image: string;
}

export interface BusinessConfig {
  name: string;
  tagline: string;
  description: string;
  whatsappNumberDisplay: string;
  whatsappNumberFormatted: string;
  rawPhone: string;
  currency: string;
  currencySymbol: string;
  deliveryFee: number;
  freeDeliveryThreshold: number;
  openingHours: {
    day: string;
    hours: string;
  }[];
  socials: {
    facebook: string;
    instagram: string;
    tiktok: string;
    whatsapp: string;
  };
  addressNote: string;
}
