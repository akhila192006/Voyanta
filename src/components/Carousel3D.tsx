"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { TourPackage } from "../lib/types";
import { getPackages } from "../lib/data";

export default function Carousel3D() {
  const [packages, setPackages] = useState<TourPackage[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    // Filter packages matching our target destinations
    const list = getPackages();
    const targets = ["bali-temples-beach", "maldives-overwater-luxury", "swiss-alpine-wonders", "dubai-luxury-safari", "paris-art-culinary", "singapore-gardens-heritage", "goa-heritage-beaches", "kashmir-valley-retreat"];
    const filtered = list.filter((p) => targets.includes(p.id));
    
    // Sort to match requested layout order
    const ordered = targets.map(id => filtered.find(p => p.id === id)).filter((p): p is TourPackage => !!p);
    
    setPackages(ordered.length > 0 ? ordered : list.slice(0, 8));
  }, []);

  const handleNext = () => {
    if (packages.length === 0) return;
    setActiveIndex((prev) => (prev + 1) % packages.length);
  };

  const handlePrev = () => {
    if (packages.length === 0) return;
    setActiveIndex((prev) => (prev - 1 + packages.length) % packages.length);
  };

  if (packages.length === 0) {
    return (
      <div className="h-96 flex items-center justify-center">
        <div className="w-8 h-8 rounded-full border-2 border-amber-500/25 border-t-amber-500 animate-spin" />
      </div>
    );
  }

  return (
    <div className="relative w-full overflow-hidden py-16 px-4 flex flex-col items-center">
      {/* 3D Viewport container */}
      <div className="relative w-full max-w-4xl h-[420px] md:h-[480px] flex items-center justify-center perspective-[1200px]">
        <AnimatePresence initial={false} mode="popLayout">
          {packages.map((pkg, idx) => {
            // Calculate relative offset from active index
            let offset = idx - activeIndex;
            
            // Handle circular wrapping for seamless infinite carousel feel
            const len = packages.length;
            if (offset < -len / 2) offset += len;
            if (offset > len / 2) offset -= len;

            const isActive = offset === 0;
            const isVisible = Math.abs(offset) <= 2; // only show active + 2 left/right cards

            if (!isVisible) return null;

            // Compute 3D translation & rotation properties
            const rotateY = offset * 32; // angle degrees
            const translateZ = -Math.abs(offset) * 140; // push background cards backwards
            const translateX = offset * 110; // offset spacing percentages
            const scale = 1 - Math.abs(offset) * 0.12; // shrink background cards
            const opacity = isActive ? 1 : 1 - Math.abs(offset) * 0.35;
            const zIndex = 50 - Math.abs(offset) * 10;

            return (
              <motion.div
                key={pkg.id}
                style={{
                  position: "absolute",
                  transformStyle: "preserve-3d",
                  zIndex
                }}
                animate={{
                  transform: `translateX(${translateX}%) translateZ(${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
                  opacity,
                  filter: isActive ? "blur(0px)" : "blur(2px)"
                }}
                transition={{
                  type: "spring",
                  stiffness: 160,
                  damping: 22
                }}
                className={`w-[260px] sm:w-[320px] aspect-[3/4] rounded-[28px] overflow-hidden border transition-all duration-300 ${
                  isActive
                    ? "border-amber-500/40 shadow-[0_20px_50px_rgba(99,102,241,0.25)] ring-1 ring-amber-500/20"
                    : "border-white/10 shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
                } bg-[#0b0f19]`}
              >
                {/* Card visuals */}
                <div className="relative w-full h-full group select-none">
                  {/* Tour Image */}
                  <Image
                    src={pkg.image}
                    alt={pkg.title}
                    fill
                    priority={isActive}
                    className="object-cover group-hover:scale-105 transition-transform duration-700 pointer-events-none"
                    sizes="320px"
                  />
                  
                  {/* Vignette Gradients */}
                  <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-[#030712]/95" />
                  
                  {/* Card Content Overlay */}
                  <div className="absolute inset-0 p-5.5 flex flex-col justify-between">
                    
                    {/* Top badging */}
                    <div className="flex items-center justify-between">
                      <span className="px-3.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-black/60 backdrop-blur-md border border-white/10 text-slate-100">
                        {pkg.category}
                      </span>
                      {pkg.featured && (
                        <span className="px-3 py-1 rounded-full text-[9px] font-extrabold uppercase tracking-wider bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-sm shadow-amber-500/20">
                          3D Showcase
                        </span>
                      )}
                    </div>

                    {/* Bottom information */}
                    <div className="space-y-4">
                      {/* Rating and Duration info */}
                      <div className="flex items-center justify-between text-xs font-semibold text-slate-350">
                        <span className="flex items-center gap-1">
                          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-3.5 h-3.5 text-amber-400">
                            <path fillRule="evenodd" d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.006 5.404.434c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.434 2.082-5.005Z" clipRule="evenodd" />
                          </svg>
                          {pkg.rating.toFixed(1)}
                        </span>
                        
                        <span>{pkg.duration} Days</span>
                      </div>

                      {/* Title */}
                      <h3 className="text-lg md:text-xl font-bold tracking-tight text-white line-clamp-1 leading-snug">
                        {pkg.title.replace(" Tropical Temples & Beach Escape", "").replace(" Sky-high Luxury & Desert Safari", "").replace(" Romantic Art & Culinary Escape", "").replace(" Modern Gardens & Heritage Tour", "").replace(" Heritage Churches & Sandy Beaches", "").replace(" Paradise Valley & Houseboat Retreat", "")}
                      </h3>

                      {/* Pricing and Action row */}
                      <div className="flex items-center justify-between pt-3.5 border-t border-white/10">
                        <div>
                          <span className="text-[10px] text-slate-400 block font-light">From</span>
                          <span className="text-lg font-black text-white">${pkg.price}</span>
                        </div>

                        {isActive ? (
                          <Link
                            href={`/packages/${pkg.id}`}
                            className="px-4.5 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white text-[11px] font-bold transition-all shadow-md shadow-indigo-600/25 flex items-center gap-1"
                          >
                            Explore
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-3 h-3">
                              <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5M3 12h12.75" />
                            </svg>
                          </Link>
                        ) : (
                          <button
                            onClick={() => setActiveIndex(idx)}
                            className="px-4 py-2.5 rounded-xl bg-white/10 backdrop-blur-sm text-slate-200 text-[11px] font-bold transition-all hover:bg-white/15"
                          >
                            Select
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {/* Navigation Controls */}
      <div className="mt-8.5 flex items-center gap-6 z-30">
        <button
          onClick={handlePrev}
          className="w-12 h-12 rounded-full border border-white/15 bg-slate-900/60 backdrop-blur-md text-white hover:bg-amber-500 hover:text-black hover:border-amber-500 flex items-center justify-center transition-all duration-200"
          title="Previous Destination"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-4 h-4">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5" />
          </svg>
        </button>
        
        {/* Pagination Dots */}
        <div className="flex items-center gap-2">
          {packages.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setActiveIndex(idx)}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                activeIndex === idx ? "w-6 bg-amber-400" : "w-1.5 bg-slate-650"
              }`}
            />
          ))}
        </div>

        <button
          onClick={handleNext}
          className="w-12 h-12 rounded-full border border-white/15 bg-slate-900/60 backdrop-blur-md text-white hover:bg-amber-500 hover:text-black hover:border-amber-500 flex items-center justify-center transition-all duration-200"
          title="Next Destination"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-4 h-4">
            <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
          </svg>
        </button>
      </div>
    </div>
  );
}
