import { CartItem, OrderDetails } from '../types';
import { restaurantConfig } from '../config/restaurantConfig';

export function formatWhatsAppMessage(
  items: CartItem[],
  orderDetails: OrderDetails,
  subtotal: number,
  deliveryFee: number
): string {
  const isDelivery = orderDetails.orderType === 'Delivery';
  const total = subtotal + (isDelivery ? deliveryFee : 0);

  let message = `Assalam-o-Alaikum ${restaurantConfig.name}, I would like to place an order.\n\n`;
  message += `👤 *Customer Name:* ${orderDetails.customerName.trim() || 'N/A'}\n`;
  message += `📞 *Phone:* ${orderDetails.phone.trim() || 'N/A'}\n`;
  message += `🛵 *Order Type:* ${orderDetails.orderType}\n`;

  if (isDelivery) {
    message += `📍 *Delivery Address:* ${orderDetails.deliveryAddress.trim() || 'N/A'}\n`;
  }

  message += `\n🛒 *Order Items:*\n`;
  items.forEach((item, index) => {
    const itemTotal = item.menuItem.price * item.quantity;
    message += `${index + 1}. *${item.menuItem.name}* x ${item.quantity} - ${restaurantConfig.currency} ${itemTotal}\n`;
  });

  message += `\n💵 *Subtotal:* ${restaurantConfig.currency} ${subtotal}\n`;
  if (isDelivery) {
    message += `🚚 *Delivery Fee:* ${restaurantConfig.currency} ${deliveryFee}\n`;
  }
  message += `💰 *Total Amount:* *${restaurantConfig.currency} ${total}*\n`;

  if (orderDetails.additionalNotes && orderDetails.additionalNotes.trim()) {
    message += `\n📝 *Additional Note:* ${orderDetails.additionalNotes.trim()}\n`;
  }

  message += `\nPlease confirm my order. Thank you!`;

  return message;
}

export function getWhatsAppOrderUrl(
  items: CartItem[],
  orderDetails: OrderDetails,
  subtotal: number,
  deliveryFee: number
): string {
  const message = formatWhatsAppMessage(items, orderDetails, subtotal, deliveryFee);
  return `https://wa.me/${restaurantConfig.whatsappNumberFormatted}?text=${encodeURIComponent(message)}`;
}

export function getWhatsAppDirectUrl(customText?: string): string {
  const text = customText || `Assalam-o-Alaikum ${restaurantConfig.name}, I have an inquiry about your menu and delivery.`;
  return `https://wa.me/${restaurantConfig.whatsappNumberFormatted}?text=${encodeURIComponent(text)}`;
}

export function getSingleItemWhatsAppUrl(itemName: string, price: number): string {
  const message = `Assalam-o-Alaikum ${restaurantConfig.name}, I want to order *${itemName}* (${restaurantConfig.currency} ${price}). Please guide me with delivery details.`;
  return `https://wa.me/${restaurantConfig.whatsappNumberFormatted}?text=${encodeURIComponent(message)}`;
}
