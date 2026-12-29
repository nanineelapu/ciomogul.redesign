import React from 'react';
import { ArrowRight, Building2, Cpu, Megaphone, ShieldCheck } from 'lucide-react';
import { featuredBrands, siteInfo } from '@/lib/cioData';

const PARTNER_TRACKS = [
  {
    title: 'Cloud & AI Vendors',
    description:
      'Present cloud infrastructure, AI platforms, automation, and security solutions to global C-suite leaders.',
    icon: Cpu,
  },
  {
    title: 'Enterprise Partners',
    description:
      'Collaborate on co-branded industry reports, digital transformation stories, and executive roundtables.',
    icon: Building2,
  },
  {
    title: 'Advisory & Consulting',
    description:
      'Feature boardroom strategy columns, leadership interviews, and market analysis across our readership.',
    icon: ShieldCheck,
  },
  {
    title: 'Media & Event Sponsors',
    description:
      'Promote summits, launches, and brand visibility through magazine editions, press wires, and banners.',
    icon: Megaphone,
  },
];

export function PartnersAndVendorsSection() {
  return (
    <section
      id="partners-vendors"
      className="bg-navy py-12 lg:py-14 text-white scroll-mt-24"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b-2 border-gold pb-3 mb-7">
          <h2 className="font-display text-2xl sm:text-[28px] font-extrabold text-white tracking-tight">
            Partners &amp; Vendors
          </h2>
          <a
            href={siteInfo.whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 bg-gold hover:bg-goldHover text-obsidian px-4 py-2 text-[10.5px] font-extrabold uppercase tracking-[0.12em] transition-colors"
          >
            Become a Partner
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* 4 Track Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {PARTNER_TRACKS.map((track) => {
            const Icon = track.icon;
            return (
              <a
                key={track.title}
                href={siteInfo.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="bg-obsidian border border-white/15 hover:border-gold p-5 flex flex-col transition-colors group"
              >
                <div className="w-9 h-9 bg-charcoal border border-white/15 flex items-center justify-center text-gold mb-4">
                  <Icon className="w-4 h-4" />
                </div>
                <h3 className="font-display text-[15px] font-bold text-white leading-snug group-hover:text-goldLight transition-colors">
                  {track.title}
                </h3>
                <p className="mt-2.5 text-[12px] text-white/70 leading-relaxed">
                  {track.description}
                </p>
                <div className="mt-auto pt-5 flex items-center justify-between text-[10.5px] font-extrabold uppercase tracking-[0.12em] text-goldLight">
                  <span>Inquire Now</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </a>
            );
          })}
        </div>

        {/* 6 Featured Brand Logo Cards */}
        {featuredBrands.length > 0 && (
          <div className="mt-7 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {featuredBrands.slice(0, 6).map((brand) => (
              <a
                key={brand.id}
                href={brand.link_url !== '#' ? brand.link_url : 'https://theciomogul.com'}
                target="_blank"
                rel="noreferrer"
                className="bg-white border border-white/20 hover:border-gold px-3 py-4 flex flex-col items-center justify-between gap-2.5 h-[108px] transition-colors"
              >
                <div className="h-10 flex items-center justify-center w-full">
                  <img
                    src={brand.logo_url}
                    alt={brand.name}
                    className="max-h-9 max-w-[100px] w-auto object-contain"
                  />
                </div>
                <span className="text-[10.5px] font-bold text-ink text-center leading-tight line-clamp-1">
                  {brand.name}
                </span>
              </a>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
