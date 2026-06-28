/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Sparkles, Leaf, HeartHandshake } from "lucide-react";

export default function AboutPhilosophy() {
  return (
    <section id="about" className="relative overflow-hidden bg-brand-sand/50 py-16 md:py-24 border-b border-brand-gold/10">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        
        {/* Subtle decorative quote / introductory statement */}
        <div className="max-w-3xl mx-auto text-center space-y-6">
          <span className="font-sans text-[10px] uppercase tracking-[0.3em] text-brand-pink font-bold">
            The Philosophy of Lady Ayri
          </span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-light text-brand-espresso leading-snug">
            “Your hair is not just texture. It is your <span className="italic text-brand-pink">heritage</span>, your crown, and your highest form of self-expression.”
          </h2>
          <div className="h-px w-20 bg-brand-gold/30 mx-auto" />
        </div>

        {/* 3-Column Luxury Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mt-16 text-center md:text-left">
          
          <div className="space-y-4 p-4 hover:bg-brand-stone rounded-lg transition duration-300">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-brand-stone text-brand-pink border border-brand-pink/25 mb-2">
              <Leaf className="h-5 w-5 stroke-[1.25]" />
            </div>
            <h3 className="font-serif text-xl font-light text-brand-espresso">
              Botanical Precision
            </h3>
            <p className="font-sans text-xs sm:text-sm text-brand-charcoal leading-relaxed font-light">
              We extract lipids from rare, organic Mongongo nuts, Manuka honey, and Aloe species to formulate moisturizing matrices that precisely fit the unique capillary coils of African American hair.
            </p>
          </div>

          <div className="space-y-4 p-4 hover:bg-brand-stone rounded-lg transition duration-300">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-brand-stone text-brand-gold border border-brand-gold/25 mb-2">
              <Sparkles className="h-5 w-5 stroke-[1.25]" />
            </div>
            <h3 className="font-serif text-xl font-light text-brand-espresso">
              Thermal Integrity
            </h3>
            <p className="font-sans text-xs sm:text-sm text-brand-charcoal leading-relaxed font-light">
              No chemical relaxers, no dry heat fatigue. Every blowout and press uses protective silkening agents combined with therapeutic clinical micro-mist steam to guarantee complete heat reversibility.
            </p>
          </div>

          <div className="space-y-4 p-4 hover:bg-brand-stone rounded-lg transition duration-300">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-brand-stone text-brand-pink border border-brand-pink/25 mb-2">
              <HeartHandshake className="h-5 w-5 stroke-[1.25]" />
            </div>
            <h3 className="font-serif text-xl font-light text-brand-espresso">
              Luxury Sanctuary
            </h3>
            <p className="font-sans text-xs sm:text-sm text-brand-charcoal leading-relaxed font-light">
              Our salons are not transactional. They are private wellness sanctuaries providing personalized scalp therapies, tranquil acoustics, and custom gourmet organic tea service during your session.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
