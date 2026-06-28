/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { ShoppingBag, Eye, Check, X, Shield, RefreshCw } from "lucide-react";
import { Product } from "../types";
import { PRODUCTS } from "../data";

interface StorefrontProps {
  onAddToCart: (product: Product) => void;
}

type TabType = "all" | "creams" | "oils-washes";

export default function Storefront({ onAddToCart }: StorefrontProps) {
  const [activeTab, setActiveTab] = useState<TabType>("all");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [addingProductId, setAddingProductId] = useState<string | null>(null);

  // Filters products based on category / keywords
  const filteredProducts = PRODUCTS.filter((product) => {
    if (activeTab === "all") return true;
    if (activeTab === "creams") {
      return product.name.toLowerCase().includes("cream") || product.name.toLowerCase().includes("soufflé") || product.name.toLowerCase().includes("milk");
    }
    if (activeTab === "oils-washes") {
      return product.name.toLowerCase().includes("oil") || product.name.toLowerCase().includes("wash") || product.name.toLowerCase().includes("shampoo") || product.name.toLowerCase().includes("elixir");
    }
    return true;
  });

  const handleAddToCartClick = (e: React.MouseEvent, product: Product) => {
    e.stopPropagation(); // Avoid triggering Quick View
    setAddingProductId(product.id);
    
    // Trigger addition
    onAddToCart(product);

    // Mock feedback timer
    setTimeout(() => {
      setAddingProductId(null);
    }, 1200);
  };

  return (
    <section id="shop" className="relative bg-brand-cream py-20 lg:py-28 border-b border-brand-gold/10">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center space-y-4 mb-16">
          <span className="font-sans text-[10px] uppercase tracking-[0.3em] text-brand-pink font-bold">
            The Apothecary Line
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-brand-espresso">
            Bespoke <span className="italic text-brand-pink">Organic Formulas</span>
          </h2>
          <p className="font-sans text-xs sm:text-sm text-brand-charcoal font-light max-w-lg leading-relaxed">
            Every bottle is hand-poured in micro-batches using pure organic botanicals. Scented naturally with sandalwood, sweet jasmine, and clinical white tea extract.
          </p>

          {/* Interactive Storefront Tabs */}
          <div className="flex space-x-1 border-b border-brand-pink/20 pb-1 mt-8 w-full max-w-md justify-center">
            <button
              id="tab-all-formulas"
              onClick={() => setActiveTab("all")}
              className={`font-sans text-xs tracking-[0.15em] uppercase px-4 py-2 transition-all duration-300 relative cursor-pointer ${
                activeTab === "all" ? "text-brand-espresso font-semibold" : "text-brand-espresso/55 hover:text-brand-pink"
              }`}
            >
              All Formulas
              {activeTab === "all" && (
                <span className="absolute bottom-[-1px] left-0 right-0 h-0.5 bg-brand-pink" />
              )}
            </button>
            <button
              id="tab-creams"
              onClick={() => setActiveTab("creams")}
              className={`font-sans text-xs tracking-[0.15em] uppercase px-4 py-2 transition-all duration-300 relative cursor-pointer ${
                activeTab === "creams" ? "text-brand-espresso font-semibold" : "text-brand-espresso/55 hover:text-brand-pink"
              }`}
            >
              Styling Creams
              {activeTab === "creams" && (
                <span className="absolute bottom-[-1px] left-0 right-0 h-0.5 bg-brand-pink" />
              )}
            </button>
            <button
              id="tab-oils-washes"
              onClick={() => setActiveTab("oils-washes")}
              className={`font-sans text-xs tracking-[0.15em] uppercase px-4 py-2 transition-all duration-300 relative cursor-pointer ${
                activeTab === "oils-washes" ? "text-brand-espresso font-semibold" : "text-brand-espresso/55 hover:text-brand-pink"
              }`}
            >
              Scalp Oils & Washes
              {activeTab === "oils-washes" && (
                <span className="absolute bottom-[-1px] left-0 right-0 h-0.5 bg-brand-pink" />
              )}
            </button>
          </div>
        </div>

        {/* 2-Column Responsive E-commerce Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-16 lg:px-6">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="group flex flex-col sm:flex-row gap-6 p-4 sm:p-6 rounded-lg border border-brand-gold/5 bg-brand-sand/20 hover:bg-brand-sand/40 hover:border-brand-gold/25 transition-all duration-500 hover:shadow-xl cursor-pointer"
              onClick={() => setSelectedProduct(product)}
            >
              {/* Product Image Container */}
              <div className="relative w-full sm:w-48 aspect-square bg-brand-stone rounded-md overflow-hidden flex-shrink-0 flex items-center justify-center border border-brand-gold/10">
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                {/* Gold accent tag for Volume */}
                <div className="absolute top-3 left-3 bg-brand-espresso/80 backdrop-blur-sm rounded-full px-3 py-1 border border-brand-gold/15">
                  <span className="font-sans text-[9px] uppercase tracking-widest text-brand-gold font-medium">
                    {product.volume}
                  </span>
                </div>

                {/* Quick View Hover Button Overlay */}
                <div className="absolute inset-0 bg-brand-espresso/30 opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center">
                  <span className="flex items-center space-x-2 bg-brand-cream text-brand-espresso text-[11px] font-semibold tracking-wider uppercase px-4 py-2.5 rounded shadow-lg transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                    <Eye className="h-3.5 w-3.5 text-brand-gold" />
                    <span>Quick View</span>
                  </span>
                </div>
              </div>

              {/* Product Content Container */}
              <div className="flex flex-col justify-between flex-grow">
                <div className="space-y-2.5">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-serif text-2xl font-light text-brand-espresso tracking-tight group-hover:text-brand-taupe transition duration-300">
                        {product.name}
                      </h3>
                      <p className="font-sans text-[11px] text-brand-gold tracking-wider uppercase font-medium mt-0.5">
                        {product.subtitle}
                      </p>
                    </div>
                    <span className="font-serif text-2xl font-medium text-brand-espresso pl-4">
                      ${product.price}
                    </span>
                  </div>

                  <p className="font-sans text-xs text-brand-charcoal/80 font-light leading-relaxed line-clamp-3">
                    {product.description}
                  </p>

                  {/* Highlights */}
                  <div className="flex flex-wrap gap-1.5 pt-1.5">
                    {product.benefits.slice(0, 2).map((b, idx) => (
                      <span key={idx} className="font-sans text-[9px] bg-brand-cream/90 text-brand-taupe px-2.5 py-1 rounded-full border border-brand-gold/10 uppercase tracking-widest font-medium">
                        {b.split(" ")[0]} {b.split(" ")[1] || ""}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Add to Cart CTA */}
                <div className="pt-6">
                  <button
                    id={`btn-add-to-cart-${product.id}`}
                    onClick={(e) => handleAddToCartClick(e, product)}
                    className={`w-full flex items-center justify-center space-x-2.5 py-3 rounded-md transition-all duration-300 border font-sans text-xs uppercase tracking-[0.25em] font-medium ${
                      addingProductId === product.id
                        ? "bg-brand-gold text-brand-cream border-brand-gold"
                        : "bg-brand-pink text-brand-espresso border-brand-pink hover:bg-brand-pink-dark hover:border-brand-pink-dark shadow-md"
                    }`}
                  >
                    {addingProductId === product.id ? (
                      <>
                        <Check className="h-4 w-4 stroke-[2]" />
                        <span>Formula Added</span>
                      </>
                    ) : (
                      <>
                        <ShoppingBag className="h-4 w-4" />
                        <span>Add To Collection</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Clinical batch notice */}
        <div className="mt-16 flex flex-col sm:flex-row items-center justify-center gap-6 p-6 rounded-lg bg-brand-sand/30 border border-brand-gold/10 max-w-4xl mx-auto">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-cream text-brand-gold border border-brand-gold/15">
            <Shield className="h-5 w-5" />
          </div>
          <div className="text-center sm:text-left">
            <h4 className="font-serif text-lg font-light text-brand-espresso">The Fresh Batch Guarantee</h4>
            <p className="font-sans text-xs text-brand-charcoal/70 font-light mt-0.5">
              Due to our commitment to active organic enzymes and cold-pressed lipids with zero parabens, we bottle in quantities of 500 units per formulation. Next batch release in <strong>4 days</strong>.
            </p>
          </div>
        </div>

      </div>

      {/* QUICK VIEW MINIMALIST POPUP DRAWER / MODAL */}
      {selectedProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4 sm:p-6 md:p-10">
          <div
            id="product-quickview-container"
            className="relative bg-brand-cream border border-brand-gold/25 w-full max-w-3xl rounded-lg shadow-2xl overflow-hidden animate-fade-in flex flex-col md:flex-row max-h-[90vh] md:max-h-[80vh]"
          >
            {/* Close button */}
            <button
              id="btn-close-quickview"
              onClick={() => setSelectedProduct(null)}
              className="absolute top-4 right-4 z-10 p-2 rounded-full bg-brand-cream/80 backdrop-blur-md text-brand-espresso hover:text-brand-pink transition duration-300"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Left Image Section */}
            <div className="w-full md:w-1/2 bg-brand-stone relative">
              <img
                src={selectedProduct.image}
                alt={selectedProduct.name}
                className="h-full w-full object-cover aspect-square md:aspect-auto md:h-full"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-4 left-4 bg-brand-espresso/80 backdrop-blur-sm rounded px-3 py-1 border border-brand-gold/15">
                <span className="font-sans text-[10px] uppercase tracking-widest text-brand-gold font-medium">
                  {selectedProduct.volume}
                </span>
              </div>
            </div>

            {/* Right Product Specifications Details */}
            <div className="w-full md:w-1/2 p-6 sm:p-8 flex flex-col justify-between overflow-y-auto bg-brand-cream">
              <div className="space-y-6">
                <div>
                  <span className="font-sans text-[9px] bg-brand-sand text-brand-pink px-2.5 py-1 rounded uppercase tracking-widest font-semibold border border-brand-pink/25">
                    Micro-Batch Formula
                  </span>
                  <h3 className="font-serif text-3xl font-light text-brand-espresso tracking-tight mt-3">
                    {selectedProduct.name}
                  </h3>
                  <p className="font-sans text-xs text-brand-gold uppercase tracking-wider font-semibold mt-1">
                    {selectedProduct.subtitle}
                  </p>
                  <p className="font-serif text-2xl font-semibold text-brand-espresso mt-2">
                    ${selectedProduct.price}
                  </p>
                </div>

                <div className="space-y-1">
                  <h4 className="font-serif text-sm font-medium uppercase tracking-wider text-brand-espresso border-b border-brand-gold/10 pb-1">
                    Description
                  </h4>
                  <p className="font-sans text-xs text-brand-charcoal font-light leading-relaxed pt-1">
                    {selectedProduct.description}
                  </p>
                </div>

                {/* Key Benefits */}
                <div className="space-y-2">
                  <h4 className="font-serif text-sm font-medium uppercase tracking-wider text-brand-espresso border-b border-brand-gold/10 pb-1">
                    Signature Benefits
                  </h4>
                  <ul className="space-y-1.5 pt-1">
                    {selectedProduct.benefits.map((benefit, idx) => (
                      <li key={idx} className="flex items-start space-x-2 text-xs text-brand-charcoal font-light">
                        <Check className="h-3.5 w-3.5 text-brand-pink shrink-0 mt-0.5" />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Active Ingredients */}
                <div className="space-y-2">
                  <h4 className="font-serif text-sm font-medium uppercase tracking-wider text-brand-espresso border-b border-brand-gold/10 pb-1">
                    Active Clean Ingredients
                  </h4>
                  <p className="font-sans text-[11px] text-brand-taupe font-light leading-relaxed pt-1">
                    {selectedProduct.ingredients.join(", ")}
                  </p>
                </div>
              </div>

              {/* Purchase action inside Quick View */}
              <div className="pt-8 border-t border-brand-gold/10 mt-6 flex items-center space-x-3">
                <button
                  id={`quickview-add-to-cart-${selectedProduct.id}`}
                  onClick={(e) => {
                    handleAddToCartClick(e, selectedProduct);
                    setSelectedProduct(null);
                  }}
                  className="flex-grow flex items-center justify-center space-x-2 py-4 rounded bg-brand-pink text-brand-espresso border border-brand-pink hover:bg-brand-pink-dark hover:border-brand-pink-dark transition duration-300 font-sans text-xs uppercase tracking-widest font-semibold cursor-pointer"
                >
                  <ShoppingBag className="h-4 w-4" />
                  <span>Add to Collection</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
