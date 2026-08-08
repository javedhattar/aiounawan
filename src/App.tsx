import React from 'react';
import { CartProvider, useCart } from './context/CartContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { MenuSection } from './components/MenuSection';
import { SpecialOffers } from './components/SpecialOffers';
import { WhyChooseUs } from './components/WhyChooseUs';
import { AboutSection } from './components/AboutSection';
import { GallerySection } from './components/GallerySection';
import { ReviewsSection } from './components/ReviewsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { OrderConfirmationModal } from './components/OrderConfirmationModal';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { ScrollToTop } from './components/ScrollToTop';
import { Toast } from './components/Toast';

const MainContent: React.FC = () => {
  const { toastMessage } = useCart();

  return (
    <div className="min-h-screen bg-white text-neutral-900 font-sans selection:bg-red-600 selection:text-white antialiased">
      <Navbar />
      <main>
        <Hero />
        <MenuSection />
        <SpecialOffers />
        <WhyChooseUs />
        <AboutSection />
        <GallerySection />
        <ReviewsSection />
        <ContactSection />
      </main>
      <Footer />

      {/* Floating Overlays */}
      <CartDrawer />
      <OrderConfirmationModal />
      <FloatingWhatsApp />
      <ScrollToTop />
      <Toast message={toastMessage} />
    </div>
  );
};

export default function App() {
  return (
    <CartProvider>
      <MainContent />
    </CartProvider>
  );
}
