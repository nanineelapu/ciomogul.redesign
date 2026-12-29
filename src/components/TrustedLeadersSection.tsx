'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { featuredBrands } from '@/lib/cioData';

const EASE = [0.22, 1, 0.36, 1] as const;

export function TrustedLeadersSection() {
  const brands = featuredBrands.slice(0, 6);
  if (brands.length === 0) return null;

  return (
    <section
      id="partners-vendors"
      aria-label="Trusted by Industry Leaders"
      className="bg-white border-t border-borderLight py-6 sm:py-7 lg:py-8 scroll-mt-16 overflow-x-clip"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: EASE }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-borderLight pb-3 mb-5"
        >
          <div>
            <div className="flex items-center gap-2 mb-1">
              <motion.span
                aria-hidden="true"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.45, delay: 0.08, ease: EASE }}
                className="w-5 h-[1.5px] bg-ink origin-left"
              />
              <span className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-muted">
                Global Partners
              </span>
            </div>
            <h2 className="font-display text-xl sm:text-[26px] font-extrabold text-ink tracking-tight leading-tight">
              Trusted by <span className="italic text-crimson font-bold">Industry Leaders</span>
            </h2>
          </div>

          <p className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-muted">
            Enterprise Partners &amp; Featured Brands
          </p>
        </motion.div>

        {/* 6-Column Hairline-Divided Brand Grid — Wave Stagger */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-px bg-borderLight border border-borderLight">
          {brands.map((brand, idx) => (
            <motion.a
              key={brand.id}
              href={brand.link_url !== '#' ? brand.link_url : 'https://theciomogul.com'}
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.45,
                delay: idx * 0.06,
                ease: EASE,
              }}
              className="relative bg-white hover:bg-ivoryBg h-[84px] lg:h-[92px] px-2.5 lg:px-3 py-2.5 lg:py-3 flex flex-col items-center justify-center gap-1.5 lg:gap-2 transition-colors group"
            >
              <ArrowUpRight
                aria-hidden="true"
                className="w-3 h-3 text-muted/45 group-hover:text-crimson absolute top-2 right-2 transition-colors"
              />
              <div className="h-9 flex items-center justify-center w-full">
                <img
                  src={brand.logo_url}
                  alt={brand.name}
                  className="max-h-8 max-w-[100px] w-auto object-contain group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <span className="text-[9.5px] font-extrabold uppercase tracking-[0.1em] text-ink text-center leading-tight line-clamp-1">
                {brand.name}
              </span>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
