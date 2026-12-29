'use client';

import React, { useState } from 'react';
import { Play, X } from 'lucide-react';
import { featuredPodcasts, getYoutubeId, type PodcastItem } from '@/lib/cioData';

export function PodcastsSection() {
  const [activePodcast, setActivePodcast] = useState<PodcastItem | null>(null);
  const episodes = featuredPodcasts.slice(0, 4);

  if (episodes.length === 0) return null;

  const [leadEpisode, ...moreEpisodes] = episodes;
  const activeYoutubeId = activePodcast ? getYoutubeId(activePodcast.youtube_url) : '';

  return (
    <section id="podcasts" className="bg-charcoal text-white py-14 lg:py-16 border-b border-white/15">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 space-y-8">
        <div className="flex items-end justify-between gap-4 border-b-2 border-crimson pb-3">
          <h2 className="font-display text-2xl sm:text-[30px] font-bold text-white tracking-tight">
            Executive Podcasts
          </h2>
          <a
            href="https://theciomogul.com/podcasts"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-bold uppercase tracking-wider text-goldLight hover:text-white transition-colors whitespace-nowrap"
          >
            View More &raquo;
          </a>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left 7 Cols: Lead Video Card */}
          {leadEpisode && (
            <button
              type="button"
              onClick={() => setActivePodcast(leadEpisode)}
              className="group lg:col-span-7 text-left bg-obsidian border border-white/15 border-b-[4px] border-b-crimson hover:border-gold flex flex-col justify-between transition-colors"
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-charcoal border-b border-white/15">
                <img
                  src={leadEpisode.thumbnail_url}
                  alt={leadEpisode.title}
                  className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                  <span className="w-16 h-16 bg-crimson border-2 border-gold text-white flex items-center justify-center group-hover:bg-gold group-hover:text-obsidian transition-colors">
                    <Play className="w-7 h-7 fill-current ml-0.5" />
                  </span>
                </div>
              </div>
              <div className="p-5 space-y-2">
                <h3 className="font-display text-lg font-bold text-white group-hover:text-goldLight transition-colors leading-snug">
                  {leadEpisode.title}
                </h3>
                {leadEpisode.description && (
                  <p className="text-sm text-white/70 line-clamp-2 leading-relaxed">
                    {leadEpisode.description}
                  </p>
                )}
              </div>
            </button>
          )}

          {/* Right 5 Cols: Stacked Episode Queue */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-4">
            {moreEpisodes.map((ep) => (
              <button
                key={ep.id}
                type="button"
                onClick={() => setActivePodcast(ep)}
                className="group flex-1 text-left bg-obsidian border border-white/15 border-l-[4px] border-l-gold hover:border-crimson p-4 flex items-center gap-4 transition-colors"
              >
                <div className="relative w-28 sm:w-32 aspect-[16/10] overflow-hidden flex-shrink-0 border border-white/15 bg-charcoal">
                  <img
                    src={ep.thumbnail_url}
                    alt={ep.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black/35 flex items-center justify-center">
                    <span className="w-8 h-8 bg-crimson text-white flex items-center justify-center group-hover:bg-gold group-hover:text-obsidian transition-colors">
                      <Play className="w-4 h-4 fill-current ml-0.5" />
                    </span>
                  </div>
                </div>
                <div className="min-w-0 flex-1 space-y-1">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-goldLight block">
                    {ep.category}
                  </span>
                  <h3 className="font-display text-sm sm:text-base font-bold text-white leading-snug line-clamp-2 group-hover:text-goldLight transition-colors">
                    {ep.title}
                  </h3>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Inline Video Modal */}
      {activePodcast && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4"
          onClick={() => setActivePodcast(null)}
        >
          <div
            className="w-full max-w-4xl bg-obsidian border-2 border-gold shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 px-5 py-3 bg-charcoal border-b border-white/15">
              <p className="text-sm font-bold text-white truncate">{activePodcast.title}</p>
              <button
                type="button"
                onClick={() => setActivePodcast(null)}
                aria-label="Close podcast player"
                className="w-8 h-8 flex items-center justify-center bg-crimson hover:bg-gold hover:text-obsidian text-white transition-colors flex-shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="aspect-video w-full bg-obsidian">
              {activeYoutubeId ? (
                <iframe
                  src={`https://www.youtube.com/embed/${activeYoutubeId}?autoplay=1&rel=0`}
                  title={activePodcast.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full border-0"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center p-6">
                  <a
                    href={activePodcast.youtube_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-3 bg-gold text-obsidian text-xs font-bold uppercase tracking-wider"
                  >
                    Watch on YouTube &rarr;
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
