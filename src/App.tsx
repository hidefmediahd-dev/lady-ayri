/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import AboutPhilosophy from "./components/AboutPhilosophy";
import Storefront from "./components/Storefront";
import UgcGallery from "./components/UgcGallery";
import BookingPanel from "./components/BookingPanel";
import SecureCheckoutModal from "./components/SecureCheckoutModal";
import CartDrawer from "./components/CartDrawer";
import Footer from "./components/Footer";
import { Product, CartItem, BookingService } from "./types";
import { SERVICES } from "./data";

export default function App() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  
  // Active appointment details during deposit payment
  const [checkoutService, setCheckoutService] = useState<BookingService>(SERVICES[0]);
  const [checkoutDate, setCheckoutDate] = useState("");
  const [checkoutTime, setCheckoutTime] = useState("");

  // Real-time booking completion state to trigger SMS alert banners
  const [bookingSuccessData, setBookingSuccessData] = useState<{
    service: BookingService;
    date: string;
    time: string;
  } | null>(null);

  // Smooth scroll logic
  const handleScrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  // Cart operations
  const handleAddToCart = (product: Product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
  };

  const handleUpdateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      handleRemoveItem(productId);
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.product.id === productId ? { ...item, quantity } : item))
    );
  };

  const handleRemoveItem = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  // Secure booking operations
  const handleOpenCheckoutModal = (service: BookingService, date: string, time: string) => {
    setCheckoutService(service);
    setCheckoutDate(date);
    setCheckoutTime(time);
    setIsCheckoutOpen(true);
  };

  const handleConfirmBooking = (service: BookingService, date: string, time: string) => {
    // Set success data to render SMS/Email logs directly within the App Mockup panel
    setBookingSuccessData({ service, date, time });
    
    // Auto scroll the customer to view their dynamic receipt logs
    setTimeout(() => {
      handleScrollToSection("booking");
    }, 100);
  };

  const handleClearBookingSuccess = () => {
    setBookingSuccessData(null);
  };

  return (
    <div className="relative min-h-screen bg-brand-cream selection:bg-brand-gold selection:text-brand-espresso">
      
      {/* 1. Header Navigation */}
      <Header
        cart={cart}
        onOpenCart={() => setIsCartOpen(true)}
        onScrollToSection={handleScrollToSection}
      />

      {/* Main Experience Layout */}
      <main>
        {/* 2. Premium Hero Section with HD Loop simulator */}
        <Hero onScrollToSection={handleScrollToSection} />

        {/* Transition: Elegant brand philosophy */}
        <AboutPhilosophy />

        {/* 3. Interactive Storefront with filter tabs & Quickview */}
        <Storefront onAddToCart={handleAddToCart} />

        {/* 4. Masonry UGC Gallery showing off authentic curls */}
        <UgcGallery />

        {/* 5. Interactive Service Booking Suite & Mobile App Simulator */}
        <BookingPanel
          onOpenCheckoutModal={handleOpenCheckoutModal}
          bookingSuccessData={bookingSuccessData}
          onClearBookingSuccess={handleClearBookingSuccess}
        />
      </main>

      {/* 6. Footer Information Block */}
      <Footer />

      {/* Side sliding Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      {/* Pop up Secure Escrow Deposit checkout modal (Shop Pay/Apple Pay simulator) */}
      <SecureCheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        service={checkoutService}
        date={checkoutDate}
        time={checkoutTime}
        onConfirmBooking={handleConfirmBooking}
      />

    </div>
  );
}
