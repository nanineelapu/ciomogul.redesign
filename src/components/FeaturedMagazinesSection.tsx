'use client';

import React, { useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { allMagazines, featuredMagazines } from '@/lib/cioData';

const PAGE_SIZE = 4;

export function FeaturedMagazinesSection() {
  const pool = useMemo(() => {
    const combined = [...featuredMagazines];
    for (const mag of allMagazines) {
      if (mag.cover_image && !combined.some((c) => c.id === mag.id)) {
        combined.push(mag);
      }
    }
    return combined.slice(0, 12);
  }, []);

  const [offset, setOffset] = useState(0);
  const maxOffset = Math.max(0, pool.length - PAGE_SIZE);
  const visible = pool.slice(offset, offset + PAGE_SIZE);

  const handlePrev = () => setOffset((prev) => Math.max(0, prev - 1));
  const handleNext = () => setOffset((prev) => Math.min(maxOffset, prev + 1));

  return (
    <section id="magazines" className="bg-ivoryBg py-8 sm:py-10 lg:py-14">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-crimson pb-2.5 lg:pb-3 mb-5 lg:mb-7">
          <h2 className="font-display text-xl sm:text-2xl lg:text-[28px] font-extrabold text-ink tracking-tight">
            Magazine Issues
          </h2>
          <div className="flex items-center gap-2.5 sm:gap-3">
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={handlePrev}
                disabled={offset === 0}
                aria-label="Previous issues"
                className="w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center bg-white border border-borderLight text-ink hover:border-obsidian disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                disabled={offset >= maxOffset}
                aria-label="Next issues"
                className="w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center bg-white border border-borderLight text-ink hover:border-obsidian disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </button>
            </div>
            <a
              href="https://theciomogul.com/magazines"
              target="_blank"
              rel="noreferrer"
              className="text-[10.5px] sm:text-[11px] font-extrabold uppercase tracking-[0.1em] text-crimson hover:text-obsidian transition-colors whitespace-nowrap"
            >
              View More »
            </a>
          </div>
        </div>

        {/* 2x2 Grid on Mobile & Tablet | 4-Column on Laptop (unchanged) */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 lg:gap-6">
          {visible.map((mag) => (
            <a
              key={mag.id}
              href={`https://theciomogul.com/magazine/${mag.slug}`}
              target="_blank"
              rel="noreferrer"
              className="bg-white border border-borderLight border-b-[3px] border-b-crimson p-2 lg:p-2.5 flex flex-col hover:border-obsidian transition-colors group"
            >
              <div className="aspect-[3/4] w-full overflow-hidden bg-stoneBg">
                <img
                  src={mag.thumbnail_url || mag.cover_image}
                  alt={mag.title}
                  className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-300"
                />
              </div>
              <h3 className="mt-2 sm:mt-2.5 lg:mt-3 px-0.5 pb-0.5 lg:pb-1 font-display text-[11.5px] sm:text-[12.5px] lg:text-[13px] font-bold text-ink leading-[1.35] lg:leading-[1.4] line-clamp-2 group-hover:text-crimson transition-colors">
                {mag.title}
              </h3>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
