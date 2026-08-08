import React from 'react';
import { useCart } from '../context/CartContext';
import { restaurantConfig } from '../config/restaurantConfig';
import { getWhatsAppOrderUrl } from '../utils/whatsapp';
import { X, Trash2, Plus, Minus, ShoppingBag, Send, Bike, Store, FileText } from 'lucide-react';

export const CartDrawer: React.FC = () => {
  const {
    cart,
    removeFromCart,
    updateQuantity,
    clearCart,
    subtotal,
    deliveryFee,
    total,
    isCartOpen,
    setIsCartOpen,
    orderDetails,
    setOrderDetails,
    setIsOrderModalOpen,
    setPlacedOrderMessage,
  } = useCart();

  if (!isCartOpen) return null;

  const handlePlaceWhatsAppOrder = (e: React.FormEvent) => {
    e.preventDefault();

    if (cart.length === 0) return;

    if (!orderDetails.customerName.trim() || !orderDetails.phone.trim()) {
      alert('Please enter your Name and Mobile Phone number to proceed.');
      return;
    }

    if (orderDetails.orderType === 'Delivery' && !orderDetails.deliveryAddress.trim()) {
      alert('Please enter your Delivery Address.');
      return;
    }

    const waUrl = getWhatsAppOrderUrl(cart, orderDetails, subtotal, deliveryFee);
    setPlacedOrderMessage(waUrl);
    setIsCartOpen(false);
    setIsOrderModalOpen(true);

    // Also attempt window open directly
    window.open(waUrl, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-neutral-950/70 backdrop-blur-sm flex justify-end animate-fadeIn">
      <div className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col justify-between overflow-y-auto">
        
        {/* Drawer Header */}
        <div className="p-5 border-b border-neutral-100 flex items-center justify-between bg-neutral-900 text-white sticky top-0 z-10">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-red-600 flex items-center justify-center font-bold">
              <ShoppingBag className="w-4 h-4 text-white" />
            </div>
            <div>
              <h2 className="text-lg font-black tracking-tight">Your Order Cart</h2>
              <p className="text-[11px] text-neutral-400 font-medium">
                {cart.length} item{cart.length !== 1 ? 's' : ''} in cart
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {cart.length > 0 && (
              <button
                onClick={clearCart}
                className="text-xs font-bold text-red-400 hover:text-red-300 px-2 py-1 rounded-md hover:bg-neutral-800 transition-colors"
              >
                Clear
              </button>
            )}
            <button
              onClick={() => setIsCartOpen(false)}
              className="p-1.5 rounded-lg text-neutral-400 hover:text-white hover:bg-neutral-800 transition-colors"
              aria-label="Close cart"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Drawer Content */}
        {cart.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center p-8 text-center space-y-4">
            <div className="w-20 h-20 rounded-full bg-neutral-100 text-neutral-400 flex items-center justify-center">
              <ShoppingBag className="w-10 h-10" />
            </div>
            <div className="space-y-1">
              <h3 className="text-xl font-bold text-neutral-800">Your cart is empty</h3>
              <p className="text-xs text-neutral-500 max-w-xs mx-auto">
                Explore our menu and add delicious burgers, pizza, or shawarmas!
              </p>
            </div>
            <button
              onClick={() => setIsCartOpen(false)}
              className="px-6 py-2.5 bg-red-600 text-white font-bold text-xs rounded-xl hover:bg-red-700 transition-colors shadow-md"
            >
              Browse Menu
            </button>
          </div>
        ) : (
          <div className="flex-1 p-5 space-y-6">
            
            {/* Cart Items List */}
            <div className="space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-neutral-500 border-b border-neutral-100 pb-2">
                Selected Food Items
              </h3>
              {cart.map((item) => (
                <div
                  key={item.menuItem.id}
                  className="flex items-center gap-3 p-3 rounded-2xl bg-neutral-50 border border-neutral-100"
                >
                  <img
                    src={item.menuItem.image}
                    alt={item.menuItem.name}
                    referrerPolicy="no-referrer"
                    className="w-14 h-14 rounded-xl object-cover shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-bold text-neutral-900 truncate">
                      {item.menuItem.name}
                    </h4>
                    <p className="text-xs font-black text-red-600">
                      {restaurantConfig.currency} {item.menuItem.price * item.quantity}
                    </p>
                  </div>

                  <div className="flex items-center gap-1 bg-white p-1 rounded-xl border border-neutral-200">
                    <button
                      onClick={() => updateQuantity(item.menuItem.id, item.quantity - 1)}
                      className="w-6 h-6 rounded-md bg-neutral-100 text-neutral-700 flex items-center justify-center font-bold text-xs hover:bg-neutral-200"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="w-5 text-center text-xs font-bold">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.menuItem.id, item.quantity + 1)}
                      className="w-6 h-6 rounded-md bg-neutral-100 text-neutral-700 flex items-center justify-center font-bold text-xs hover:bg-neutral-200"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>

                  <button
                    onClick={() => removeFromCart(item.menuItem.id)}
                    className="p-1.5 text-neutral-400 hover:text-red-600 transition-colors"
                    aria-label="Remove item"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>

            {/* Customer Details Form */}
            <form id="checkout-form" onSubmit={handlePlaceWhatsAppOrder} className="space-y-4 pt-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-neutral-500 border-b border-neutral-100 pb-2">
                Order & Delivery Information
              </h3>

              {/* Order Type Toggle */}
              <div className="grid grid-cols-2 gap-2 p-1 bg-neutral-100 rounded-2xl">
                <button
                  type="button"
                  onClick={() => setOrderDetails({ ...orderDetails, orderType: 'Delivery' })}
                  className={`py-2 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                    orderDetails.orderType === 'Delivery'
                      ? 'bg-red-600 text-white shadow-sm'
                      : 'text-neutral-600 hover:text-neutral-900'
                  }`}
                >
                  <Bike className="w-3.5 h-3.5" />
                  <span>Delivery</span>
                </button>

                <button
                  type="button"
                  onClick={() => setOrderDetails({ ...orderDetails, orderType: 'Pickup' })}
                  className={`py-2 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                    orderDetails.orderType === 'Pickup'
                      ? 'bg-red-600 text-white shadow-sm'
                      : 'text-neutral-600 hover:text-neutral-900'
                  }`}
                >
                  <Store className="w-3.5 h-3.5" />
                  <span>Takeaway / Pickup</span>
                </button>
              </div>

              <div>
                <label className="block text-xs font-bold text-neutral-700 mb-1">
                  Customer Name *
                </label>
                <input
                  type="text"
                  required
                  value={orderDetails.customerName}
                  onChange={(e) =>
                    setOrderDetails({ ...orderDetails, customerName: e.target.value })
                  }
                  placeholder="e.g. Usman Malik"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 text-xs font-medium focus:ring-2 focus:ring-red-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-neutral-700 mb-1">
                  Mobile Phone Number *
                </label>
                <input
                  type="tel"
                  required
                  value={orderDetails.phone}
                  onChange={(e) => setOrderDetails({ ...orderDetails, phone: e.target.value })}
                  placeholder="0301 2345678"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 text-xs font-medium focus:ring-2 focus:ring-red-500 focus:outline-none"
                />
              </div>

              {orderDetails.orderType === 'Delivery' && (
                <div>
                  <label className="block text-xs font-bold text-neutral-700 mb-1">
                    Delivery Address *
                  </label>
                  <textarea
                    rows={2}
                    required
                    value={orderDetails.deliveryAddress}
                    onChange={(e) =>
                      setOrderDetails({ ...orderDetails, deliveryAddress: e.target.value })
                    }
                    placeholder="House / Street / Area address..."
                    className="w-full px-3.5 py-2 rounded-xl border border-neutral-200 text-xs font-medium focus:ring-2 focus:ring-red-500 focus:outline-none"
                  />
                </div>
              )}

              <div>
                <label className="block text-xs font-bold text-neutral-700 mb-1">
                  Additional Note (Optional)
                </label>
                <input
                  type="text"
                  value={orderDetails.additionalNotes}
                  onChange={(e) =>
                    setOrderDetails({ ...orderDetails, additionalNotes: e.target.value })
                  }
                  placeholder="e.g. Extra mayo, less spicy, no onions"
                  className="w-full px-3.5 py-2 rounded-xl border border-neutral-200 text-xs font-medium focus:ring-2 focus:ring-red-500 focus:outline-none"
                />
              </div>
            </form>

          </div>
        )}

        {/* Drawer Footer Checkout Summary */}
        {cart.length > 0 && (
          <div className="p-5 border-t border-neutral-200 bg-neutral-50 sticky bottom-0 space-y-3">
            <div className="space-y-1.5 text-xs text-neutral-600 font-semibold">
              <div className="flex justify-between">
                <span>Items Subtotal</span>
                <span className="font-bold text-neutral-900">
                  {restaurantConfig.currency} {subtotal}
                </span>
              </div>
              {orderDetails.orderType === 'Delivery' && (
                <div className="flex justify-between">
                  <span>Standard Delivery Fee</span>
                  <span className="font-bold text-neutral-900">
                    {restaurantConfig.currency} {deliveryFee}
                  </span>
                </div>
              )}
              <div className="flex justify-between text-base font-black text-neutral-900 pt-2 border-t border-neutral-200">
                <span>Total Amount</span>
                <span className="text-red-600">
                  {restaurantConfig.currency} {total}
                </span>
              </div>
            </div>

            <button
              type="submit"
              form="checkout-form"
              className="w-full py-4 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-sm shadow-xl shadow-emerald-600/30 flex items-center justify-center gap-2 transition-all active:scale-95 cursor-pointer"
            >
              <Send className="w-4 h-4" />
              <span>Order via WhatsApp ({restaurantConfig.currency} {total})</span>
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
