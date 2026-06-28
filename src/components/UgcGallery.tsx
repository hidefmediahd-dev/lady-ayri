/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Heart, Instagram, Sparkles, MessageCircle } from "lucide-react";
import { UGC_POSTS } from "../data";

export default function UgcGallery() {
  const [likes, setLikes] = useState<{ [key: string]: number }>(
    UGC_POSTS.reduce((acc, post) => {
      acc[post.id] = post.likes;
      return acc;
    }, {} as { [key: string]: number })
  );

  const [hasLiked, setHasLiked] = useState<{ [key: string]: boolean }>({});

  const toggleLike = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    const isAlreadyLiked = hasLiked[id];
    setLikes((prev) => ({
      ...prev,
      [id]: isAlreadyLiked ? prev[id] - 1 : prev[id] + 1,
    }));
    setHasLiked((prev) => ({
      ...prev,
      [id]: !isAlreadyLiked,
    }));
  };

  return (
    <section id="gallery" className="relative bg-brand-sand/30 py-20 lg:py-28 border-b border-brand-gold/10">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        
        {/* Gallery Header */}
        <div className="flex flex-col items-center text-center space-y-4 mb-16">
          <span className="font-sans text-[10px] uppercase tracking-[0.3em] text-brand-pink font-bold">
            The Community Halo
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-brand-espresso">
            Healthy Curls <span className="italic text-brand-pink">In Real Life</span>
          </h2>
          <p className="font-sans text-xs sm:text-sm text-brand-charcoal font-light max-w-lg leading-relaxed">
            Real, unedited stories from our dynamic community. Highlighting hydrated curls, authentic coils, and protective silk presses.
          </p>
        </div>

        {/* Masonry Column Grid */}
        <div className="columns-1 sm:columns-2 lg:columns-4 gap-6 space-y-6 [column-fill:_balance] mx-auto max-w-6xl">
          {UGC_POSTS.map((post) => (
            <div
              key={post.id}
              className="break-inside-avoid relative rounded-lg overflow-hidden border border-brand-gold/10 bg-brand-cream shadow-md hover:shadow-xl transition-all duration-300 group flex flex-col"
            >
              {/* Photo Area */}
              <div className="relative overflow-hidden aspect-square">
                <img
                  src={post.image}
                  alt={`Natural hair showcase by ${post.username}`}
                  className="h-full w-full object-cover transition-transform duration-[4000ms] ease-out group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                
                {/* Visual dark gradient shade for high contrast readability of overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-brand-espresso/80 via-brand-espresso/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                {/* Hover Quick Social Stats */}
                <div className="absolute inset-0 flex flex-col justify-end p-5 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-3 group-hover:translate-y-0">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-sans text-[10px] uppercase tracking-widest text-brand-gold font-bold">
                      {post.hairType}
                    </span>
                    <Instagram className="h-4 w-4 text-brand-gold" />
                  </div>
                  <p className="font-sans text-[11px] text-brand-cream/90 leading-relaxed font-light line-clamp-3">
                    {post.caption}
                  </p>
                </div>

                {/* Floating Hair Type Badge (When not hovered) */}
                <div className="absolute top-3 left-3 bg-brand-cream/90 backdrop-blur-sm rounded-full px-3 py-1 border border-brand-gold/15 group-hover:opacity-0 transition-opacity duration-300">
                  <span className="font-sans text-[9px] uppercase tracking-widest text-brand-taupe font-semibold">
                    {post.hairType}
                  </span>
                </div>
              </div>

              {/* Interaction Bar */}
              <div className="p-4 flex items-center justify-between border-t border-brand-gold/5 bg-brand-cream">
                <div className="flex items-center space-x-2">
                  <span className="font-sans text-[11px] text-brand-espresso font-semibold">
                    {post.username}
                  </span>
                </div>

                <div className="flex items-center space-x-4">
                  {/* Hearts Interaction */}
                  <button
                    id={`btn-like-${post.id}`}
                    onClick={(e) => toggleLike(e, post.id)}
                    className="flex items-center space-x-1 focus:outline-none transition-colors duration-300 cursor-pointer"
                  >
                    <Heart
                      className={`h-4 w-4 transition-transform duration-300 hover:scale-110 ${
                        hasLiked[post.id]
                          ? "text-rose-500 fill-current"
                          : "text-brand-taupe/60 hover:text-rose-400"
                      }`}
                    />
                    <span className="font-mono text-xs text-brand-espresso/70">
                      {likes[post.id]}
                    </span>
                  </button>

                  <div className="flex items-center space-x-1 text-brand-taupe/60">
                    <MessageCircle className="h-4 w-4" />
                    <span className="font-mono text-xs">
                      {Math.floor(likes[post.id] / 20) + 5}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Interactive Prompt CTA */}
        <div className="mt-16 text-center">
          <p className="font-sans text-xs text-brand-taupe italic">
            Want to be featured? Share your crown journey on Instagram tagging <strong>#LadyAyriCurls</strong> for a chance to join the gallery.
          </p>
        </div>

      </div>
    </section>
  );
}
