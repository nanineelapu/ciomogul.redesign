import React from 'react';
import { ArrowRight } from 'lucide-react';
import { allArticles, frontPageNews } from '@/lib/cioData';

export function TechAndWorldSection() {
  const techStories = allArticles.filter((a) => a.category === 'Technology').slice(0, 3);
  const innovationStories = allArticles
    .filter((a) => a.category === 'Innovation')
    .concat(frontPageNews.slice(3))
    .slice(0, 3);
  const leadershipStories = allArticles
    .filter((a) => a.category === 'Leadership')
    .slice(0, 3);

  const columns = [
    {
      title: 'Tech News',
      items: techStories,
      href: 'https://theciomogul.com/articles',
    },
    {
      title: 'Innovation & Markets',
      items: innovationStories,
      href: 'https://theciomogul.com/articles',
    },
    {
      title: 'World Leadership',
      items: leadershipStories,
      href: 'https://theciomogul.com/articles',
    },
  ];

  return (
    <section id="tech-world-desk" className="bg-paper py-16 md:py-20">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-ink tracking-tight">
            Tech, Innovation &amp; World News
          </h2>
          <a
            href="https://theciomogul.com/articles"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-primary hover:underline"
          >
            All Stories
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {columns.map((col) => {
            const [lead, ...rest] = col.items;
            if (!lead) return null;

            return (
              <div key={col.title} className="bg-soft p-6 border border-ink/10 shadow-[0_6px_22px_-6px_rgba(17,19,21,0.08)] flex flex-col justify-between gap-6">
                <div className="space-y-5">
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-sm font-extrabold uppercase tracking-wider text-primary">
                      {col.title}
                    </h3>
                  </div>

                  <a
                    href={`https://theciomogul.com/article/${lead.slug}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block space-y-3"
                  >
                    <div className="aspect-[16/10] overflow-hidden bg-paper border border-ink/10 shadow-sm">
                      <img
                        src={lead.featured_image}
                        alt={lead.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <h4 className="font-display text-lg font-bold text-ink leading-snug line-clamp-2 group-hover:text-primary transition-colors">
                      {lead.title}
                    </h4>
                  </a>

                  <div className="space-y-3 pt-2">
                    {rest.map((item) => (
                      <a
                        key={item.id}
                        href={`https://theciomogul.com/article/${item.slug}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group block bg-paper p-3.5 border border-ink/10 shadow-[0_2px_10px_-2px_rgba(17,19,21,0.06)] hover:border-ink hover:bg-ink hover:text-white transition-colors"
                      >
                        <p className="font-display text-sm font-bold leading-snug line-clamp-2">
                          {item.title}
                        </p>
                      </a>
                    ))}
                  </div>
                </div>

                <a
                  href={col.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-ink hover:text-primary transition-colors"
                >
                  More in {col.title}
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
