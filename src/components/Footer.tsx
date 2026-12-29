'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Mail } from 'lucide-react';
import { siteInfo } from '@/lib/cioData';

const EASE = [0.22, 1, 0.36, 1] as const;

const SECTIONS_LINKS = [
  { label: 'Home', href: '#top' },
  { label: 'Magazines', href: '#magazines' },
  { label: 'Articles', href: '#articles' },
  { label: 'Hall of Fame', href: '#hall-of-fame' },
  { label: 'Women Spotlight', href: '#women-spotlight' },
];

const NETWORK_LINKS = [
  { label: 'Press Releases', href: '#press-releases' },
  { label: 'Podcasts', href: '#podcasts' },
  { label: 'Client Testimonials', href: '#testimonials' },
  { label: 'Subscribe', href: '#newsletter' },
];

const QUICK_LINKS = [
  { label: 'All Magazines', href: 'https://theciomogul.com/magazines', external: true },
  { label: 'All Articles', href: 'https://theciomogul.com/articles', external: true },
  { label: 'Feature Now', href: siteInfo.whatsappUrl, external: true },
  { label: 'Privacy Policy', href: 'https://theciomogul.com/privacy-policy', external: true },
  { label: 'Terms of Service', href: 'https://theciomogul.com/terms-of-service', external: true },
];

export function Footer() {
  return (
    <footer
      id="footer"
      className="bg-obsidian text-white border-t border-white/10 overflow-x-clip"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Brand + CTA Row */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: EASE }}
          className="border-b border-white/10 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6"
        >
          <div>
            <a href="#top" className="inline-flex items-center">
              <img
                src="/CIO-Mogul-Typo-Black-Cropped.png"
                alt="CIO Mogul"
                className="h-7 w-auto brightness-0 invert"
              />
            </a>
            <p className="mt-2.5 text-[10px] font-bold uppercase tracking-[0.2em] text-goldLight">
              {siteInfo.tagline}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${siteInfo.contactEmail}`}
              className="inline-flex items-center gap-2 bg-charcoal border border-white/20 hover:border-gold px-4 py-2.5 text-xs text-white/90 transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-gold" />
              <span>{siteInfo.contactEmail}</span>
            </a>
            <a
              href={siteInfo.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center bg-gold hover:bg-goldHover text-obsidian px-5 py-2.5 text-[11px] font-extrabold uppercase tracking-[0.12em] transition-colors"
            >
              Feature Now
            </a>
          </div>
        </motion.div>

        {/* Middle 4-Column Directory: Crisp 2-col phone | 3-col tablet | 12-col laptop (unchanged) */}
        <div className="py-8 lg:py-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-12 gap-x-6 gap-y-8 lg:gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, delay: 0.04, ease: EASE }}
            className="col-span-2 sm:col-span-3 lg:col-span-5"
          >
            <h3 className="font-display text-[13px] font-bold text-white border-b border-white/15 pb-2.5 mb-4">
              About The CIO Mogul
            </h3>
            <p className="text-[12.5px] text-white/70 leading-relaxed max-w-sm">
              The CIO Mogul covers global business news, executive interviews, digital magazine
              editions, and global leadership honors.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {siteInfo.socials.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noreferrer"
                  className="bg-charcoal border border-white/15 hover:border-gold px-3 py-1.5 text-[10.5px] font-semibold text-white/85 hover:text-goldLight transition-colors"
                >
                  {social.name}
                </a>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, delay: 0.12, ease: EASE }}
            className="col-span-1 lg:col-span-2"
          >
            <h3 className="font-display text-[13px] font-bold text-white border-b border-white/15 pb-2.5 mb-4">
              Sections
            </h3>
            <ul className="space-y-2.5">
              {SECTIONS_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-[12px] text-white/70 hover:text-goldLight transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, delay: 0.2, ease: EASE }}
            className="col-span-1 lg:col-span-3"
          >
            <h3 className="font-display text-[13px] font-bold text-white border-b border-white/15 pb-2.5 mb-4">
              Network &amp; Media
            </h3>
            <ul className="space-y-2.5">
              {NETWORK_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-[12px] text-white/70 hover:text-goldLight transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, delay: 0.28, ease: EASE }}
            className="col-span-2 sm:col-span-1 lg:col-span-2"
          >
            <h3 className="font-display text-[13px] font-bold text-white border-b border-white/15 pb-2.5 mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5">
              {QUICK_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target={link.external ? '_blank' : undefined}
                    rel={link.external ? 'noreferrer' : undefined}
                    className="text-[12px] text-white/70 hover:text-goldLight transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Bottom Copyright Rail */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, delay: 0.22, ease: EASE }}
          className="border-t border-white/10 py-5 flex flex-wrap items-center justify-between gap-4 text-[10.5px] uppercase tracking-[0.1em] text-white/55"
        >
          <p>© 2026 THE CIO MOGUL (theciomogul.com). ALL RIGHTS RESERVED.</p>
        </motion.div>
      </div>
    </footer>
  );
}
