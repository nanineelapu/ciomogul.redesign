'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { frontPageNews, homeStats } from '@/lib/cioData';

const SLIDES = frontPageNews.slice(0, 4);

type CountryCode =
  | 'US'
  | 'UK'
  | 'SE'
  | 'DE'
  | 'FR'
  | 'SA'
  | 'AE'
  | 'ZA'
  | 'IN'
  | 'CN'
  | 'SG'
  | 'JP'
  | 'AU';

interface GlobeHub {
  id: CountryCode;
  name: string;
  // Exact pixel coords matching /earth-night-hero.jpg in 1600x900 SVG space
  x: number;
  y: number;
  // Optional offset for the crisp flag badge (leader line connects automatically)
  badgeDx?: number;
  badgeDy?: number;
  showBadge?: boolean;
  slideIndex?: number;
}

const HUBS: GlobeHub[] = [
  // Origin hub in the Americas (now clearly visible!)
  { id: 'US', name: 'USA', x: 342, y: 318, badgeDx: 10, badgeDy: 56, showBadge: true, slideIndex: 0 },
  // Visible unobstructed European, MEA, African & APAC hubs
  { id: 'SE', name: 'Sweden', x: 865, y: 185, badgeDx: 0, badgeDy: -52, showBadge: true },
  { id: 'UK', name: 'UK', x: 785, y: 256, badgeDx: -64, badgeDy: -34, showBadge: true, slideIndex: 2 },
  { id: 'DE', name: 'Germany', x: 848, y: 266, badgeDx: 72, badgeDy: -42, showBadge: true },
  { id: 'FR', name: 'France', x: 800, y: 298, badgeDx: -72, badgeDy: 34, showBadge: true },
  { id: 'SA', name: 'Saudi Arabia', x: 970, y: 432, badgeDx: -78, badgeDy: 48, showBadge: true },
  { id: 'AE', name: 'UAE', x: 1020, y: 420, badgeDx: 18, badgeDy: -58, showBadge: true },
  { id: 'ZA', name: 'South Africa', x: 892, y: 694, badgeDx: 0, badgeDy: 56, showBadge: true },
  { id: 'IN', name: 'India', x: 1138, y: 444, badgeDx: -4, badgeDy: 68, showBadge: true, slideIndex: 1 },
  { id: 'CN', name: 'China', x: 1320, y: 368, badgeDx: -20, badgeDy: -64, showBadge: true },
  { id: 'SG', name: 'Singapore', x: 1270, y: 540, badgeDx: -8, badgeDy: 62, showBadge: true },
  { id: 'JP', name: 'Japan', x: 1418, y: 334, badgeDx: 44, badgeDy: -56, showBadge: true, slideIndex: 3 },
  { id: 'AU', name: 'Australia', x: 1445, y: 718, badgeDx: -28, badgeDy: -62, showBadge: true },
];

const ARCS: [CountryCode, CountryCode][] = [
  ['US', 'UK'],
  ['US', 'FR'],
  ['US', 'ZA'],
  ['UK', 'SE'],
  ['UK', 'DE'],
  ['UK', 'AE'],
  ['FR', 'SA'],
  ['DE', 'IN'],
  ['AE', 'IN'],
  ['AE', 'ZA'],
  ['SA', 'ZA'],
  ['IN', 'CN'],
  ['IN', 'SG'],
  ['CN', 'JP'],
  ['SG', 'AU'],
  ['JP', 'AU'],
];

const SLIDE_ACTIVE_HUB: CountryCode[] = ['US', 'IN', 'UK', 'JP'];

function buildArc(a: GlobeHub, b: GlobeHub): string {
  const mx = (a.x + b.x) / 2;
  const dist = Math.hypot(b.x - a.x, b.y - a.y);
  const my = (a.y + b.y) / 2 - Math.min(130, dist * 0.24);
  return `M ${a.x} ${a.y} Q ${mx.toFixed(1)} ${my.toFixed(1)} ${b.x} ${b.y}`;
}

