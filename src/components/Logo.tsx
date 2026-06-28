/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";

interface LogoProps {
  variant?: "horizontal" | "vertical" | "icon";
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
}

export default function Logo({ variant = "horizontal", size = "md", className = "" }: LogoProps) {
  // size mapping
  const sizeClasses = {
    sm: { icon: "h-8 w-8", text: "text-sm" },
    md: { icon: "h-11 w-11", text: "text-base" },
    lg: { icon: "h-16 w-16", text: "text-2xl" },
    xl: { icon: "h-24 w-24", text: "text-4xl" },
  };

  const selectedSize = sizeClasses[size] || sizeClasses.md;

  // Interlocking monogram SVG path mimicking the uploaded logo
  const MonogramSVG = () => (
    <svg
      viewBox="0 0 100 100"
      className={`${selectedSize.icon} select-none overflow-visible`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Outer gold sweep */}
      <path
        d="M22 75 C8 73, 5 50, 24 45 C42 41, 56 52, 70 38"
        stroke="url(#logoGoldGrad)"
        strokeWidth="3.5"
        strokeLinecap="round"
        fill="none"
      />
      
      {/* Pink script L loop */}
      <path
        d="M50 18 C40 8, 58 3, 76 10 C92 16, 92 30, 72 32 C50 34, 38 48, 26 66 C10 82, 22 90, 40 84 C56 78, 64 64, 82 56"
        stroke="url(#logoPinkGrad)"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />

      {/* Gold Serif A main stem */}
      <path
        d="M34 78 C42 72, 54 48, 68 34 C74 46, 62 68, 58 82 C56 86, 62 90, 72 84"
        stroke="url(#logoGoldGrad)"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />

      {/* Crossbar of A */}
      <path
        d="M38 56 C52 56, 68 62, 80 50"
        stroke="url(#logoPinkGrad)"
        strokeWidth="3.5"
        strokeLinecap="round"
        fill="none"
      />

      {/* Definitions for gradients matching the exact colors of the brand */}
      <defs>
        <linearGradient id="logoPinkGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FF1E7E" />
          <stop offset="50%" stopColor="#DE1D63" />
          <stop offset="100%" stopColor="#C0004A" />
        </linearGradient>
        <linearGradient id="logoGoldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FCEAA6" />
          <stop offset="50%" stopColor="#D4AF37" />
          <stop offset="100%" stopColor="#967205" />
        </linearGradient>
      </defs>
    </svg>
  );

  if (variant === "icon") {
    return (
      <div className={`inline-flex items-center justify-center ${className}`}>
        <MonogramSVG />
      </div>
    );
  }

  if (variant === "vertical") {
    return (
      <div className={`flex flex-col items-center text-center ${className}`}>
        <MonogramSVG />
        <div className="mt-4 flex flex-col items-center">
          <div className="flex items-baseline tracking-[0.22em] font-sans font-bold">
            <span className="text-brand-pink" style={{ fontSize: size === "xl" ? "2.25rem" : size === "lg" ? "1.75rem" : "1.25rem" }}>LADY</span>
            <span className="ml-2 font-serif text-brand-gold bg-gradient-to-r from-[#FCEAA6] via-[#D4AF37] to-[#967205] bg-clip-text text-transparent" style={{ fontSize: size === "xl" ? "2.25rem" : size === "lg" ? "1.75rem" : "1.25rem" }}>AYRI</span>
          </div>
          <span className="text-[10px] tracking-[0.35em] uppercase text-brand-charcoal mt-1.5 font-light">
            Natural Hair Care
          </span>
        </div>
      </div>
    );
  }

  // Horizontal variant (Ideal for header)
  return (
    <div className={`flex items-center space-x-3.5 text-left ${className}`}>
      <MonogramSVG />
      <div className="flex flex-col">
        <div className="flex items-baseline font-sans font-extrabold tracking-[0.16em]">
          <span className="text-brand-pink text-base sm:text-lg">LADY</span>
          <span className="ml-1.5 font-serif text-brand-gold text-base sm:text-lg bg-gradient-to-r from-[#FCEAA6] via-[#D4AF37] to-[#967205] bg-clip-text text-transparent">AYRI</span>
        </div>
        <span className="text-[8px] sm:text-[9px] tracking-[0.28em] uppercase text-brand-charcoal font-semibold mt-0.5">
          NATURAL HAIR CARE
        </span>
      </div>
    </div>
  );
}
