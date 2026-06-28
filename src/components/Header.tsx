/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { ShoppingBag, Calendar, BookOpen, Menu, X } from "lucide-react";
import { CartItem } from "../types";
import Logo from "./Logo";

interface HeaderProps {
  cart: CartItem[];
  onOpenCart: () => void;
  onScrollToSection: (sectionId: string) => void;
}

export default function Header({ cart, onOpenCart, onScrollToSection }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);

  const handleNavClick = (sectionId: string) => {
    onScrollToSection(sectionId);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-brand-gold/10 bg-brand-cream/80 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 sm:px-8 lg:px-12">
        
        {/* Left: Branding */}
        <button
          id="btn-brand-home"
          onClick={() => handleNavClick("hero")}
          className="group focus:outline-none hover:opacity-90 transition duration-300"
        >
          <Logo variant="horizontal" size="sm" />
        </button>

        {/* Center: Elegant Navigation Links (Desktop) */}
        <nav className="hidden md:flex items-center space-x-12">
          <button
            id="nav-link-about"
            onClick={() => handleNavClick("about")}
            className="font-sans text-xs tracking-[0.2em] uppercase text-brand-espresso/70 hover:text-brand-gold transition duration-300 cursor-pointer"
          >
            The Philosophy
          </button>
          <button
            id="nav-link-shop"
            onClick={() => handleNavClick("shop")}
            className="font-sans text-xs tracking-[0.2em] uppercase text-brand-espresso/70 hover:text-brand-gold transition duration-300 cursor-pointer"
          >
            Shop Formulas
          </button>
          <button
            id="nav-link-ugc"
            onClick={() => handleNavClick("gallery")}
            className="font-sans text-xs tracking-[0.2em] uppercase text-brand-espresso/70 hover:text-brand-gold transition duration-300 cursor-pointer"
          >
            UGC Curls
          </button>
          <button
            id="nav-link-book"
            onClick={() => handleNavClick("booking")}
            className="font-sans text-xs tracking-[0.2em] uppercase text-brand-espresso/70 hover:text-brand-gold transition duration-300 cursor-pointer"
          >
            Book Session
          </button>
        </nav>

        {/* Right: Actions */}
        <div className="flex items-center space-x-6">
          {/* Quick Book Icon Shortcut */}
          <button
            id="btn-quick-book"
            onClick={() => handleNavClick("booking")}
            className="hidden sm:flex items-center space-x-2 rounded-full border border-brand-gold/30 px-4 py-2 text-xs uppercase tracking-wider text-brand-taupe bg-transparent hover:bg-brand-sand hover:border-brand-gold transition duration-300"
          >
            <Calendar className="h-3.5 w-3.5 text-brand-gold" />
            <span className="font-sans text-[10px] font-medium">Reserve</span>
          </button>

          {/* Shopping Bag Button */}
          <button
            id="btn-cart-toggle"
            onClick={onOpenCart}
            className="relative flex items-center justify-center p-2 text-brand-espresso hover:text-brand-gold transition duration-300 focus:outline-none cursor-pointer"
            aria-label="Shopping Cart"
          >
            <ShoppingBag className="h-5 w-5 stroke-[1.5]" />
            {totalItems > 0 && (
              <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-brand-gold text-[10px] font-bold text-white shadow-md animate-pulse">
                {totalItems}
              </span>
            )}
          </button>

          {/* Mobile Menu Icon */}
          <button
            id="btn-mobile-menu-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-brand-espresso md:hidden focus:outline-none"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? (
              <X className="h-6 w-6 stroke-[1.5]" />
            ) : (
              <Menu className="h-6 w-6 stroke-[1.5]" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="absolute top-20 left-0 w-full bg-brand-cream border-b border-brand-gold/10 px-6 py-8 md:hidden shadow-xl transition-all duration-300">
          <div className="flex flex-col space-y-6">
            <button
              id="mobile-nav-about"
              onClick={() => handleNavClick("about")}
              className="text-left font-serif text-lg tracking-wide text-brand-espresso border-b border-brand-gold/5 pb-2 hover:text-brand-gold transition"
            >
              The Philosophy
            </button>
            <button
              id="mobile-nav-shop"
              onClick={() => handleNavClick("shop")}
              className="text-left font-serif text-lg tracking-wide text-brand-espresso border-b border-brand-gold/5 pb-2 hover:text-brand-gold transition"
            >
              Shop Formulas
            </button>
            <button
              id="mobile-nav-ugc"
              onClick={() => handleNavClick("gallery")}
              className="text-left font-serif text-lg tracking-wide text-brand-espresso border-b border-brand-gold/5 pb-2 hover:text-brand-gold transition"
            >
              UGC Curls
            </button>
            <button
              id="mobile-nav-book"
              onClick={() => handleNavClick("booking")}
              className="text-left font-serif text-lg tracking-wide text-brand-espresso border-b border-brand-gold/5 pb-2 hover:text-brand-gold transition"
            >
              Book Session
            </button>

            <button
              id="mobile-nav-book-btn"
              onClick={() => handleNavClick("booking")}
              className="flex w-full items-center justify-center space-x-2 rounded-md bg-brand-espresso py-3.5 text-center text-xs uppercase tracking-widest text-brand-cream hover:bg-brand-taupe transition duration-300"
            >
              <Calendar className="h-4 w-4 text-brand-gold" />
              <span>Book Luxury Session</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
