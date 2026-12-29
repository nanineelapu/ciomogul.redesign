'use client';

import React, { useState } from 'react';
import { ArrowRight, Mic, Play, X } from 'lucide-react';
import {
  allPodcasts,
  getYoutubeId,
  spotlightMagazines,
  type PodcastItem,
} from '@/lib/cioData';

export function WomenSpotlightSection() {
  const [activePodcast, setActivePodcast] = useState<PodcastItem | null>(null);

  const spotlight = spotlightMagazines.slice(0, 4);
  const latestPods = allPodcasts.slice(0, 3);

  const activeYoutubeId = activePodcast ? getYoutubeId(activePodcast.youtube_url) : '';

  return (
    <section id="women-spotlight" className="bg-ivoryBg py-8 sm:py-10 lg:py-14">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8 lg:space-y-10">
        {/* Top Full-Width Row: Women Spotlight */}
        <div>
          <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-crimson pb-2.5 lg:pb-3 mb-5 lg:mb-6">
            <h2 className="font-display text-xl sm:text-2xl lg:text-[28px] font-extrabold text-ink tracking-tight">
              Women Spotlight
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

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 lg:gap-6">
            {spotlight.map((item) => (
              <a
                key={item.id}
                href={`https://theciomogul.com/magazine/${item.slug}`}
                target="_blank"
                rel="noreferrer"
                className="bg-white border border-borderLight border-b-[3px] border-b-crimson p-2 lg:p-2.5 flex flex-col h-full hover:border-obsidian transition-colors group"
              >
                <div className="aspect-[3/4] w-full overflow-hidden bg-stoneBg">
                  <img
                    src={item.thumbnail_url || item.cover_image}
                    alt={item.title}
                    className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-300"
                  />
                </div>
                <h3 className="mt-2 sm:mt-2.5 lg:mt-3 px-0.5 font-display text-[11.5px] sm:text-[12.5px] lg:text-[13px] font-bold text-ink leading-[1.35] lg:leading-[1.38] line-clamp-2 group-hover:text-crimson transition-colors">
                  {item.title}
                </h3>
                <div className="mt-auto pt-2.5 lg:pt-3 px-0.5 pb-0.5 border-t border-borderLight/70 flex items-center justify-between text-[9.5px] lg:text-[10px] font-extrabold uppercase tracking-[0.1em] text-ink group-hover:text-crimson transition-colors">
                  <span>Read</span>
                  <ArrowRight className="w-3 h-3 lg:w-3.5 lg:h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* Below Women Spotlight: Horizontal Flex-Based Podcast Strip */}
        <div
          id="podcasts"
          className="scroll-mt-20 flex flex-col lg:flex-row gap-5 lg:gap-6 items-stretch pt-2 border-t border-borderLight"
        >
          {/* Left Flex Panel: Studio Mic Promo Banner */}
          <a
            href="https://theciomogul.com/podcasts"
            target="_blank"
            rel="noreferrer"
            className="relative lg:w-[44%] min-h-[168px] lg:min-h-[178px] overflow-hidden bg-obsidian border border-obsidian border-b-[3px] border-b-gold text-white flex items-center group"
          >
            <img
              src="/podcast-mic.jpg"
              alt="The CIO Mogul Leadership Podcast"
              className="absolute inset-0 w-full h-full object-cover object-right group-hover:scale-[1.03] transition-transform duration-500"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-obsidian via-obsidian/88 to-obsidian/20"
            />

            <div className="relative z-10 p-4 sm:p-5 lg:p-6 flex flex-col justify-center max-w-[82%] sm:max-w-[74%]">
              <span className="inline-flex items-center gap-1.5 text-[9.5px] sm:text-[10px] font-extrabold uppercase tracking-[0.18em] text-goldLight">
                <Mic className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-gold" />
                Podcast
              </span>
              <h3 className="mt-1.5 font-display text-base sm:text-lg lg:text-[20px] font-extrabold text-white leading-[1.22] tracking-tight">
                The CIO Mogul Leadership Podcast
              </h3>
              <p className="mt-1.5 sm:mt-2 text-[11px] sm:text-[11.5px] text-white/75 leading-relaxed line-clamp-2">
                Conversations with global innovators, executives, and leaders shaping enterprise
                transformation.
              </p>
              <span className="mt-3 sm:mt-4 inline-flex items-center gap-2 bg-wine group-hover:bg-crimson border border-gold/60 text-goldLight px-3.5 sm:px-4 py-1.5 sm:py-2 text-[9.5px] sm:text-[10px] font-extrabold uppercase tracking-[0.12em] w-fit transition-colors">
                Listen to Latest Episode
                <ArrowRight className="w-3 h-3 sm:w-3.5 sm:h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </span>
            </div>
          </a>

          {/* Right Flex Panel: Latest Episodes Horizontal Row */}
          <div className="flex-1 flex flex-col justify-between min-w-0">
            <div className="flex items-center justify-between gap-3 border-b-2 border-gold pb-2 lg:pb-2.5 mb-3.5 lg:mb-4">
              <h3 className="font-display text-base sm:text-lg lg:text-[20px] font-extrabold text-ink tracking-tight">
                Latest Episodes
              </h3>
              <a
                href="https://theciomogul.com/podcasts"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-[10px] sm:text-[10.5px] font-extrabold uppercase tracking-[0.1em] text-crimson hover:text-obsidian transition-colors whitespace-nowrap"
              >
                View All Episodes
                <ArrowRight className="w-3 h-3" />
              </a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 lg:flex lg:flex-row gap-3 lg:gap-3.5 flex-1">
              {latestPods.map((pod) => (
                <button
                  key={pod.id}
                  type="button"
                  onClick={() => setActivePodcast(pod)}
                  className="lg:flex-1 min-w-0 text-left bg-white border border-borderLight border-b-[2px] border-b-wine hover:border-obsidian p-2.5 flex items-center gap-3 transition-colors group"
                >
                  <div className="relative w-16 h-[74px] shrink-0 overflow-hidden bg-charcoal">
                    <img
                      src={pod.thumbnail_url}
                      alt={pod.title}
                      className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-300"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 bg-obsidian/35 flex items-center justify-center"
                    >
                      <span className="w-7 h-7 bg-obsidian/90 border border-gold flex items-center justify-center">
                        <Play className="w-3 h-3 text-goldLight fill-goldLight ml-0.5" />
                      </span>
                    </span>
                  </div>

                  <div className="min-w-0 flex flex-col justify-between h-full py-0.5">
                    <p className="font-display text-[11.5px] font-bold text-ink leading-[1.32] line-clamp-3 group-hover:text-crimson transition-colors">
                      {pod.title}
                    </p>
                    <span className="mt-1.5 text-[9.5px] font-bold uppercase tracking-[0.08em] text-muted truncate">
                      {pod.category}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Inline YouTube Lightbox Modal */}
      {activePodcast && (
        <div
          className="fixed inset-0 z-[80] bg-obsidian/85 flex items-center justify-center p-4"
          onClick={() => setActivePodcast(null)}
        >
          <div
            className="w-full max-w-3xl bg-obsidian border-2 border-gold shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-white/15">
              <p className="font-display text-sm font-bold text-white line-clamp-1">
                {activePodcast.title}
              </p>
              <button
                type="button"
                onClick={() => setActivePodcast(null)}
                aria-label="Close podcast player"
                className="w-8 h-8 flex items-center justify-center border border-white/20 hover:border-gold text-white shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {activeYoutubeId ? (
              <div className="aspect-video w-full bg-black">
                <iframe
                  src={`https://www.youtube.com/embed/${activeYoutubeId}?autoplay=1`}
                  title={activePodcast.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full border-0"
                />
              </div>
            ) : (
              <div className="p-8 text-center text-white/80 space-y-4">
                <p className="text-sm">Open this episode directly on YouTube or The CIO Mogul.</p>
                <a
                  href={activePodcast.youtube_url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 bg-gold text-obsidian px-5 py-2.5 text-xs font-extrabold uppercase tracking-[0.12em]"
                >
                  Watch Episode
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
