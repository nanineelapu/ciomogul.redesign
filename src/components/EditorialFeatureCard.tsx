import React from 'react';
import { ArrowRight } from 'lucide-react';
import type { ArticleItem } from '@/lib/cioData';

interface AccentPalette {
  topLeft: string;
  topRight: string;
  bottomBar: string;
  quads: [string, string, string, string];
}

const CATEGORY_ACCENTS: Record<string, AccentPalette> = {
  Technology: {
    topLeft: 'bg-navy',
    topRight: 'bg-tealAccent',
    bottomBar: 'bg-gold',
    quads: ['bg-[#EDF2F7]', 'bg-[#E9F3F2]', 'bg-[#F5EFE1]', 'bg-[#F2F0EC]'],
  },
  Innovation: {
    topLeft: 'bg-crimson',
    topRight: 'bg-gold',
    bottomBar: 'bg-navy',
    quads: ['bg-[#F6ECEF]', 'bg-[#F7F1E2]', 'bg-[#EDF1F6]', 'bg-[#F2F0EC]'],
  },
  Leadership: {
    topLeft: 'bg-gold',
    topRight: 'bg-crimson',
    bottomBar: 'bg-obsidian',
    quads: ['bg-[#F7F1E2]', 'bg-[#F5EAEE]', 'bg-[#F2F0EC]', 'bg-[#EFECE6]'],
  },
  'Press Release': {
    topLeft: 'bg-tealAccent',
    topRight: 'bg-navy',
    bottomBar: 'bg-crimson',
    quads: ['bg-[#E8F2F1]', 'bg-[#ECF0F5]', 'bg-[#F5ECEE]', 'bg-[#F2F0EC]'],
  },
  'Special Edition': {
    topLeft: 'bg-wine',
    topRight: 'bg-gold',
    bottomBar: 'bg-tealAccent',
    quads: ['bg-[#F3E9EC]', 'bg-[#F7F0E0]', 'bg-[#EAF3F2]', 'bg-[#F2F0EC]'],
  },
};

const FALLBACK_LIST: AccentPalette[] = [
  CATEGORY_ACCENTS.Leadership,
  CATEGORY_ACCENTS.Innovation,
  CATEGORY_ACCENTS.Technology,
  CATEGORY_ACCENTS['Press Release'],
];

interface EditorialFeatureCardProps {
  article: ArticleItem;
  index?: number;
}

export function EditorialFeatureCard({ article, index = 0 }: EditorialFeatureCardProps) {
  const accent =
    CATEGORY_ACCENTS[article.category] || FALLBACK_LIST[index % FALLBACK_LIST.length];

  return (
    <a
      href={`https://theciomogul.com/articles/${article.slug}`}
      target="_blank"
      rel="noreferrer"
      className="bg-white border border-borderLight hover:border-obsidian flex flex-col h-full transition-colors group"
    >
      {/* Top Signature L-Bracket Split Graphic Plate */}
      <div className="relative bg-white overflow-hidden">
        {/* Top-left L-bracket */}
        <span
          aria-hidden="true"
          className={`absolute top-0 left-0 w-10 h-2 ${accent.topLeft} z-10`}
        />
        <span
          aria-hidden="true"
          className={`absolute top-0 left-0 w-2 h-16 ${accent.topLeft} z-10`}
        />
        {/* Top-right vertical bar */}
        <span
          aria-hidden="true"
          className={`absolute top-0 right-0 w-2 h-14 ${accent.topRight} z-10`}
        />

        <div className="grid grid-cols-12 gap-2.5 p-3 pt-4 pb-2.5">
          {/* Left portrait / feature image */}
          <div className="col-span-5 aspect-[4/5] overflow-hidden bg-stoneBg relative">
            <img
              src={article.featured_image}
              alt={article.title}
              className="w-full h-full object-cover object-top group-hover:scale-[1.04] transition-transform duration-300"
            />
          </div>

          {/* Right micro wordmark + 2x2 tinted quadrant overlay */}
          <div className="col-span-7 flex flex-col min-w-0">
            <div className="flex justify-center mb-2">
              <img
                src="/CIO-Mogul-Typo-Black-Cropped.png"
                alt="CIO Mogul"
                className="h-3.5 w-auto opacity-90"
              />
            </div>

            <div className="relative flex-1 min-h-[120px] flex flex-col items-center justify-center p-2.5 text-center overflow-hidden">
              <div
                aria-hidden="true"
                className="absolute inset-0 grid grid-cols-2 grid-rows-2"
              >
                <div className={accent.quads[0]} />
                <div className={accent.quads[1]} />
                <div className={accent.quads[2]} />
                <div className={accent.quads[3]} />
              </div>

              <div className="relative z-10 flex flex-col items-center">
                <p className="font-display text-[11px] font-bold text-ink leading-[1.32] line-clamp-3">
                  {article.title}
                </p>
                <span aria-hidden="true" className="w-8 h-[1px] bg-obsidian/30 my-2" />
                <span className="text-[10px] font-medium text-muted line-clamp-1">
                  {article.author}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom solid accent bar */}
        <div className={`h-2.5 w-full ${accent.bottomBar}`} />
      </div>

      {/* Lower Content Block */}
      <div className="p-5 flex-1 flex flex-col">
        <h3 className="font-display text-[15px] font-bold text-ink leading-[1.4] line-clamp-2 group-hover:text-crimson transition-colors">
          {article.title}
        </h3>
        <p className="mt-2.5 text-[12.5px] text-muted leading-relaxed line-clamp-3">
          {article.excerpt}
        </p>
        <div className="mt-auto pt-4">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-[0.08em] text-crimson group-hover:text-obsidian transition-colors">
            Read More
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
          </span>
        </div>
      </div>
    </a>
  );
}
