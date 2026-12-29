'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { hallOfFameMagazines } from '@/lib/cioData';

const EASE = [0.22, 1, 0.36, 1] as const;

export function HallOfFameSection() {
  const items = hallOfFameMagazines.slice(0, 4);
  if (items.length === 0) return null;

  return (
    <section
      id="hall-of-fame"
      className="bg-white border-y-2 border-crimson py-9 sm:py-11 lg:py-14 scroll-mt-16 overflow-x-clip"
      style={{
        backgroundImage: 'radial-gradient(#D4CFC4 1.15px, transparent 1.15px)',
        backgroundSize: '18px 18px',
      }}
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-6 items-center">
          {/* Left Editorial Title Column */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="lg:col-span-3 flex flex-col items-start"
          >
            <motion.span
              aria-hidden="true"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: 0.1, ease: EASE }}
              className="w-10 h-[3px] bg-crimson mb-3 lg:mb-4 origin-left"
            />
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight leading-[1.05] text-crimson">
              Hall <span className="lg:block text-obsidian">of Fame</span>
            </h2>
            <p className="mt-2.5 lg:mt-4 text-xs sm:text-[13px] text-muted leading-relaxed max-w-md lg:max-w-[240px]">
              Honoring visionary executives, founders, and changemakers driving global impact.
            </p>
            <a
              href="https://theciomogul.com/magazines"
              target="_blank"
              rel="noreferrer"
              className="mt-4 lg:mt-6 inline-flex items-center gap-2 bg-obsidian hover:bg-crimson text-goldLight hover:text-white px-4 sm:px-5 py-2 sm:py-2.5 text-[10px] sm:text-[10.5px] font-extrabold uppercase tracking-[0.14em] transition-colors"
            >
              View More »
            </a>
          </motion.div>

          {/* Right Magazine Cards — 2x2 Grid on Mobile & Tablet | 4-Col on Laptop (unchanged) */}
          <div className="lg:col-span-9 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-5">
            {items.map((item, idx) => (
              <motion.a
                key={item.id}
                href={`https://theciomogul.com/magazine/${item.slug}`}
                target="_blank"
                rel="noreferrer"
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -5 }}
                viewport={{ once: true, amount: 0.18 }}
                transition={{
                  duration: 0.5,
                  delay: idx * 0.08,
                  ease: EASE,
                }}
                className="relative bg-obsidian border border-white/15 hover:border-gold p-2 lg:p-2.5 flex flex-col transition-colors group shadow-[0_12px_28px_rgba(13,17,23,0.18)]"
              >
                {/* Gold top-left L-bracket */}
                <span
                  aria-hidden="true"
                  className="absolute top-0 left-0 w-6 lg:w-9 h-1 lg:h-1.5 bg-gold z-10"
                />
                <span
                  aria-hidden="true"
                  className="absolute top-0 left-0 w-1 lg:w-1.5 h-11 lg:h-16 bg-gold z-10"
                />
                {/* Crimson bottom-right accent bar */}
                <span
                  aria-hidden="true"
                  className="absolute bottom-0 right-0 w-10 lg:w-14 h-1 lg:h-1.5 bg-crimson z-10"
                />

                <div className="aspect-[3/4] w-full overflow-hidden bg-navy">
                  <img
                    src={item.thumbnail_url || item.cover_image}
                    alt={item.title}
                    className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-300"
                  />
                </div>

                <h3 className="mt-2.5 lg:mt-3.5 px-0.5 lg:px-1 font-display text-[11px] sm:text-[12px] lg:text-[12.5px] font-bold text-white leading-[1.35] lg:leading-[1.4] line-clamp-2 group-hover:text-goldLight transition-colors">
                  {item.title}
                </h3>

                <div className="mt-auto pt-2.5 lg:pt-3 mx-0.5 lg:mx-1 pb-0.5 lg:pb-1 border-t border-white/10 flex items-center justify-between text-[9px] lg:text-[10px] font-extrabold uppercase tracking-[0.1em] lg:tracking-[0.12em] text-white/75 group-hover:text-goldLight transition-colors">
                  <span>View Profile</span>
                  <ArrowRight className="w-3 h-3 lg:w-3.5 lg:h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
