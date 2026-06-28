/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { X, Trash2, Plus, Minus, Lock, Sparkles, Check } from "lucide-react";
import { CartItem } from "../types";

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
}

export default function CartDrawer({
  isOpen,
  onClose,
  cart,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart
}: CartDrawerProps) {
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [checkoutComplete, setCheckoutComplete] = useState(false);

  if (!isOpen) return null;

  const subtotal = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const shipping = subtotal > 100 ? 0 : 9.99;
  const total = subtotal + shipping;

  const handleCheckout = () => {
    setIsCheckingOut(true);
    setTimeout(() => {
      setIsCheckingOut(false);
      setCheckoutComplete(true);
      setTimeout(() => {
        setCheckoutComplete(false);
        onClearCart();
        onClose();
      }, 2500);
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/75 backdrop-blur-sm">
      <div className="absolute inset-0" onClick={onClose} />

      {/* Drawer panel */}
      <div className="absolute inset-y-0 right-0 max-w-full pl-10 flex">
        <div className="w-screen max-w-md bg-brand-cream border-l border-brand-gold/15 shadow-2xl flex flex-col justify-between animate-slide-in h-full relative">
          
          {/* Header */}
          <div className="flex items-center justify-between border-b border-brand-gold/15 px-6 py-6 bg-brand-sand/35">
            <div className="flex flex-col">
              <span className="font-sans text-[10px] tracking-[0.2em] text-brand-pink font-bold uppercase">
                YOUR APOTHECARY APPOINTMENT
              </span>
              <h2 className="font-serif text-xl font-light text-brand-espresso mt-1">
                Selected Formulas
              </h2>
            </div>
            <button
              id="btn-close-cart-drawer"
              onClick={onClose}
              className="p-1 hover:bg-brand-stone rounded text-brand-espresso transition"
              disabled={isCheckingOut}
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Checkout Process Overlay */}
          {isCheckingOut && (
            <div className="absolute inset-0 bg-brand-cream/95 backdrop-blur-sm z-30 flex flex-col items-center justify-center p-6 text-center space-y-4">
              <div className="h-10 w-10 rounded-full border-4 border-brand-pink/20 border-t-brand-pink animate-spin" />
              <h3 className="font-serif text-lg font-light text-brand-espresso">Preparing Luxury Dispatch...</h3>
              <p className="font-sans text-xs text-brand-taupe">Securing courier details and checking botanical batch reserves</p>
            </div>
          )}

          {/* Checkout Complete Overlay */}
          {checkoutComplete && (
            <div className="absolute inset-0 bg-brand-cream/95 backdrop-blur-sm z-30 flex flex-col items-center justify-center p-6 text-center space-y-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-pink text-brand-espresso shadow-lg border border-brand-pink/25 animate-bounce">
                <Check className="h-6 w-6 stroke-[2.5]" />
              </div>
              <h3 className="font-serif text-2xl font-light text-brand-espresso">Order Dispatched</h3>
              <p className="font-sans text-xs text-brand-taupe leading-relaxed max-w-xs">
                A receipt has been forwarded to your email. Fresh botanical formulas are currently being curated for shipment in 24 hours. Enjoy your crown!
              </p>
            </div>
          )}

          {/* Body List of Items */}
          <div className="flex-grow p-6 overflow-y-auto space-y-6">
            {cart.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-center space-y-4 py-12">
                <div className="h-16 w-16 rounded-full bg-brand-stone flex items-center justify-center text-brand-pink border border-brand-pink/25">
                  <Trash2 className="h-6 w-6 stroke-[1.25]" />
                </div>
                <div className="space-y-1">
                  <h4 className="font-serif text-lg text-brand-espresso">Collection is Empty</h4>
                  <p className="font-sans text-xs text-brand-charcoal/60 font-light max-w-xs">
                    Select premium formulas from our storefront catalog to enrich your hair hydration routine.
                  </p>
                </div>
              </div>
            ) : (
              <div className="space-y-5">
                {cart.map((item) => (
                  <div
                    key={item.product.id}
                    className="flex items-center space-x-4 border-b border-brand-gold/10 pb-4 last:border-0 last:pb-0"
                  >
                    {/* Image */}
                    <div className="h-20 w-20 bg-brand-stone rounded overflow-hidden flex-shrink-0 border border-brand-gold/10">
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="h-full w-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>

                    {/* Content */}
                    <div className="flex-grow flex flex-col justify-between h-20">
                      <div className="flex items-start justify-between">
                        <div>
                          <h4 className="font-serif text-base font-light text-brand-espresso leading-tight line-clamp-1">
                            {item.product.name}
                          </h4>
                          <p className="font-sans text-[10px] text-brand-gold uppercase tracking-wider font-semibold mt-0.5">
                            {item.product.volume}
                          </p>
                        </div>
                        <span className="font-serif text-sm font-semibold text-brand-espresso">
                          ${item.product.price * item.quantity}
                        </span>
                      </div>

                      {/* Quantity Action Bar */}
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2 border border-brand-gold/25 rounded bg-brand-cream/50 px-2 py-0.5 scale-95 origin-left">
                          <button
                            id={`btn-qty-minus-${item.product.id}`}
                            onClick={() => onUpdateQuantity(item.product.id, item.quantity - 1)}
                            className="p-1 hover:text-brand-pink text-brand-espresso/60 transition cursor-pointer"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="font-mono text-xs font-semibold text-brand-espresso px-1.5">
                            {item.quantity}
                          </span>
                          <button
                            id={`btn-qty-plus-${item.product.id}`}
                            onClick={() => onUpdateQuantity(item.product.id, item.quantity + 1)}
                            className="p-1 hover:text-brand-pink text-brand-espresso/60 transition cursor-pointer"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>

                        <button
                          id={`btn-remove-${item.product.id}`}
                          onClick={() => onRemoveItem(item.product.id)}
                          className="text-brand-taupe/60 hover:text-rose-500 transition p-1"
                        >
                          <Trash2 className="h-4 w-4 stroke-[1.5]" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Footer Billing Details & Checkout Button */}
          {cart.length > 0 && (
            <div className="border-t border-brand-gold/15 p-6 bg-brand-sand/20 space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between text-xs text-brand-charcoal/80">
                  <span>Botanical Subtotal</span>
                  <span className="font-mono font-medium">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-xs text-brand-charcoal/80">
                  <span>Carbon-Neutral Dispatch</span>
                  <span className="font-mono font-medium">
                    {shipping === 0 ? "Complimentary" : `$${shipping.toFixed(2)}`}
                  </span>
                </div>
                {shipping > 0 && (
                  <p className="font-sans text-[9px] text-brand-pink uppercase tracking-wider text-right italic">
                    Add ${(100 - subtotal).toFixed(2)} more for free shipping
                  </p>
                )}
                <div className="flex justify-between text-sm font-semibold text-brand-espresso border-t border-brand-gold/10 pt-2 mt-1">
                  <span>Estimated Total</span>
                  <span className="font-serif text-lg font-bold text-brand-gold">${total.toFixed(2)}</span>
                </div>
              </div>

              <div className="space-y-2 pt-2">
                <button
                  id="btn-cart-checkout"
                  onClick={handleCheckout}
                  className="w-full flex items-center justify-center space-x-2 py-4 rounded bg-brand-pink text-brand-espresso border border-brand-pink hover:bg-brand-pink-dark hover:border-brand-pink-dark transition duration-300 font-sans text-xs uppercase tracking-widest font-semibold shadow-lg shadow-brand-pink/10 cursor-pointer"
                >
                  <Lock className="h-3.5 w-3.5 text-brand-espresso" />
                  <span>Dispatch Order with Escrow</span>
                </button>
                <div className="flex items-center justify-center space-x-1 text-[9px] text-brand-taupe">
                  <Sparkles className="h-3 w-3 text-brand-pink animate-pulse" />
                  <span>Includes Lady Ayri pristine courier packaging.</span>
                </div>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
