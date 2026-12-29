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
    <section id="magazines" className="bg-ivoryBg py-12 lg:py-14">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b-2 border-crimson pb-3 mb-7">
          <h2 className="font-display text-2xl sm:text-[28px] font-extrabold text-ink tracking-tight">
            Magazine Issues
          </h2>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={handlePrev}
                disabled={offset === 0}
                aria-label="Previous issues"
                className="w-8 h-8 flex items-center justify-center bg-white border border-borderLight text-ink hover:border-obsidian disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                disabled={offset >= maxOffset}
                aria-label="Next issues"
                className="w-8 h-8 flex items-center justify-center bg-white border border-borderLight text-ink hover:border-obsidian disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
            <a
              href="https://theciomogul.com/magazines"
              target="_blank"
              rel="noreferrer"
              className="text-[11px] font-extrabold uppercase tracking-[0.1em] text-crimson hover:text-obsidian transition-colors"
            >
              View More »
            </a>
          </div>
        </div>

        {/* 4-Column White Cards with Bottom Crimson Border */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {visible.map((mag) => (
            <a
              key={mag.id}
              href={`https://theciomogul.com/magazine/${mag.slug}`}
              target="_blank"
              rel="noreferrer"
              className="bg-white border border-borderLight border-b-[3px] border-b-crimson p-2.5 flex flex-col hover:border-obsidian transition-colors group"
            >
              <div className="aspect-[3/4] w-full overflow-hidden bg-stoneBg">
                <img
                  src={mag.thumbnail_url || mag.cover_image}
                  alt={mag.title}
                  className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-300"
                />
              </div>
              <h3 className="mt-3 px-0.5 pb-1 font-display text-[13px] font-bold text-ink leading-[1.4] line-clamp-2 group-hover:text-crimson transition-colors">
                {mag.title}
              </h3>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
