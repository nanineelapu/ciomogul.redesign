import React from 'react';
import { ArrowRight } from 'lucide-react';
import {
  hallOfFameMagazines,
  spotlightMagazines,
  featuredPodcasts,
  testimonials,
} from '@/lib/cioData';

export function ChannelIndicatorsSection() {
  const hofPreview = hallOfFameMagazines[0];
  const spotlightPreview = spotlightMagazines[0];
  const podcastPreview = featuredPodcasts[0];
  const quotePreview = testimonials[0];

  const channels = [
    {
      id: 'hall-of-fame',
      title: 'Hall of Fame',
      href: 'https://theciomogul.com/hall-of-fame',
      cta: 'Open',
      image: hofPreview?.thumbnail_url || hofPreview?.cover_image || '',
    },
    {
      id: 'women-spotlight',
      title: 'Women Leaders',
      href: 'https://theciomogul.com/women-spotlight',
      cta: 'Open',
      image: spotlightPreview?.thumbnail_url || spotlightPreview?.cover_image || '',
    },
    {
      id: 'podcasts',
      title: 'Podcasts',
      href: 'https://theciomogul.com/podcasts',
      cta: 'Watch',
      image: podcastPreview?.thumbnail_url || '',
    },
    {
      id: 'testimonials',
      title: 'Client Reviews',
      href: 'https://theciomogul.com/#testimonials',
      cta: 'Read',
      image: quotePreview?.image || '',
    },
  ];

  return (
    <section
      id="channels"
      aria-label="More Sections"
      className="bg-paper border-b border-ink/15 py-14 md:py-16"
    >
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="pb-3 border-b-2 border-ink flex items-center justify-between">
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-ink tracking-tight">
            More Sections
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {channels.map((channel) => (
            <a
              key={channel.id}
              href={channel.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-paper hover:bg-ink hover:text-white p-5 border border-ink/15 border-t-[3px] border-t-ink hover:border-t-primary shadow-[0_6px_20px_-6px_rgba(18,18,18,0.09)] hover:shadow-[0_14px_32px_-8px_rgba(18,18,18,0.2)] flex flex-col justify-between gap-4 transition-all duration-300"
            >
              {channel.image && (
                <div className="h-36 w-full overflow-hidden bg-soft border border-ink/15 shadow-sm">
                  <img
                    src={channel.image}
                    alt={channel.title}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
              )}

              <div className="pt-2 border-t border-ink/10 group-hover:border-white/15 flex items-center justify-between gap-3">
                <h3 className="font-display text-lg font-extrabold tracking-tight">
                  {channel.title}
                </h3>
                <span className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-primary group-hover:text-white">
                  {channel.cta}
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
