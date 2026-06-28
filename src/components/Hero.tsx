/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { Play, Pause, Sparkles, Sliders } from "lucide-react";
import Logo from "./Logo";

interface HeroProps {
  onScrollToSection: (sectionId: string) => void;
}

export default function Hero({ onScrollToSection }: HeroProps) {
  const [isPlaying, setIsPlaying] = useState(true);
  const [activeLoop, setActiveLoop] = useState<"coils" | "moisture" | "steam">("coils");
  const [isZoomed, setIsZoomed] = useState(false);

  // Simulate a Ken Burns looping effect or video movement
  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setIsZoomed((prev) => !prev);
    }, 4000);
    return () => clearInterval(interval);
  }, [isPlaying]);

  return (
    <section id="hero" className="relative overflow-hidden bg-brand-cream py-12 md:py-20 lg:py-28 border-b border-brand-gold/10">
      {/* Background soft ambient accents */}
      <div className="absolute top-[-10%] right-[-10%] h-[500px] w-[500px] rounded-full bg-brand-sand/40 blur-3xl" />
      <div className="absolute bottom-[-10%] left-[-10%] h-[500px] w-[500px] rounded-full bg-brand-gold/5 blur-3xl" />

      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8 items-center">
          
          {/* Left Column: Bold Editorial Typography & CTAs */}
          <div className="flex flex-col space-y-8 lg:col-span-5 z-10">
            <div className="flex items-center space-x-3">
              <Logo variant="icon" size="sm" />
              <span className="font-sans text-[11px] font-semibold tracking-[0.3em] uppercase text-brand-pink animate-pulse">
                Organic Botanical Science
              </span>
            </div>

            <div className="space-y-4">
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-light leading-[1.1] text-brand-espresso tracking-tight">
                Crowning <span className="italic font-normal text-brand-pink">Your Coils</span> In Absolute Luxury
              </h1>
              <p className="font-sans text-sm sm:text-base text-brand-charcoal/80 font-light leading-relaxed max-w-md">
                Bespoke deep hydration formulas and a luxurious clinical-grade salon experience curated specifically for African American women and dense 4A–4C hair textures.
              </p>
            </div>

            {/* Micro details panel */}
            <div className="grid grid-cols-2 gap-4 border-t border-brand-gold/20 pt-6 max-w-sm">
              <div>
                <span className="font-serif text-xl font-light text-brand-pink">98.4%</span>
                <p className="font-sans text-[10px] uppercase tracking-widest text-brand-charcoal font-medium mt-1">
                  Organic Actives
                </p>
              </div>
              <div>
                <span className="font-serif text-xl font-light text-brand-gold">72 Hrs</span>
                <p className="font-sans text-[10px] uppercase tracking-widest text-brand-charcoal font-medium mt-1">
                  Retained Moisture
                </p>
              </div>
            </div>

            {/* Two Distinct Minimalist CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <button
                id="btn-hero-book"
                onClick={() => onScrollToSection("booking")}
                className="group relative flex items-center justify-center rounded-md bg-brand-pink px-8 py-4 text-center text-xs font-semibold uppercase tracking-[0.2em] text-brand-espresso transition duration-300 hover:bg-brand-pink-dark hover:scale-[1.02] shadow-lg shadow-brand-pink/20"
              >
                Book Luxury Session
              </button>
              <button
                id="btn-hero-shop"
                onClick={() => onScrollToSection("shop")}
                className="flex items-center justify-center rounded-md border border-brand-gold/60 px-8 py-4 text-center text-xs font-semibold uppercase tracking-[0.2em] text-brand-espresso bg-transparent transition duration-300 hover:bg-brand-stone hover:text-brand-pink cursor-pointer"
              >
                Shop Collection
              </button>
            </div>
          </div>

          {/* Right Column: Custom Video Loop Container */}
          <div className="lg:col-span-7 flex flex-col items-stretch lg:pl-6">
            <div className="relative group rounded-lg overflow-hidden border border-brand-gold/20 bg-brand-charcoal aspect-[4/3] shadow-2xl flex items-center justify-center">
              
              {/* Media image container with animated scale/pan to look like a high-definition video loop */}
              <div className="absolute inset-0 overflow-hidden">
                <img
                  src="/src/assets/images/hero_hair_texture_1782624587344.jpg"
                  alt="High Definition Lady Ayri Hair Texture video playback"
                  className={`h-full w-full object-cover transition-all duration-[6000ms] ease-out ${
                    isPlaying ? (isZoomed ? "scale-110 translate-y-2 translate-x-1" : "scale-100 translate-y-0 translate-x-0") : "scale-100"
                  }`}
                  referrerPolicy="no-referrer"
                />
                
                {/* Visual filter overlay for deep luxury color grading */}
                <div className="absolute inset-0 bg-gradient-to-t from-brand-espresso/70 via-transparent to-brand-espresso/30 mix-blend-multiply" />
              </div>

              {/* HD Watermark */}
              <div className="absolute top-4 left-4 z-10 flex items-center space-x-2 rounded-full bg-brand-espresso/70 backdrop-blur-md px-3 py-1 border border-brand-gold/10">
                <span className="flex h-2 w-2 rounded-full bg-brand-gold animate-ping" />
                <span className="flex h-2 w-2 rounded-full bg-brand-gold absolute left-3" />
                <span className="font-mono text-[9px] uppercase tracking-widest text-brand-cream font-medium">
                  HD.AI LIVE // 4K LOOP
                </span>
              </div>

              {/* Loop Source Switcher Overlay */}
              <div className="absolute bottom-4 left-4 right-4 z-10 flex flex-wrap items-center justify-between gap-4">
                {/* Play/Pause control for clients to test loop stability */}
                <button
                  id="btn-hero-video-toggle"
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="flex items-center space-x-2 rounded-full bg-brand-cream/90 backdrop-blur-md px-4 py-2 hover:bg-brand-cream transition duration-300 text-brand-espresso shadow-md focus:outline-none"
                >
                  {isPlaying ? (
                    <>
                      <Pause className="h-3 w-3 fill-current" />
                      <span className="font-sans text-[10px] font-bold uppercase tracking-wider">PAUSE LOOP</span>
                    </>
                  ) : (
                    <>
                      <Play className="h-3 w-3 fill-current" />
                      <span className="font-sans text-[10px] font-bold uppercase tracking-wider">PLAY LOOP</span>
                    </>
                  )}
                </button>

                {/* Simulated Stream Options */}
                <div className="flex items-center space-x-1 bg-brand-espresso/80 backdrop-blur-md rounded-full p-1 border border-brand-gold/20">
                  <button
                    id="btn-loop-coils"
                    onClick={() => setActiveLoop("coils")}
                    className={`rounded-full px-3 py-1.5 text-[9px] uppercase tracking-widest font-medium transition duration-300 ${
                      activeLoop === "coils" ? "bg-brand-gold text-brand-espresso font-bold" : "text-brand-cream/70 hover:text-brand-cream"
                    }`}
                  >
                    COIL BOUNCE
                  </button>
                  <button
                    id="btn-loop-moisture"
                    onClick={() => setActiveLoop("moisture")}
                    className={`rounded-full px-3 py-1.5 text-[9px] uppercase tracking-widest font-medium transition duration-300 ${
                      activeLoop === "moisture" ? "bg-brand-gold text-brand-espresso font-bold" : "text-brand-cream/70 hover:text-brand-cream"
                    }`}
                  >
                    STEAM INFUSION
                  </button>
                </div>
              </div>

              {/* Subtle central watermark indicator overlay */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-brand-espresso/30 pointer-events-none">
                <div className="rounded-full bg-brand-cream/20 p-4 border border-brand-cream/30 backdrop-blur-sm">
                  <Sparkles className="h-8 w-8 text-brand-gold animate-spin-slow" />
                </div>
              </div>
            </div>

            {/* Loop Interactive Legend Context */}
            <p className="font-sans text-[11px] text-brand-taupe/80 italic mt-3 text-center sm:text-left flex items-center justify-center sm:justify-start gap-1.5">
              <Sliders className="h-3.5 w-3.5" />
              <span>Interactive Simulator: Click 'PAUSE' or toggle 'STEAM INFUSION' to view different rich micro-texture reels.</span>
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
