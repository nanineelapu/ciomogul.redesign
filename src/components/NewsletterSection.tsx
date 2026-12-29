'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Check } from 'lucide-react';

const EASE = [0.22, 1, 0.36, 1] as const;

export function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
    setEmail('');
  };

  return (
    <section
      id="newsletter"
      className="relative bg-obsidian py-10 sm:py-12 lg:py-16 text-white scroll-mt-16 overflow-x-clip"
    >
      {/* Animated gold top rule expanding outward from center */}
      <motion.span
        aria-hidden="true"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.75, ease: EASE }}
        className="absolute top-0 left-0 right-0 h-[2px] bg-gold origin-center"
      />

      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, ease: EASE }}
          className="font-display text-2xl sm:text-[32px] font-extrabold text-white tracking-tight"
        >
          Subscribe to The CIO Mogul
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, delay: 0.08, ease: EASE }}
          className="mt-3 text-xs sm:text-sm text-white/75 max-w-md mx-auto leading-relaxed"
        >
          Receive the latest digital magazine editions, leadership stories, technology insights,
          and executive updates straight to your inbox.
        </motion.p>

        {submitted ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3, ease: EASE }}
            className="mt-7 max-w-lg mx-auto bg-charcoal border border-gold px-5 py-4 flex items-center justify-center gap-2.5 text-sm text-goldLight font-semibold"
          >
            <Check className="w-4 h-4 shrink-0" />
            <span>Thank you for subscribing to The CIO Mogul.</span>
          </motion.div>
        ) : (
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55, delay: 0.16, ease: EASE }}
            className="mt-7 max-w-lg mx-auto flex flex-col sm:flex-row border border-gold bg-charcoal"
          >
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              aria-label="Email address"
              className="flex-1 bg-charcoal px-4 py-3.5 text-sm text-white placeholder:text-white/50 focus:outline-none"
            />
            <button
              type="submit"
              className="bg-gold hover:bg-goldHover text-obsidian px-6 py-3.5 text-[11px] font-extrabold uppercase tracking-[0.14em] inline-flex items-center justify-center gap-2 transition-colors shrink-0"
            >
              Subscribe
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </motion.form>
        )}
      </div>
    </section>
  );
}
