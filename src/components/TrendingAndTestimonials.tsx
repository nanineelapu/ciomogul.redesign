'use client';

import React, { useState, useEffect } from 'react';
import { ArrowRight, Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import { trendingMagazines, testimonials } from '@/lib/cioData';

export function TrendingAndTestimonials() {
  const [activeReviewIdx, setActiveReviewIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const totalReviews = testimonials.length;

  useEffect(() => {
    if (totalReviews <= 1 || isPaused) return;
    const timer = setInterval(() => {
      setActiveReviewIdx((prev) => (prev + 1) % totalReviews);
    }, 6000);
    return () => clearInterval(timer);
  }, [totalReviews, isPaused]);

  const activeReview = testimonials[activeReviewIdx] || testimonials[0];
  const windowSize = 3;
  const windowStart =
    totalReviews <= windowSize
      ? 0
      : Math.min(
          Math.max(0, activeReviewIdx - 1),
          totalReviews - windowSize
        );
  const visibleLeaders = testimonials.slice(windowStart, windowStart + windowSize);

  const [leadTrending, ...otherTrending] = trendingMagazines.slice(0, 5);

  return (
    <>
      {/* Trending Magazines — Unique 1 + 4 Ranked Spotlight Spread */}
      {leadTrending && (
        <section className="bg-white py-16 md:py-24 border-b border-warmBorder">
          <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 mb-10 border-b border-espresso/15">
              <div className="space-y-2">
                <div className="flex items-center gap-2.5">
                  <span className="w-6 h-[2px] bg-espresso" />
                  <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-walnut">
                    Most Read Editions
                  </span>
                </div>
                <h2 className="font-sans text-3xl sm:text-4xl text-ink font-bold">
                  Trending{' '}
                  <span className="font-inclined italic font-extrabold text-walnut">
                    Magazines
                  </span>
                </h2>
                <p className="text-sm sm:text-base text-warmMuted">
                  Curated issues highlighting leadership, strategy, and innovation.
                </p>
              </div>

              <a
                href="https://theciomogul.com/magazines"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 border border-espresso text-xs font-bold uppercase tracking-wider text-espresso hover:bg-espresso hover:text-white transition-colors"
              >
                View All
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
              {/* #01 Trending Lead */}
              <a
                href={`https://theciomogul.com/magazine/${leadTrending.slug}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group lg:col-span-5 block border border-espresso/20 hover:border-espresso transition-colors bg-white"
              >
                <div className="flex items-center justify-between px-4 py-2.5 bg-espresso text-white">
                  <span className="text-[11px] font-bold uppercase tracking-[0.14em]">
                    No. 01 · Top Trending
                  </span>
                  <span className="text-[11px] text-white/75">
                    {leadTrending.publish_date || '2026'}
                  </span>
                </div>
                <div className="p-4 sm:p-5 space-y-4">
                  <div className="aspect-[3/4] overflow-hidden border border-warmBorder bg-white">
                    <img
                      src={leadTrending.thumbnail_url || leadTrending.cover_image}
                      alt={leadTrending.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-sans text-lg sm:text-xl font-bold text-ink leading-snug group-hover:text-walnut transition-colors">
                      {leadTrending.title}
                    </h3>
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-espresso group-hover:text-walnut transition-colors">
                      Read Issue <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </a>

              {/* #02–#05 Ranked 2x2 Grid */}
              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
                {otherTrending.map((mag, idx) => (
                  <a
                    key={mag.id}
                    href={`https://theciomogul.com/magazine/${mag.slug}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative flex flex-col justify-between border border-warmBorder hover:border-espresso transition-colors bg-white p-4"
                  >
                    <span className="absolute top-0 left-0 h-[2px] w-0 bg-espresso group-hover:w-full transition-all duration-300" />
                    <div className="flex items-center justify-between pb-2.5 mb-3 border-b border-warmBorder">
                      <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-espresso">
                        No. 0{idx + 2}
                      </span>
                      <span className="text-[10px] font-medium uppercase tracking-wider text-warmMuted">
                        {mag.publish_date || 'Edition'}
                      </span>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="w-24 aspect-[3/4] flex-shrink-0 overflow-hidden border border-warmBorder bg-white">
                        <img
                          src={mag.thumbnail_url || mag.cover_image}
                          alt={mag.title}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                      <div className="flex-1 min-w-0 space-y-2.5">
                        <h3 className="font-sans text-sm sm:text-base font-bold text-ink leading-snug line-clamp-3 group-hover:text-walnut transition-colors">
                          {mag.title}
                        </h3>
                        <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-warmMuted group-hover:text-espresso transition-colors">
                          Open <ArrowRight className="w-3 h-3" />
                        </span>
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Leader Testimonials — Compact Asymmetric Editorial Quote Stage */}
      {totalReviews > 0 && activeReview && (
        <section
          id="testimonials"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className="bg-white py-10 md:py-12"
        >
          <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 mb-6 border-b border-espresso/15">
              <div className="space-y-1.5">
                <div className="flex items-center gap-2.5">
                  <span className="w-6 h-[2px] bg-espresso" />
                  <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-walnut">
                    Executive Endorsements
                  </span>
                </div>
                <h2 className="font-sans text-2xl sm:text-3xl text-ink font-bold">
                  Leader{' '}
                  <span className="font-inclined italic font-extrabold text-walnut">
                    Testimonials
                  </span>
                </h2>
              </div>

              {totalReviews > 1 && (
                <div className="flex items-center gap-1.5">
                  <span className="text-xs font-semibold tabular-nums text-warmMuted mr-2">
                    {String(activeReviewIdx + 1).padStart(2, '0')} /{' '}
                    {String(totalReviews).padStart(2, '0')}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveReviewIdx((activeReviewIdx - 1 + totalReviews) % totalReviews)
                    }
                    aria-label="Previous testimonial"
                    className="w-8 h-8 flex items-center justify-center border border-espresso/25 bg-white text-espresso hover:bg-espresso hover:text-white hover:border-espresso transition-colors"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveReviewIdx((activeReviewIdx + 1) % totalReviews)}
                    aria-label="Next testimonial"
                    className="w-8 h-8 flex items-center justify-center border border-espresso/25 bg-white text-espresso hover:bg-espresso hover:text-white hover:border-espresso transition-colors"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              {/* Left: Compact Selectable Executive Roster */}
              <div className="lg:col-span-4 border-y border-warmBorder divide-y divide-warmBorder">
                {visibleLeaders.map((review, idx) => {
                  const actualIdx = windowStart + idx;
                  const isActive = actualIdx === activeReviewIdx;
                  return (
                    <button
                      key={review.id}
                      type="button"
                      onClick={() => setActiveReviewIdx(actualIdx)}
                      onMouseEnter={() => setActiveReviewIdx(actualIdx)}
                      className={`relative w-full text-left px-3.5 py-2.5 flex items-center gap-3 transition-colors ${
                        isActive
                          ? 'bg-espresso/[0.04]'
                          : 'bg-white hover:bg-espresso/[0.02]'
                      }`}
                    >
                      <span
                        className={`absolute left-0 top-0 bottom-0 w-[3px] transition-colors ${
                          isActive ? 'bg-espresso' : 'bg-transparent'
                        }`}
                      />
                      {review.image ? (
                        <img
                          src={review.image}
                          alt={review.author}
                          className={`w-9 h-9 object-cover border flex-shrink-0 transition-colors ${
                            isActive ? 'border-espresso' : 'border-warmBorder opacity-75'
                          }`}
                        />
                      ) : (
                        <div
                          className={`w-9 h-9 flex items-center justify-center font-bold text-xs flex-shrink-0 transition-colors ${
                            isActive
                              ? 'bg-espresso text-white'
                              : 'bg-warmBorder/50 text-ink'
                          }`}
                        >
                          {review.author.charAt(0)}
                        </div>
                      )}
                      <div className="min-w-0 flex-1">
                        <p
                          className={`text-xs sm:text-sm font-bold truncate transition-colors ${
                            isActive ? 'text-ink' : 'text-warmMuted'
                          }`}
                        >
                          {review.author}
                        </p>
                        <p className="text-[11px] text-warmMuted truncate">
                          {review.role}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Right: Compact Editorial Quote Stage */}
              <div className="lg:col-span-8 lg:border-l-2 lg:border-espresso lg:pl-8 py-1">
                <div key={activeReview.id} className="animate-hof-enter space-y-4">
                  <Quote className="w-6 h-6 text-espresso/25" />

                  <blockquote className="font-sans text-[15.5px] sm:text-[17px] font-medium text-ink leading-[1.55] line-clamp-3">
                    “{activeReview.quote}”
                  </blockquote>

                  <div className="pt-3 border-t border-warmBorder flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3 min-w-0">
                      {activeReview.image ? (
                        <img
                          src={activeReview.image}
                          alt={activeReview.author}
                          className="w-10 h-10 object-cover border border-espresso/30 flex-shrink-0"
                        />
                      ) : (
                        <div className="w-10 h-10 bg-espresso text-white flex items-center justify-center font-bold text-sm flex-shrink-0">
                          {activeReview.author.charAt(0)}
                        </div>
                      )}
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-ink truncate">
                          {activeReview.author}
                        </p>
                        <p className="text-xs text-warmMuted truncate">
                          {activeReview.role}
                        </p>
                      </div>
                    </div>

                    <div className="hidden sm:flex items-center gap-1.5 flex-shrink-0">
                      {testimonials.map((t, i) => (
                        <button
                          key={t.id}
                          type="button"
                          onClick={() => setActiveReviewIdx(i)}
                          aria-label={`Select testimonial ${i + 1}`}
                          className={`h-1.5 rounded-full transition-all duration-300 ${
                            i === activeReviewIdx
                              ? 'w-5 bg-espresso'
                              : 'w-1.5 bg-ink/15 hover:bg-espresso/50'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}
    </>
  );
}
