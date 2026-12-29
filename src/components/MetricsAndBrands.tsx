import React from 'react';
import { Quote } from 'lucide-react';
import { siteInfo, testimonials } from '@/lib/cioData';

export function MetricsAndBrandsSection() {
  const items = testimonials.slice(0, 3);
  if (items.length === 0) return null;

  return (
    <section id="testimonials" className="bg-ivoryBg py-8 sm:py-10 lg:py-14">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-crimson pb-2.5 lg:pb-3 mb-5 lg:mb-7">
          <h2 className="font-display text-xl sm:text-2xl lg:text-[28px] font-extrabold text-ink tracking-tight">
            Client Testimonials
          </h2>
          <a
            href={siteInfo.googleReviewUrl}
            target="_blank"
            rel="noreferrer"
            className="text-[10.5px] sm:text-[11px] font-extrabold uppercase tracking-[0.1em] text-crimson hover:text-obsidian transition-colors whitespace-nowrap"
          >
            Leave a Review »
          </a>
        </div>

        {/* 1 col phone | 2 col tablet | 3 col desktop (unchanged) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 lg:gap-6">
          {items.map((item) => {
            const initial = item.author.charAt(0).toUpperCase() || 'C';
            return (
              <div
                key={item.id}
                className="bg-white border border-borderLight shadow-sm p-5 lg:p-6 flex flex-col h-full"
              >
                <div className="w-9 h-9 bg-obsidian text-gold flex items-center justify-center mb-5 shrink-0">
                  <Quote className="w-4 h-4" />
                </div>

                <p className="text-[13px] text-ink/85 leading-[1.65] line-clamp-5 mb-6">
                  &ldquo;{item.quote}&rdquo;
                </p>

                <div className="mt-auto pt-4 border-t border-borderLight flex items-center gap-3">
                  {item.image ? (
                    <img
                      src={item.image}
                      alt={item.author}
                      className="w-10 h-10 object-cover object-top border border-borderLight shrink-0"
                    />
                  ) : (
                    <div className="w-10 h-10 bg-navy text-goldLight font-display font-bold text-sm flex items-center justify-center shrink-0">
                      {initial}
                    </div>
                  )}
                  <div className="min-w-0">
                    <p className="font-display text-[13px] font-bold text-ink truncate">
                      {item.author}
                    </p>
                    <p className="text-[11px] text-muted truncate">{item.role}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
