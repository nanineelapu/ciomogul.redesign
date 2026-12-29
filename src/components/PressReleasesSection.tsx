import React from 'react';
import { ArrowRight } from 'lucide-react';
import { specialEditionMagazines } from '@/lib/cioData';

export function PressReleasesSection() {
  const lead = specialEditionMagazines[0];
  const secondary = specialEditionMagazines.slice(1, 4);

  if (!lead) return null;

  return (
    <section
      id="press-releases"
      className="bg-stoneBg py-8 sm:py-10 lg:py-14 border-y border-borderLight scroll-mt-16"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-crimson pb-2.5 lg:pb-3 mb-5 lg:mb-7">
          <h2 className="font-display text-xl sm:text-2xl lg:text-[28px] font-extrabold text-ink tracking-tight">
            Press Releases &amp; Special Editions
          </h2>
          <a
            href="https://theciomogul.com/magazines"
            target="_blank"
            rel="noreferrer"
            className="text-[10.5px] sm:text-[11px] font-extrabold uppercase tracking-[0.1em] text-crimson hover:text-obsidian transition-colors whitespace-nowrap"
          >
            View More »
          </a>
        </div>

        {/* Asymmetric 12-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-stretch">
          {/* Left 5 Columns: Lead Card */}
          <a
            href={`https://theciomogul.com/magazine/${lead.slug}`}
            target="_blank"
            rel="noreferrer"
            className="lg:col-span-5 bg-white border border-borderLight border-b-[4px] border-b-crimson flex flex-col hover:border-obsidian transition-colors group"
          >
            <div className="relative aspect-[16/10] lg:aspect-[16/11] w-full overflow-hidden bg-obsidian">
              <img
                src={lead.cover_image || lead.thumbnail_url}
                alt={lead.title}
                className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-300"
              />
              <span className="absolute top-3 left-3 bg-crimson text-white px-2.5 lg:px-3 py-1 text-[9px] lg:text-[9.5px] font-extrabold uppercase tracking-[0.12em]">
                Special Edition
              </span>
            </div>

            <div className="p-4 lg:p-5 flex-1 flex flex-col">
              <h3 className="font-display text-[15.5px] sm:text-[17px] font-bold text-ink leading-[1.35] group-hover:text-crimson transition-colors">
                {lead.title}
              </h3>
              <p className="mt-2 lg:mt-2.5 text-xs lg:text-[12.5px] text-muted leading-relaxed line-clamp-2">
                {lead.description ||
                  'Company news, leadership story, and press feature published on The CIO Mogul.'}
              </p>
              <div className="mt-auto pt-3.5 lg:pt-4">
                <span className="inline-flex items-center gap-1.5 text-[10px] lg:text-[10.5px] font-extrabold uppercase tracking-[0.1em] text-crimson group-hover:text-obsidian transition-colors">
                  Read Release
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </span>
              </div>
            </div>
          </a>

          {/* Right 7 Columns: 3 Stacked Horizontal Cards */}
          <div className="lg:col-span-7 flex flex-col gap-3 sm:gap-4">
            {secondary.map((item) => (
              <a
                key={item.id}
                href={`https://theciomogul.com/magazine/${item.slug}`}
                target="_blank"
                rel="noreferrer"
                className="bg-white border border-borderLight border-l-[4px] border-l-navy p-3 sm:p-4 flex gap-3 sm:gap-4 items-center flex-1 hover:border-obsidian transition-colors group"
              >
                <div className="w-24 sm:w-32 aspect-[4/3] shrink-0 overflow-hidden bg-stoneBg">
                  <img
                    src={item.thumbnail_url || item.cover_image}
                    alt={item.title}
                    className="w-full h-full object-cover object-top group-hover:scale-[1.04] transition-transform duration-300"
                  />
                </div>
                <div className="min-w-0 flex flex-col items-start">
                  <span className="inline-block bg-navy text-white px-2 sm:px-2.5 py-0.5 text-[8.5px] sm:text-[9px] font-extrabold uppercase tracking-[0.12em] mb-1.5 sm:mb-2">
                    Special Edition
                  </span>
                  <h3 className="font-display text-[13px] sm:text-[15px] font-bold text-ink leading-[1.32] sm:leading-[1.35] line-clamp-2 group-hover:text-crimson transition-colors">
                    {item.title}
                  </h3>
                  <span className="mt-2 sm:mt-2.5 inline-flex items-center gap-1 text-[9.5px] sm:text-[10px] font-extrabold uppercase tracking-[0.1em] text-ink group-hover:text-crimson transition-colors">
                    Read Feature
                    <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
