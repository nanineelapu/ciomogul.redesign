import React from 'react';
import { featuredBrands } from '@/lib/cioData';

export function BrandsFeaturedStrip() {
 if (featuredBrands.length === 0) return null;

 const scrollingBrands = [...featuredBrands, ...featuredBrands];

 return (
 <section
 aria-label="Brands We Featured"
 className="w-full bg-paper py-8 lg:py-10 border-b border-line overflow-hidden"
 >
 <div className="max-w-[1380px] mx-auto px-4 sm:px-6 mb-5 text-center">
 <h2 className="font-display text-2xl sm:text-[30px] font-extrabold text-ink tracking-tight">
 Brands We Featured
 </h2>
 </div>

 {/* Smooth Infinite White Logo Cards Marquee */}
 <div className="w-full overflow-hidden">
 <div className="animate-brand-scroll items-stretch gap-5 px-3">
 {scrollingBrands.map((brand, idx) => (
 <a
 key={`${brand.id}-${idx}`}
 href={brand.link_url}
 target="_blank"
 rel="noopener noreferrer"
 aria-label={brand.name}
 className="group w-[190px] sm:w-[220px] h-[112px] flex-shrink-0 bg-paper border border-line hover:border-ink px-6 py-5 flex items-center justify-center shadow-[0_4px_14px_rgba(24,26,31,0.04)] transition-colors"
 >
 <img
 src={brand.logo_url}
 alt={brand.name}
 className="max-h-12 max-w-[140px] w-auto object-contain transition-transform duration-300 group-hover:scale-105"
 />
 </a>
 ))}
 </div>
 </div>
 </section>
 );
}