function SvgFlag({ code, x, y }: { code: CountryCode; x: number; y: number }) {
  const w = 18;
  const h = 12;
  return (
    <g transform={`translate(${x}, ${y})`}>
      <rect width={w} height={h} fill="#FFFFFF" />
      {code === 'US' && (
        <>
          <rect width={w} height={2} y={0} fill="#B22234" />
          <rect width={w} height={2} y={4} fill="#B22234" />
          <rect width={w} height={2} y={8} fill="#B22234" />
          <rect width={8} height={6.5} fill="#3C3B6E" />
        </>
      )}
      {code === 'UK' && (
        <>
          <rect width={w} height={h} fill="#012169" />
          <path d="M0 0 L18 12 M18 0 L0 12" stroke="#FFFFFF" strokeWidth="2.2" />
          <path d="M0 0 L18 12 M18 0 L0 12" stroke="#C8102E" strokeWidth="1" />
          <rect x={7} width={4} height={h} fill="#FFFFFF" />
          <rect y={4} width={w} height={4} fill="#FFFFFF" />
          <rect x={7.8} width={2.4} height={h} fill="#C8102E" />
          <rect y={4.8} width={w} height={2.4} fill="#C8102E" />
        </>
      )}
      {code === 'SE' && (
        <>
          <rect width={w} height={h} fill="#006AA7" />
          <rect x={5} width={2.6} height={h} fill="#FECC00" />
          <rect y={4.7} width={w} height={2.6} fill="#FECC00" />
        </>
      )}
      {code === 'DE' && (
        <>
          <rect width={w} height={4} y={0} fill="#000000" />
          <rect width={w} height={4} y={4} fill="#DD0000" />
          <rect width={w} height={4} y={8} fill="#FFCE00" />
        </>
      )}
      {code === 'FR' && (
        <>
          <rect width={6} height={h} x={0} fill="#002395" />
          <rect width={6} height={h} x={6} fill="#FFFFFF" />
          <rect width={6} height={h} x={12} fill="#ED2939" />
        </>
      )}
      {code === 'SA' && (
        <>
          <rect width={w} height={h} fill="#006C35" />
          <rect x={4} y={4.5} width={10} height={1.4} fill="#FFFFFF" />
          <rect x={5} y={7.5} width={8} height={1} fill="#FFFFFF" />
        </>
      )}
      {code === 'AE' && (
        <>
          <rect width={w} height={4} y={0} fill="#00732F" />
          <rect width={w} height={4} y={4} fill="#FFFFFF" />
          <rect width={w} height={4} y={8} fill="#000000" />
          <rect width={4.5} height={h} x={0} fill="#FF0000" />
        </>
      )}
      {code === 'ZA' && (
        <>
          <rect width={w} height={6} y={0} fill="#E03C31" />
          <rect width={w} height={6} y={6} fill="#001489" />
          <path d="M0 0 L8 6 L0 12" fill="#000000" stroke="#FFB81C" strokeWidth="1.2" />
          <path d="M0 0 L8 6 L18 6 M0 12 L8 6" fill="none" stroke="#007749" strokeWidth="2.4" />
        </>
      )}
      {code === 'IN' && (
        <>
          <rect width={w} height={4} y={0} fill="#FF9933" />
          <rect width={w} height={4} y={4} fill="#FFFFFF" />
          <rect width={w} height={4} y={8} fill="#138808" />
          <circle cx={9} cy={6} r={1.6} fill="none" stroke="#000080" strokeWidth="0.7" />
        </>
      )}
      {code === 'CN' && (
        <>
          <rect width={w} height={h} fill="#DE2910" />
          <circle cx={4.2} cy={4} r={1.7} fill="#FFDE00" />
          <circle cx={7.2} cy={2.4} r={0.5} fill="#FFDE00" />
          <circle cx={8} cy={4} r={0.5} fill="#FFDE00" />
          <circle cx={7.2} cy={5.6} r={0.5} fill="#FFDE00" />
        </>
      )}
      {code === 'SG' && (
        <>
          <rect width={w} height={6} y={0} fill="#EF3340" />
          <rect width={w} height={6} y={6} fill="#FFFFFF" />
          <circle cx={4.5} cy={3} r={1.8} fill="#FFFFFF" />
          <circle cx={5.1} cy={3} r={1.5} fill="#EF3340" />
        </>
      )}
      {code === 'JP' && (
        <>
          <rect width={w} height={h} fill="#FFFFFF" />
          <circle cx={9} cy={6} r={3.1} fill="#BC002D" />
        </>
      )}
      {code === 'AU' && (
        <>
          <rect width={w} height={h} fill="#00008B" />
          <rect width={8} height={6} fill="#012169" />
          <path d="M0 0 L8 6 M8 0 L0 6" stroke="#FFFFFF" strokeWidth="1" />
          <rect x={3.2} width={1.6} height={6} fill="#C8102E" />
          <rect y={2.2} width={8} height={1.6} fill="#C8102E" />
          <circle cx={13.5} cy={4.5} r={0.8} fill="#FFFFFF" />
          <circle cx={15} cy={7.5} r={0.8} fill="#FFFFFF" />
          <circle cx={12.5} cy={9} r={0.9} fill="#FFFFFF" />
        </>
      )}
      <rect width={w} height={h} fill="none" stroke="rgba(255,255,255,0.28)" strokeWidth="0.6" />
    </g>
  );
}

