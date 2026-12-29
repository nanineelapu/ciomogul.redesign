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
    <section id="articles" className="bg-stoneBg py-12 lg:py-14 border-y border-borderLight">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b-2 border-crimson pb-3 mb-5">
          <h2 className="font-display text-2xl sm:text-[28px] font-extrabold text-ink tracking-tight">
            Featured Leaders &amp; Articles
          </h2>
          <a
            href="https://theciomogul.com/articles"
            target="_blank"
            rel="noreferrer"
            className="text-[11px] font-extrabold uppercase tracking-[0.1em] text-crimson hover:text-obsidian transition-colors"
          >
            View More »
          </a>
        </div>

        {/* Rectangular Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2 mb-7">
          {FILTER_TABS.map((tab) => {
            const isActive = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setActiveTab(tab.key)}
                className={`px-4 py-2 text-[10.5px] font-extrabold uppercase tracking-[0.12em] border transition-colors ${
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

        {/* 3-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {itemsToShow.map((article, idx) => (
            <EditorialFeatureCard key={article.id} article={article} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
