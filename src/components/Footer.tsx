/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Mail, Check, Sparkles, ChevronRight, Instagram, Facebook } from "lucide-react";
import Logo from "./Logo";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setTimeout(() => {
      setEmail("");
    }, 2000);
  };

  return (
    <footer className="bg-brand-sand text-brand-espresso border-t border-brand-gold/15 py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 border-b border-brand-gold/10 pb-16">
          
          {/* Brand Col */}
          <div className="lg:col-span-4 space-y-6">
            <Logo variant="horizontal" size="md" />
            <p className="font-sans text-xs text-brand-charcoal font-light leading-relaxed max-w-sm mt-4">
              We engineer botanical treatments and curate elite wellness salons exclusively for black women's natural hair. Celebrating curls, coils, and moisture integrity.
            </p>
            {/* Social Icons */}
            <div className="flex space-x-4 pt-2">
              <a href="#instagram" className="h-8 w-8 rounded-full border border-brand-gold/20 flex items-center justify-center hover:bg-brand-gold hover:text-brand-espresso transition-all duration-300">
                <Instagram className="h-4 w-4" />
              </a>
              <a href="#facebook" className="h-8 w-8 rounded-full border border-brand-gold/20 flex items-center justify-center hover:bg-brand-gold hover:text-brand-espresso transition-all duration-300">
                <Facebook className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Locations Col */}
          <div className="lg:col-span-4 space-y-6">
            <h4 className="font-serif text-lg font-light tracking-wide text-brand-gold border-b border-brand-gold/15 pb-2">
              Atelier Sanctuaries
            </h4>
            <div className="space-y-4">
              <div>
                <h5 className="font-serif text-sm font-semibold text-brand-espresso uppercase tracking-wider">SoHo Salon & Laboratory</h5>
                <p className="font-sans text-xs text-brand-charcoal font-light mt-1">
                  142 Mercer Street, New York, NY 10012 <br />
                  <span className="text-brand-gold">soho@ladyayri.com</span> • (212) 555-0142
                </p>
              </div>
              <div>
                <h5 className="font-serif text-sm font-semibold text-brand-espresso uppercase tracking-wider">The West End Penthouse</h5>
                <p className="font-sans text-xs text-brand-charcoal font-light mt-1">
                  1250 24th St NW, Washington, D.C. 20037 <br />
                  <span className="text-brand-gold">dc@ladyayri.com</span> • (202) 555-0199
                </p>
              </div>
            </div>
          </div>

          {/* Interactive Newsletter Col */}
          <div className="lg:col-span-4 space-y-6">
            <h4 className="font-serif text-lg font-light tracking-wide text-brand-gold border-b border-brand-gold/15 pb-2">
              Join the Halo
            </h4>
            <p className="font-sans text-xs text-brand-charcoal font-light leading-relaxed">
              Subscribe to access clinical trial invites, early-release batch drop notifications, and private booking waitlist allocations.
            </p>

            {subscribed ? (
              <div className="rounded border border-emerald-500/30 bg-emerald-950/20 p-4 flex items-center space-x-2 text-emerald-300 animate-fade-in">
                <Check className="h-4 w-4 shrink-0" />
                <span className="font-sans text-xs">Welcome to the Halo. Check your inbox soon.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row items-stretch gap-2">
                <input
                  type="email"
                  required
                  placeholder="Your private email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-brand-stone border border-brand-gold/25 rounded px-4 py-3 text-xs focus:outline-none focus:ring-1 focus:ring-brand-gold flex-grow text-brand-espresso font-light"
                />
                <button
                  type="submit"
                  id="btn-subscribe"
                  className="bg-brand-pink text-brand-espresso font-semibold uppercase tracking-widest text-[10px] px-5 py-3 rounded hover:bg-brand-pink-dark hover:text-brand-espresso transition duration-300 flex items-center justify-center space-x-1 shrink-0"
                >
                  <span>Subscribe</span>
                  <ChevronRight className="h-3 w-3" />
                </button>
              </form>
            )}

            <div className="flex items-center space-x-1.5 text-[9px] text-brand-charcoal/60">
              <Sparkles className="h-3 w-3 text-brand-pink animate-pulse" />
              <span>No spam, strictly private Lady Ayri announcements.</span>
            </div>
          </div>

        </div>

        {/* Outer footer block */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between text-[10px] text-brand-charcoal/50 space-y-4 md:space-y-0">
          <p>© 2026 Lady Ayri Inc. Crafted with care under HD.AI guidelines.</p>
          <div className="flex space-x-6">
            <a href="#privacy" className="hover:text-brand-gold transition">Privacy Charter</a>
            <a href="#terms" className="hover:text-brand-gold transition">Escrow Booking Terms</a>
            <a href="#sustainability" className="hover:text-brand-gold transition">Sourcing Transparency</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