export function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [hoveredHub, setHoveredHub] = useState<CountryCode | null>(null);

  useEffect(() => {
    if (SLIDES.length <= 1) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % SLIDES.length);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  const hubById = useMemo(() => {
    const map = new Map<CountryCode, GlobeHub>();
    for (const h of HUBS) map.set(h.id, h);
    return map;
  }, []);

  if (SLIDES.length === 0) return null;

  const activeHubCode = hoveredHub || SLIDE_ACTIVE_HUB[activeIndex % SLIDE_ACTIVE_HUB.length];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % SLIDES.length);
  };

  return (
    <section
      aria-label="Global night-Earth network hero with featured story carousel"
      className="relative w-full h-auto lg:h-[590px] flex flex-col lg:block overflow-hidden bg-[#050912] border-b-2 border-gold"
    >
      {/* Mobile/Tablet: Stacked clean uncropped globe above card | Desktop (lg+): Unchanged right 72% masked layer */}
      <motion.div
        initial={{ scale: 1.01 }}
        animate={{ scale: [1.01, 1.03, 1.01] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
        className="relative w-full aspect-[16/9] max-h-[260px] sm:max-h-[360px] lg:max-h-none lg:aspect-auto lg:absolute lg:inset-y-0 lg:right-0 lg:w-[72%] lg:h-full overflow-hidden lg:[mask-image:linear-gradient(to_right,transparent_0%,rgba(0,0,0,0.45)_8%,#000_18%,#000_100%)] lg:[-webkit-mask-image:linear-gradient(to_right,transparent_0%,rgba(0,0,0,0.45)_8%,#000_18%,#000_100%)]"
      >
        <svg
          viewBox="120 0 1480 900"
          preserveAspectRatio="xMidYMid slice"
          className="w-full h-full block select-none"
        >
          <defs>
            <filter id="arcGlow" x="-40%" y="-40%" width="180%" height="180%">
              <feGaussianBlur stdDeviation="2.8" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <filter id="nodeGlow" x="-120%" y="-120%" width="340%" height="340%">
              <feGaussianBlur stdDeviation="5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <linearGradient id="leftHeroFade" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#050912" stopOpacity="0.88" />
              <stop offset="8%" stopColor="#050912" stopOpacity="0.22" />
              <stop offset="16%" stopColor="#050912" stopOpacity="0" />
              <stop offset="100%" stopColor="#050912" stopOpacity="0.05" />
            </linearGradient>
            <linearGradient id="edgeVignette" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#050912" stopOpacity="0.45" />
              <stop offset="18%" stopColor="#050912" stopOpacity="0" />
              <stop offset="82%" stopColor="#050912" stopOpacity="0" />
              <stop offset="100%" stopColor="#050912" stopOpacity="0.65" />
            </linearGradient>
          </defs>

          <image
            href="/earth-night-hero.jpg"
            x="0"
            y="0"
            width="1600"
            height="900"
            preserveAspectRatio="xMidYMid slice"
          />

          <rect x="0" y="0" width="1600" height="900" fill="url(#leftHeroFade)" />
          <rect x="0" y="0" width="1600" height="900" fill="url(#edgeVignette)" />

          {/* Glowing flight / editorial network arcs + travelling light sparks */}
          <g fill="none">
            {ARCS.map(([fromCode, toCode]) => {
              const from = hubById.get(fromCode);
              const to = hubById.get(toCode);
              if (!from || !to) return null;
              const d = buildArc(from, to);
              const isActive = fromCode === activeHubCode || toCode === activeHubCode;
              return (
                <g key={`${fromCode}-${toCode}`}>
                  <path
                    d={d}
                    stroke={isActive ? '#E8CC82' : '#7EC8FF'}
                    strokeWidth={isActive ? '2.2' : '1.25'}
                    strokeOpacity={isActive ? '0.92' : '0.48'}
                    filter={isActive ? 'url(#arcGlow)' : undefined}
                  />
                  {isActive && (
                    <circle r="3.2" fill="#FFFDF5" filter="url(#nodeGlow)">
                      <animateMotion path={d} dur="3.2s" repeatCount="indefinite" />
                    </circle>
                  )}
                </g>
              );
            })}
          </g>

          {/* Glowing city nodes */}
          <g>
            {HUBS.map((hub) => {
              const isActive = hub.id === activeHubCode;
              return (
                <g key={`node-${hub.id}`}>
                  {isActive && (
                    <rect
                      x={hub.x - 10}
                      y={hub.y - 10}
                      width="20"
                      height="20"
                      fill="none"
                      stroke="#E8CC82"
                      strokeWidth="1.6"
                      transform={`rotate(45 ${hub.x} ${hub.y})`}
                      filter="url(#nodeGlow)"
                    >
                      <animate
                        attributeName="opacity"
                        values="1;0.2;1"
                        dur="2s"
                        repeatCount="indefinite"
                      />
                    </rect>
                  )}
                  <circle
                    cx={hub.x}
                    cy={hub.y}
                    r={isActive ? 5.2 : 3.8}
                    fill={isActive ? '#FFF3C4' : '#E8CC82'}
                    stroke="#050912"
                    strokeWidth="1.2"
                    filter="url(#nodeGlow)"
                  />
                </g>
              );
            })}
          </g>

          {/* Interactive Country Flag Badges */}
          <g className="hidden sm:inline">
            {HUBS.filter((h) => h.showBadge).map((hub) => {
              const bx = hub.x + (hub.badgeDx || 0);
              const by = hub.y + (hub.badgeDy || -44);
              const isActive = hub.id === activeHubCode;
              const charWidth = 7.4;
              const pillW = Math.max(76, 36 + hub.name.length * charWidth);
              const pillH = 26;

              return (
                <g
                  key={`badge-${hub.id}`}
                  className="cursor-pointer"
                  onMouseEnter={() => setHoveredHub(hub.id)}
                  onMouseLeave={() => setHoveredHub(null)}
                  onClick={() => {
                    if (typeof hub.slideIndex === 'number') {
                      setActiveIndex(hub.slideIndex);
                    }
                  }}
                >
                  <line
                    x1={hub.x}
                    y1={hub.y}
                    x2={bx}
                    y2={by}
                    stroke={isActive ? '#E8CC82' : 'rgba(255,255,255,0.45)'}
                    strokeWidth={isActive ? '1.4' : '0.9'}
                    strokeDasharray={isActive ? undefined : '2 2'}
                  />

                  <g transform={`translate(${bx - pillW / 2}, ${by - pillH / 2})`}>
                    <rect
                      width={pillW}
                      height={pillH}
                      fill={isActive ? '#122640' : '#08111F'}
                      fillOpacity="0.92"
                      stroke={isActive ? '#E8CC82' : 'rgba(255,255,255,0.28)'}
                      strokeWidth={isActive ? '1.5' : '1'}
                    />
                    <SvgFlag code={hub.id} x={7} y={7} />
                    <text
                      x={31}
                      y={17}
                      fill={isActive ? '#E8CC82' : '#FFFFFF'}
                      fontSize="11.5"
                      fontWeight="700"
                      letterSpacing="0.5"
                      fontFamily="var(--font-plus-jakarta), Plus Jakarta Sans, sans-serif"
                    >
                      {hub.name}
                    </text>
                  </g>
                </g>
              );
            })}
          </g>
        </svg>
      </motion.div>

      {/* Top-Right Compact Global Readership Stamp */}
      <div className="flex items-center absolute top-3 right-3 sm:top-4 sm:right-5 lg:top-5 lg:right-10 z-20">
        <span className="text-[9px] sm:text-[10px] font-extrabold uppercase tracking-[0.14em] sm:tracking-[0.16em] text-white/90">
          Global Network · {homeStats.countries}+ Countries
        </span>
      </div>

      {/* Foreground Carousel: Full-width stacked on mobile/tablet | Unchanged left lane on desktop (lg+) */}
      <div className="relative z-20 h-auto lg:h-full w-full px-4 sm:px-6 lg:pl-6 py-5 sm:py-6 lg:py-0 flex flex-col justify-center items-center lg:items-start">
        <div className="w-full max-w-[540px] lg:max-w-[444px] bg-[#08111F]/88 backdrop-blur-md border border-white/15 shadow-[0_30px_85px_rgba(0,0,0,0.88)] overflow-hidden">
          <div
            className="flex transition-transform duration-700 ease-out"
            style={{ transform: `translateX(-${activeIndex * 100}%)` }}
          >
            {SLIDES.map((slide, idx) => (
              <div key={slide.id} className="w-full shrink-0 flex flex-col">
                <div className="relative h-36 sm:h-40 overflow-hidden bg-obsidian">
                  <img
                    src={slide.featured_image}
                    alt={slide.title}
                    className="w-full h-full object-cover object-top"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#08111F] via-[#08111F]/25 to-transparent" />
                  <div className="absolute bottom-2.5 left-4 right-4 flex items-center justify-between gap-2">
                    <span className="bg-crimson text-white px-2.5 py-0.5 text-[9px] font-extrabold uppercase tracking-[0.14em]">
                      {slide.category}
                    </span>
                    <span className="text-[10px] font-bold tracking-[0.14em] text-white/80 tabular-nums">
                      0{idx + 1} / 0{SLIDES.length}
                    </span>
                  </div>
                </div>

                <div className="p-4 sm:p-5">
                  <h1 className="font-display text-lg sm:text-[21px] font-bold text-white leading-[1.24] tracking-tight line-clamp-2">
                    {slide.title}
                  </h1>
                  <p className="mt-2 text-xs sm:text-[12.5px] text-white/75 leading-relaxed line-clamp-2">
                    {slide.excerpt}
                  </p>

                  <div className="mt-4 pt-3 border-t border-white/15 flex flex-wrap items-center justify-between gap-3">
                    <a
                      href={`https://theciomogul.com/articles/${slide.slug}`}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 bg-gold hover:bg-goldLight text-obsidian px-5 py-2 text-[10px] font-extrabold uppercase tracking-[0.14em] transition-colors"
                    >
                      Read More
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                    <span className="text-[9.5px] font-semibold uppercase tracking-[0.1em] text-white/60">
                      {slide.author}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Sleek Docked Arrow Controls + Progress Indicators */}
        <div className="mt-4 w-full max-w-[540px] lg:max-w-[444px] flex items-center justify-between lg:justify-start gap-4">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous story"
              className="w-9 h-9 bg-[#08111F]/90 border border-white/25 hover:border-gold hover:bg-gold hover:text-obsidian text-goldLight flex items-center justify-center transition-colors shadow-lg"
            >
              <ArrowLeft className="w-4 h-4" strokeWidth={2} />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next story"
              className="w-9 h-9 bg-[#08111F]/90 border border-white/25 hover:border-gold hover:bg-gold hover:text-obsidian text-goldLight flex items-center justify-center transition-colors shadow-lg"
            >
              <ArrowRight className="w-4 h-4" strokeWidth={2} />
            </button>
          </div>

          <div className="flex items-center gap-2">
            {SLIDES.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Go to story ${idx + 1}`}
                className={`h-1.5 transition-all ${
                  idx === activeIndex
                    ? 'w-9 bg-gold'
                    : 'w-5 bg-white/35 hover:bg-white/75'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
