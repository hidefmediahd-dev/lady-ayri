/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { X, ShieldCheck, CheckCircle2, Lock, CreditCard, Apple, Sparkles } from "lucide-react";
import { BookingService } from "../types";

interface SecureCheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  service: BookingService;
  date: string;
  time: string;
  onConfirmBooking: (service: BookingService, date: string, time: string) => void;
}

export default function SecureCheckoutModal({
  isOpen,
  onClose,
  service,
  date,
  time,
  onConfirmBooking
}: SecureCheckoutModalProps) {
  const [paymentMethod, setPaymentMethod] = useState<"card" | "apple" | "shop">("card");
  const [isProcessing, setIsProcessing] = useState(false);
  const [cardNumber, setCardNumber] = useState("••••  ••••  ••••  4822");
  const [cardExpiry, setCardExpiry] = useState("08/29");
  const [cardCvc, setCardCvc] = useState("•••");
  const [cardName, setCardName] = useState("Nia Jenkins");

  if (!isOpen) return null;

  const handlePayment = (method: "card" | "apple" | "shop") => {
    setIsProcessing(true);
    setPaymentMethod(method);

    // Simulate luxury processing lag
    setTimeout(() => {
      setIsProcessing(false);
      onConfirmBooking(service, date, time);
      onClose();
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4 sm:p-6">
      
      {/* Modal Container */}
      <div
        id="secure-checkout-container"
        className="relative w-full max-w-md bg-brand-cream border border-brand-gold/30 rounded-lg shadow-2xl overflow-hidden animate-fade-in flex flex-col"
      >
        
        {/* Header with Close */}
        <div className="flex items-center justify-between border-b border-brand-gold/10 px-6 py-4 bg-brand-sand/45">
          <div className="flex items-center space-x-2">
            <Lock className="h-4 w-4 text-brand-gold" />
            <h3 className="font-serif text-sm font-semibold text-brand-espresso uppercase tracking-wider">
              Secure Deposit Gateway
            </h3>
          </div>
          <button
            id="btn-close-checkout"
            onClick={onClose}
            className="p-1 hover:bg-brand-stone rounded text-brand-espresso hover:text-brand-pink transition"
            disabled={isProcessing}
          >
            <X className="h-4.5 w-4.5" />
          </button>
        </div>

        {/* Processing State Overlay */}
        {isProcessing && (
          <div className="absolute inset-0 bg-brand-cream/90 backdrop-blur-sm z-30 flex flex-col items-center justify-center p-6 text-center space-y-4">
            {/* Elegant Luxury Gold Spinner */}
            <div className="relative flex items-center justify-center">
              <div className="h-12 w-12 rounded-full border-4 border-brand-pink/20 border-t-brand-pink animate-spin" />
              <Sparkles className="absolute h-5 w-5 text-brand-gold animate-pulse" />
            </div>
            <div className="space-y-1">
              <h4 className="font-serif text-base font-medium text-brand-espresso">
                Encrypting Escrow Deposit...
              </h4>
              <p className="font-sans text-[11px] text-brand-taupe">
                Securing through 256-bit bank level tokenization
              </p>
            </div>
          </div>
        )}

        {/* Modal Core Content */}
        <div className="p-6 space-y-6 overflow-y-auto max-h-[80vh]">
          
          {/* Booking Summary Ticket */}
          <div className="rounded-md border border-dashed border-brand-gold/30 bg-brand-sand/25 p-4 space-y-2">
            <div className="flex items-center justify-between text-xs border-b border-brand-gold/10 pb-2 mb-2">
              <span className="font-sans text-[10px] uppercase tracking-wider text-brand-taupe font-bold">
                Atelier Appointment Summary
              </span>
              <span className="font-sans text-[10px] bg-brand-pink/15 text-brand-pink px-2 py-0.5 rounded-full font-bold border border-brand-pink/25 animate-pulse">
                1-on-1 VIP
              </span>
            </div>
            <div className="space-y-1">
              <h4 className="font-serif text-base font-semibold text-brand-espresso leading-snug">
                {service.name}
              </h4>
              <p className="font-sans text-xs text-brand-charcoal/80 font-light">
                {date} at {time}
              </p>
              <p className="font-sans text-[11px] text-brand-taupe">
                Duration: {service.duration} • Master Stylist Session
              </p>
            </div>

            <div className="flex justify-between items-center text-xs pt-3 border-t border-brand-gold/10 mt-3 font-semibold text-brand-espresso">
              <span>Secure Booking Deposit:</span>
              <span className="font-serif text-lg text-brand-gold font-bold">${service.deposit}</span>
            </div>
          </div>

          {/* Express Payment Options */}
          <div className="space-y-2.5">
            <span className="block font-sans text-[10px] uppercase tracking-widest text-brand-taupe font-bold">
              Express Secure Checkout
            </span>
            <div className="grid grid-cols-2 gap-3">
              {/* Apple Pay Button */}
              <button
                id="btn-apple-pay"
                onClick={() => handlePayment("apple")}
                className="flex items-center justify-center space-x-1.5 rounded-md bg-black text-white hover:opacity-90 py-3.5 transition duration-300 focus:outline-none cursor-pointer"
              >
                <Apple className="h-4.5 w-4.5 fill-current" />
                <span className="font-sans text-[11px] font-bold tracking-tight">Pay</span>
              </button>

              {/* Shop Pay Button */}
              <button
                id="btn-shop-pay"
                onClick={() => handlePayment("shop")}
                className="flex items-center justify-center rounded-md bg-[#5a31f4] text-white hover:opacity-90 py-3.5 transition duration-300 focus:outline-none cursor-pointer"
              >
                <span className="font-sans text-[12px] font-black italic tracking-tighter">shop</span>
                <span className="font-sans text-[12px] font-bold tracking-tight">pay</span>
              </button>
            </div>
          </div>

          {/* Divider */}
          <div className="relative flex items-center justify-center">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-brand-gold/10" />
            </div>
            <span className="relative bg-brand-cream px-3 font-sans text-[9px] uppercase tracking-widest text-brand-taupe">
              Or Pay with Card
            </span>
          </div>

          {/* Credit Card Input Form */}
          <form onSubmit={(e) => { e.preventDefault(); handlePayment("card"); }} className="space-y-4">
            
            {/* Cardholder Name */}
            <div className="space-y-1">
              <label className="block font-sans text-[10px] uppercase tracking-widest text-brand-taupe font-bold">
                Cardholder Name
              </label>
              <input
                type="text"
                required
                value={cardName}
                onChange={(e) => setCardName(e.target.value)}
                className="w-full bg-brand-stone text-brand-espresso border border-brand-gold/15 rounded px-3.5 py-2.5 text-xs focus:outline-none focus:ring-1 focus:ring-brand-gold font-medium"
              />
            </div>

            {/* Card Number */}
            <div className="space-y-1">
              <label className="block font-sans text-[10px] uppercase tracking-widest text-brand-taupe font-bold">
                Card Number
              </label>
              <div className="relative">
                <input
                  type="text"
                  required
                  value={cardNumber}
                  onChange={(e) => setCardNumber(e.target.value)}
                  className="w-full bg-brand-stone text-brand-espresso border border-brand-gold/15 rounded pl-10 pr-3.5 py-2.5 text-xs focus:outline-none focus:ring-1 focus:ring-brand-gold font-mono"
                />
                <CreditCard className="absolute left-3.5 top-3 h-4 w-4 text-brand-gold/70" />
              </div>
            </div>

            {/* Expiry & CVC */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="block font-sans text-[10px] uppercase tracking-widest text-brand-taupe font-bold">
                  Expiration Date
                </label>
                <input
                  type="text"
                  required
                  value={cardExpiry}
                  onChange={(e) => setCardExpiry(e.target.value)}
                  placeholder="MM/YY"
                  className="w-full bg-brand-stone text-brand-espresso border border-brand-gold/15 rounded px-3.5 py-2.5 text-xs focus:outline-none focus:ring-1 focus:ring-brand-gold font-mono"
                />
              </div>
              <div className="space-y-1">
                <label className="block font-sans text-[10px] uppercase tracking-widest text-brand-taupe font-bold">
                  Security CVC
                </label>
                <input
                  type="text"
                  required
                  value={cardCvc}
                  onChange={(e) => setCardCvc(e.target.value)}
                  placeholder="CVC"
                  className="w-full bg-brand-stone text-brand-espresso border border-brand-gold/15 rounded px-3.5 py-2.5 text-xs focus:outline-none focus:ring-1 focus:ring-brand-gold font-mono"
                />
              </div>
            </div>

            {/* Standard Checkout CTA */}
            <button
              type="submit"
              id="btn-card-submit"
              className="w-full flex items-center justify-center space-x-2 py-4 rounded bg-brand-pink text-brand-espresso hover:bg-brand-pink-dark transition duration-300 font-sans text-xs uppercase tracking-widest font-semibold cursor-pointer border border-brand-pink"
            >
              <span>Complete Escrow Deposit — ${service.deposit}</span>
            </button>
          </form>

          {/* Secure Badging footer */}
          <div className="flex items-center justify-center space-x-2 text-[10px] text-brand-taupe/80">
            <ShieldCheck className="h-4.5 w-4.5 text-brand-gold shrink-0" />
            <span>256-Bit SSL Encrypted Escrow Account • Lady Ayri Inc.</span>
          </div>

        </div>
      </div>
    </div>
  );
}
