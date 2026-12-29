'use client';

import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { ChevronDown, Menu, Search, X } from 'lucide-react';
import { allArticles, allMagazines, featuredMagazines } from '@/lib/cioData';

const NAV_LINKS = [
  { label: 'Home', href: '#top', active: true },
  { label: 'Magazines', href: '#magazines', hasMenu: true },
  { label: 'Articles', href: '#articles' },
  { label: 'Hall of Fame', href: '#hall-of-fame' },
  { label: 'Women Spotlight', href: '#women-spotlight' },
  { label: 'Podcasts', href: '#podcasts' },
  { label: 'Partners & Vendors', href: '#partners-vendors', highlight: true },
  { label: 'Press', href: '#press-releases' },
  { label: 'Contact', href: '#footer' },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  const quickMagazines = useMemo(
    () => (featuredMagazines.length >= 4 ? featuredMagazines : allMagazines).slice(0, 4),
    []
  );

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return {
        magazines: allMagazines.slice(0, 3),
        articles: allArticles.slice(0, 3),
      };
    }
    return {
      magazines: allMagazines
        .filter((m) => m.title.toLowerCase().includes(q) || m.category.toLowerCase().includes(q))
        .slice(0, 4),
      articles: allArticles
        .filter((a) => a.title.toLowerCase().includes(q) || a.category.toLowerCase().includes(q))
        .slice(0, 4),
    };
  }, [query]);

  return (
    <>
      {/* Row 1: Search | Logo | Subscribe — scrolls away on desktop, sticky on mobile */}
      <div
        id="top"
        className="sticky top-0 lg:static z-50 lg:z-40 bg-[#0B1A2E] text-white border-b border-white/15"
      >
        <div className="max-w-[1280px] mx-auto px-3 sm:px-6 lg:px-8 h-14 sm:h-16 lg:h-[76px] flex items-center justify-between lg:grid lg:grid-cols-3 gap-2 sm:gap-4">
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              className="lg:hidden inline-flex items-center justify-center w-9 h-9 border border-white/20 bg-obsidian/50 text-white hover:border-gold shrink-0"
              aria-label="Toggle menu"
            >
              {menuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search"
              className="inline-flex items-center gap-2 bg-obsidian/55 hover:bg-obsidian border border-white/20 px-2.5 sm:px-4 lg:px-5 h-9 lg:h-auto lg:py-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-white/95 hover:border-gold transition-colors shrink-0"
            >
              <Search className="w-3.5 h-3.5 text-gold" />
              <span className="hidden sm:inline">Search</span>
            </button>
          </div>

          <div className="flex justify-center min-w-0 px-1">
            <a href="#top" className="inline-flex items-center" aria-label="The CIO Mogul Home">
              <img
                src="/CIO-Mogul-Typo-Black-Cropped.png"
                alt="CIO Mogul"
                className="h-6 sm:h-8 lg:h-9 w-auto brightness-0 invert"
              />
            </a>
          </div>

          <div className="flex justify-end shrink-0">
            <a
              href="#newsletter"
              className="inline-flex items-center justify-center bg-gold hover:bg-goldHover text-obsidian px-3 sm:px-5 lg:px-7 h-9 lg:h-auto lg:py-2.5 text-[10px] sm:text-[11px] font-extrabold uppercase tracking-[0.12em] sm:tracking-[0.14em] transition-colors whitespace-nowrap"
            >
              Subscribe
            </a>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="lg:hidden bg-charcoal border-t border-white/10 overflow-hidden"
            >
              <div className="px-4 py-4 flex flex-col divide-y divide-white/10">
                {NAV_LINKS.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className={`py-3 text-[13px] font-semibold ${
                      item.highlight
                        ? 'text-goldLight'
                        : item.active
                          ? 'text-gold'
                          : 'text-white/90 hover:text-goldLight'
                    }`}
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Row 2: ONLY this Nav Rail stays pinned on scroll (desktop) */}
      <nav
        className="hidden lg:block sticky top-0 z-50 bg-[#0C1016] text-white border-b border-white/10 shadow-[0_6px_20px_rgba(0,0,0,0.28)]"
        onMouseLeave={() => setMegaOpen(false)}
        aria-label="Primary navigation"
      >
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 h-[48px] flex items-center justify-center">
            {NAV_LINKS.map((item, idx) => {
              const prev = NAV_LINKS[idx - 1];
              const showDivider = idx > 0 && !item.highlight && !prev?.highlight;

              return (
                <React.Fragment key={item.label}>
                  {showDivider && (
                    <span
                      aria-hidden="true"
                      className="w-[1px] h-3.5 bg-white/15 shrink-0"
                    />
                  )}

                  {item.highlight ? (
                    <a
                      href={item.href}
                      className="inline-flex items-center h-full px-6 bg-wine hover:bg-crimson/85 border-x border-crimson/50 text-[12px] font-semibold text-goldLight hover:text-white tracking-wide transition-colors whitespace-nowrap"
                    >
                      {item.label}
                    </a>
                  ) : item.hasMenu ? (
                    <div
                      className="relative h-full flex items-center"
                      onMouseEnter={() => setMegaOpen(true)}
                    >
                      <a
                        href={item.href}
                        className="inline-flex items-center gap-1.5 h-full px-5 text-[12px] font-medium text-white/85 hover:text-goldLight transition-colors whitespace-nowrap"
                      >
                        <span>{item.label}</span>
                        <ChevronDown className="w-3 h-3 opacity-80" />
                      </a>
                    </div>
                  ) : (
                    <a
                      href={item.href}
                      className={`inline-flex items-center h-full px-5 text-[12px] tracking-wide transition-colors whitespace-nowrap ${
                        item.active
                          ? 'text-gold font-semibold border-b-2 border-gold'
                          : 'text-white/85 font-medium hover:text-goldLight border-b-2 border-transparent'
                      }`}
                    >
                      {item.label}
                    </a>
                  )}
                </React.Fragment>
              );
            })}
          </div>

          {/* Subtle Framer Motion gold scroll-progress hairline */}
          <motion.div
            aria-hidden="true"
            style={{ scaleX: smoothProgress }}
            className="absolute bottom-0 left-0 right-0 h-[2px] bg-gold origin-left pointer-events-none"
          />

          {/* Mega Menu for Magazines */}
          <AnimatePresence>
            {megaOpen && (
              <motion.div
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="absolute left-0 right-0 top-full bg-charcoal border-t border-white/10 border-b-2 border-gold shadow-xl z-50"
              >
                <div className="max-w-[1280px] mx-auto px-8 py-6">
                  <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-5">
                    <span className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-goldLight">
                      Latest Magazine Editions
                    </span>
                    <a
                      href="https://theciomogul.com/magazines"
                      target="_blank"
                      rel="noreferrer"
                      className="text-[11px] font-bold uppercase tracking-[0.1em] text-white/80 hover:text-goldLight"
                    >
                      View All Editions »
                    </a>
                  </div>
                  <div className="grid grid-cols-4 gap-5">
                    {quickMagazines.map((mag) => (
                      <a
                        key={mag.id}
                        href={`https://theciomogul.com/magazine/${mag.slug}`}
                        target="_blank"
                        rel="noreferrer"
                        onClick={() => setMegaOpen(false)}
                        className="flex gap-3 bg-obsidian border border-white/10 hover:border-gold p-2.5 transition-colors group"
                      >
                        <div className="w-14 aspect-[3/4] shrink-0 overflow-hidden bg-navy">
                          <img
                            src={mag.thumbnail_url || mag.cover_image}
                            alt={mag.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                        </div>
                        <div className="min-w-0 flex flex-col justify-between">
                          <p className="font-display text-[12px] font-semibold text-white leading-snug line-clamp-3 group-hover:text-goldLight">
                            {mag.title}
                          </p>
                          <span className="text-[10px] font-bold uppercase tracking-[0.08em] text-gold">
                            Read Issue →
                          </span>
                        </div>
                      </a>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </nav>

      {/* Search Modal */}
      {searchOpen && (
        <div
          className="fixed inset-0 z-[70] bg-obsidian/80 flex items-start justify-center pt-16 sm:pt-24 px-4"
          onClick={() => setSearchOpen(false)}
        >
          <div
            className="w-full max-w-2xl bg-ivoryBg text-ink border-2 border-obsidian shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 px-5 py-4 bg-obsidian text-white border-b-2 border-gold">
              <Search className="w-4 h-4 text-goldLight shrink-0" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search magazines, articles, leaders..."
                className="w-full bg-transparent text-sm text-white placeholder:text-white/50 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="w-8 h-8 flex items-center justify-center border border-white/20 hover:border-gold text-white"
                aria-label="Close search"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div
              data-lenis-prevent
              className="p-5 max-h-[65vh] overflow-y-auto space-y-6"
            >
              <div>
                <h4 className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-crimson border-b border-borderLight pb-2 mb-3">
                  Magazines ({searchResults.magazines.length})
                </h4>
                {searchResults.magazines.length === 0 ? (
                  <p className="text-xs text-muted">No matching magazines found.</p>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {searchResults.magazines.map((m) => (
                      <a
                        key={m.id}
                        href={`https://theciomogul.com/magazine/${m.slug}`}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-3 bg-white border border-borderLight hover:border-obsidian p-2 transition-colors"
                      >
                        <img
                          src={m.thumbnail_url || m.cover_image}
                          alt={m.title}
                          className="w-11 h-14 object-cover shrink-0 bg-stoneBg"
                        />
                        <span className="font-display text-xs font-bold text-ink line-clamp-2">
                          {m.title}
                        </span>
                      </a>
                    ))}
                  </div>
                )}
              </div>

              <div>
                <h4 className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-navy border-b border-borderLight pb-2 mb-3">
                  Articles ({searchResults.articles.length})
                </h4>
                {searchResults.articles.length === 0 ? (
                  <p className="text-xs text-muted">No matching articles found.</p>
                ) : (
                  <div className="space-y-2.5">
                    {searchResults.articles.map((a) => (
                      <a
                        key={a.id}
                        href={`https://theciomogul.com/articles/${a.slug}`}
                        target="_blank"
                        rel="noreferrer"
                        className="block bg-white border border-borderLight hover:border-obsidian px-3.5 py-2.5 transition-colors"
                      >
                        <p className="font-display text-xs font-bold text-ink line-clamp-1">
                          {a.title}
                        </p>
                        <p className="text-[11px] text-muted mt-0.5 line-clamp-1">{a.excerpt}</p>
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
