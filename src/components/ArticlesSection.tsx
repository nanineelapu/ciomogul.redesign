'use client';

import React, { useMemo, useState } from 'react';
import { allArticles } from '@/lib/cioData';
import { EditorialFeatureCard } from '@/components/EditorialFeatureCard';

const FILTER_TABS = [
  { key: 'ALL', label: 'All' },
  { key: 'TECHNOLOGY', label: 'Technology' },
  { key: 'INNOVATION', label: 'Innovation' },
  { key: 'LEADERSHIP', label: 'Leadership' },
  { key: 'PRESS', label: 'Press' },
];

export function ArticlesSection() {
  const [activeTab, setActiveTab] = useState('ALL');

  const filtered = useMemo(() => {
    if (activeTab === 'ALL') return allArticles.slice(0, 6);
    if (activeTab === 'PRESS') {
      return allArticles
        .filter(
          (a) =>
            a.category.toLowerCase().includes('press') ||
            a.category.toLowerCase().includes('special')
        )
        .slice(0, 6);
    }
    return allArticles
      .filter((a) => a.category.toUpperCase() === activeTab)
      .slice(0, 6);
  }, [activeTab]);

  const itemsToShow = filtered.length > 0 ? filtered : allArticles.slice(0, 6);

  return (
    <section id="articles" className="bg-stoneBg py-8 sm:py-10 lg:py-14 border-y border-borderLight">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-crimson pb-2.5 lg:pb-3 mb-4 lg:mb-5">
          <h2 className="font-display text-xl sm:text-2xl lg:text-[28px] font-extrabold text-ink tracking-tight">
            Featured Leaders &amp; Articles
          </h2>
          <a
            href="https://theciomogul.com/articles"
            target="_blank"
            rel="noreferrer"
            className="text-[10.5px] sm:text-[11px] font-extrabold uppercase tracking-[0.1em] text-crimson hover:text-obsidian transition-colors whitespace-nowrap"
          >
            View More »
          </a>
        </div>

        {/* Rectangular Filter Tabs — horizontal swipe on narrow phones */}
        <div className="flex overflow-x-auto sm:flex-wrap items-center gap-1.5 sm:gap-2 pb-1 sm:pb-0 mb-5 lg:mb-7">
          {FILTER_TABS.map((tab) => {
            const isActive = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setActiveTab(tab.key)}
                className={`px-3.5 sm:px-4 py-1.5 sm:py-2 text-[10px] sm:text-[10.5px] font-extrabold uppercase tracking-[0.12em] border transition-colors whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'bg-obsidian text-goldLight border-obsidian'
                    : 'bg-white text-ink border-borderLight hover:border-obsidian'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Responsive Grid: 1 col phone | 2 col tablet | 3 col laptop (unchanged) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 lg:gap-6">
          {itemsToShow.map((article, idx) => (
            <EditorialFeatureCard key={article.id} article={article} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
