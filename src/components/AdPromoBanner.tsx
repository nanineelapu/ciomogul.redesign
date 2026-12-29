import React from 'react';
import { ArrowRight } from 'lucide-react';
import { siteInfo } from '@/lib/cioData';

interface AdPromoBannerProps {
 variant?: 'feature' | 'partner';
}

export function AdPromoBanner({ variant = 'feature' }: AdPromoBannerProps) {
 const isFeature = variant === 'feature';

 return (
 <section
 aria-label={isFeature ? 'Featured Placement' : 'Partner Spotlight'}
 className="w-full bg-paper py-6 border-b border-line"
 >
 <div className="max-w-[1380px] mx-auto px-4 sm:px-6">
 <a
 href={isFeature ? siteInfo.whatsappUrl : '#partners-vendors'}
 target={isFeature ? '_blank' : undefined}
 rel={isFeature ? 'noopener noreferrer' : undefined}
 className={`group flex flex-col md:flex-row items-center justify-between gap-6 px-6 sm:px-10 py-6 border border-line border-b-2 transition-colors ${
 isFeature
 ? 'bg-alabaster hover:border-accent'
 : 'bg-sandTint hover:border-warm'
 }`}
 >
 {/* Left Brand Slot */}
 <div className="flex items-center gap-6 flex-shrink-0">
 <img
 src="/CIO-Mogul-Typo-Black-Cropped.png"
 alt="The CIO Mogul"
 className="h-6 sm:h-7 w-auto object-contain"
 />
 <span className="hidden md:block h-10 w-px bg-lineStrong" aria-hidden="true" />
 </div>

 {/* Center Editorial Message */}
 <div className="flex-1 text-center md:text-left space-y-1 min-w-0">
 <h3 className="font-display text-lg sm:text-xl lg:text-2xl font-extrabold text-ink leading-tight tracking-tight group-hover:text-accent transition-colors">
 {isFeature
 ? 'Feature Your Executive Story in Our Next Global Edition'
 : 'Partner With The CIO Mogul — Reach C-Suite Tech Leaders Worldwide'}
 </h3>
 <p className="text-xs sm:text-sm text-slateText leading-relaxed">
 {isFeature
 ? 'Showcase your company vision, leadership interviews, and flagship innovations across our magazine & web network.'
 : 'Promote enterprise platforms, cloud & AI solutions, events, and thought leadership directly to decision makers.'}
 </p>
 </div>

 {/* Right Action Button */}
 <span
 className={`inline-flex items-center gap-2 px-6 py-3 text-xs font-bold uppercase tracking-wider text-paper flex-shrink-0 transition-colors ${
 isFeature
 ? 'bg-accent group-hover:bg-warm'
 : 'bg-warm group-hover:bg-accent'
 }`}
 >
 {isFeature ? 'Get Featured' : 'Partner With Us'}
 <ArrowRight className="w-4 h-4" />
 </span>
 </a>
 </div>
 </section>
 );
}
