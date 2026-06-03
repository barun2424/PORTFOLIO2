"use client";

import React, { useState } from "react";
import { ChevronLeft, ChevronRight, Printer } from "lucide-react";

interface ImageSliderProps {
  images: string[];
  title: string;
  outOfStock?: boolean;
}

export default function ImageSlider({ images, title, outOfStock = false }: ImageSliderProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  if (!images || images.length === 0) {
    return (
      <div className="relative aspect-[4/3] w-full rounded-3xl bg-neutral-900 border border-border flex items-center justify-center">
        <div className="flex flex-col items-center space-y-3">
          <Printer size={64} className="text-muted/50" />
          <span className="text-xs text-muted">No Images Showcase Available</span>
        </div>
      </div>
    );
  }

  const handlePrev = (e: React.MouseEvent) => {
    e.preventDefault();
    setCurrentIndex((prevIndex) => (prevIndex === 0 ? images.length - 1 : prevIndex - 1));
  };

  const handleNext = (e: React.MouseEvent) => {
    e.preventDefault();
    setCurrentIndex((prevIndex) => (prevIndex === images.length - 1 ? 0 : prevIndex + 1));
  };

  return (
    <div className="space-y-4">
      {/* Main Image Display Box */}
      <div className="relative aspect-[16/9] w-full rounded-3xl bg-neutral-900 border border-border flex items-center justify-center overflow-hidden shadow-2xl group">
        <div className="absolute inset-0 bg-gradient-to-tr from-primary/5 via-transparent to-transparent opacity-80 pointer-events-none" />
        
        <img
          src={images[currentIndex]}
          alt={`${title} - View ${currentIndex + 1}`}
          className="w-full h-full object-cover transition-all duration-500"
        />

        {/* Overlay Out of Stock */}
        {outOfStock && (
          <div className="absolute inset-0 bg-black/75 flex items-center justify-center backdrop-blur-sm pointer-events-none">
            <span className="px-5 py-2.5 bg-red-500/20 text-red-400 border border-red-500/30 rounded-xl text-sm font-bold uppercase tracking-widest">
              Out of Stock
            </span>
          </div>
        )}

        {/* Slide Controls (Only show if multiple images) */}
        {images.length > 1 && (
          <>
            <button
              onClick={handlePrev}
              type="button"
              className="absolute left-4 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/60 hover:bg-black/90 text-white border border-border/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center shadow-lg hover:text-primary cursor-pointer"
              aria-label="Previous image"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={handleNext}
              type="button"
              className="absolute right-4 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/60 hover:bg-black/90 text-white border border-border/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center shadow-lg hover:text-primary cursor-pointer"
              aria-label="Next image"
            >
              <ChevronRight size={20} />
            </button>
          </>
        )}

        {/* Image Indicators */}
        {images.length > 1 && (
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2 bg-black/40 px-3 py-1.5 rounded-full backdrop-blur-sm border border-border/20">
            {images.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setCurrentIndex(idx)}
                className={`w-1.5 h-1.5 rounded-full transition-all cursor-pointer ${
                  currentIndex === idx ? "bg-primary w-3" : "bg-muted/65"
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>
        )}
      </div>

      {/* Thumbnail Bar */}
      {images.length > 1 && (
        <div className="flex gap-3 overflow-x-auto pb-1 no-scrollbar justify-center sm:justify-start">
          {images.map((img, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setCurrentIndex(idx)}
              className={`relative w-16 h-12 sm:w-24 sm:h-16 rounded-xl overflow-hidden border transition-all shrink-0 bg-neutral-900 cursor-pointer ${
                currentIndex === idx ? "border-primary shadow-sm shadow-primary/20 scale-[1.03]" : "border-border hover:border-muted"
              }`}
            >
              <img src={img} alt={`${title} thumbnail ${idx + 1}`} className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
