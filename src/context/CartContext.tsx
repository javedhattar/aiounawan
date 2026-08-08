import React, { createContext, useContext, useState, useEffect } from 'react';
import { CartItem, MenuItem, OrderDetails, SpecialOffer } from '../types';
import { restaurantConfig } from '../config/restaurantConfig';

interface CartContextType {
  cart: CartItem[];
  addToCart: (item: MenuItem, quantity?: number) => void;
  addOfferToCart: (offer: SpecialOffer) => void;
  removeFromCart: (itemId: string) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  clearCart: () => void;
  subtotal: number;
  deliveryFee: number;
  total: number;
  totalCount: number;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  orderDetails: OrderDetails;
  setOrderDetails: React.Dispatch<React.SetStateAction<OrderDetails>>;
  toastMessage: string | null;
  showToast: (msg: string) => void;
  isOrderModalOpen: boolean;
  setIsOrderModalOpen: (open: boolean) => void;
  placedOrderMessage: string | null;
  setPlacedOrderMessage: (msg: string | null) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

const CART_STORAGE_KEY = 'aiounawan_cart_items_v1';

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false);
  const [placedOrderMessage, setPlacedOrderMessage] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const [orderDetails, setOrderDetails] = useState<OrderDetails>({
    customerName: '',
    phone: '',
    orderType: 'Delivery',
    deliveryAddress: '',
    additionalNotes: '',
  });

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 3000);
  };

  const addToCart = (menuItem: MenuItem, quantity = 1) => {
    setCart((prevCart) => {
      const existingIndex = prevCart.findIndex((i) => i.menuItem.id === menuItem.id);
      if (existingIndex > -1) {
        const updated = [...prevCart];
        updated[existingIndex].quantity += quantity;
        return updated;
      }
      return [...prevCart, { menuItem, quantity }];
    });
    showToast(`Added "${menuItem.name}" to cart!`);
  };

  const addOfferToCart = (offer: SpecialOffer) => {
    // Convert special offer into a menu item structure
    const offerMenuItem: MenuItem = {
      id: `offer-${offer.id}`,
      name: offer.title,
      category: 'Burgers',
      description: offer.items.join(' + '),
      price: offer.discountedPrice,
      originalPrice: offer.originalPrice,
      image: offer.image,
      popular: offer.popular,
      available: true,
    };
    addToCart(offerMenuItem, 1);
  };

  const removeFromCart = (itemId: string) => {
    setCart((prev) => prev.filter((i) => i.menuItem.id !== itemId));
    showToast('Item removed from cart');
  };

  const updateQuantity = (itemId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(itemId);
      return;
    }
    setCart((prev) =>
      prev.map((i) => (i.menuItem.id === itemId ? { ...i, quantity } : i))
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  const subtotal = cart.reduce((acc, item) => acc + item.menuItem.price * item.quantity, 0);
  const deliveryFee = orderDetails.orderType === 'Delivery' ? restaurantConfig.deliveryFee : 0;
  const total = subtotal + deliveryFee;
  const totalCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        addOfferToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        subtotal,
        deliveryFee,
        total,
        totalCount,
        isCartOpen,
        setIsCartOpen,
        orderDetails,
        setOrderDetails,
        toastMessage,
        showToast,
        isOrderModalOpen,
        setIsOrderModalOpen,
        placedOrderMessage,
        setPlacedOrderMessage,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
