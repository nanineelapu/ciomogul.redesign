import React from 'react';
import { homeStats } from '@/lib/cioData';

const METRICS = [
  {
    value: `${homeStats.readers.toLocaleString('en-US')}+`,
    label: 'Total Readers',
  },
  {
    value: `${homeStats.visitors.toLocaleString('en-US')}+`,
    label: 'Total Visitors',
  },
  {
    value: `${homeStats.clients.toLocaleString('en-US')}+`,
    label: 'Enterprise Clients',
  },
  {
    value: `${homeStats.countries.toLocaleString('en-US')}+`,
    label: 'Countries Reached',
  },
];

export function GlobalReachSection() {
  return (
    <section
      id="global-reach"
      aria-label="Global Reach and Impact"
      className="bg-transparent py-8 sm:py-10 lg:py-12"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-10 items-center">
          {/* Left Editorial Intro */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-2.5 mb-2">
              <span aria-hidden="true" className="w-6 h-[1.5px] bg-crimson" />
              <span className="text-[10px] sm:text-[10.5px] font-extrabold uppercase tracking-[0.18em] text-muted">
                Verified Footprint
              </span>
            </div>

            <h2 className="font-display text-xl sm:text-2xl lg:text-[28px] font-extrabold text-ink tracking-tight leading-[1.2]">
              Global Reach &amp; <span className="italic text-crimson font-bold">Impact</span>
            </h2>

            <p className="mt-2 text-xs sm:text-[12.5px] text-muted leading-relaxed max-w-sm">
              Verified executive readership spanning enterprise technology, healthcare, and
              global C-suite leadership.
            </p>
          </div>

          {/* Right 4-Cell Bordered Metrics Grid (2x2 on mobile/small tablet, 1x4 on md+) */}
          <div className="lg:col-span-8">
            <div className="grid grid-cols-2 md:grid-cols-4 border border-borderLight bg-transparent md:divide-x divide-borderLight">
              {METRICS.map((metric, idx) => (
                <div
                  key={metric.label}
                  className={`px-4 py-4 sm:px-5 sm:py-6 lg:py-7 flex flex-col justify-center ${
                    idx % 2 === 1 ? 'border-l border-borderLight md:border-l-0' : ''
                  } ${idx >= 2 ? 'border-t border-borderLight md:border-t-0' : ''}`}
                >
                  <p className="font-display text-xl sm:text-2xl lg:text-[26px] font-extrabold text-ink tracking-tight leading-none">
                    {metric.value}
                  </p>
                  <p className="mt-1.5 sm:mt-2 text-[9.5px] sm:text-[10px] font-bold uppercase tracking-[0.12em] sm:tracking-[0.14em] text-muted">
                    {metric.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
