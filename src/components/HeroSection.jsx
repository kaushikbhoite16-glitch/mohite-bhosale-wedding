import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, ChevronDown, Clock, MapPin } from 'lucide-react';
import { WEDDING_DATA } from '../data/weddingData';
import {
  BrassDiya,
  GoldDivider,
  KalashIllustration,
  MangoToran,
  PeacockFeather,
} from './TraditionalMotifs';

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-b from-ivory via-blush-light/40 to-ivory pb-16 pt-16 sm:pb-24 sm:pt-20"
    >
      {/* Top Toran */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-10">
        <MangoToran className="h-12 w-full sm:h-16" />
      </div>

      {/* Subtle Ambient Mandala Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-24 -translate-x-1/2 opacity-[0.07]"
      >
        <svg viewBox="0 0 400 400" className="h-[460px] w-[460px] animate-spin-slow sm:h-[620px] sm:w-[620px]">
          <circle cx="200" cy="200" r="185" fill="none" stroke="#72131B" strokeWidth="2" strokeDasharray="8 6" />
          <circle cx="200" cy="200" r="150" fill="none" stroke="#C89E44" strokeWidth="2" />
          <circle cx="200" cy="200" r="110" fill="none" stroke="#A3242C" strokeWidth="1.5" strokeDasharray="4 6" />
        </svg>
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-4 pt-6 sm:px-6 lg:px-8">
        {/* Top Auspicious Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="flex flex-col items-center text-center"
        >
          <div className="flex items-center gap-3">
            <KalashIllustration className="h-10 w-10 sm:h-12 sm:w-12" />
            <span className="rounded-full border border-gold-400/70 bg-ivory-warm/90 px-4 py-1 text-xs font-semibold text-kumkum shadow-sm sm:text-sm">
              {WEDDING_DATA.invocations[0]}
            </span>
            <PeacockFeather className="h-10 w-10 sm:h-12 sm:w-12" />
          </div>
        </motion.div>

        {/* Hero Grid: Invitation Text & Arch Photo Frame */}
        <div className="mt-8 grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left / Center Text Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.12 }}
            className="flex flex-col items-center text-center lg:col-span-7"
          >
            <p className="text-base font-semibold tracking-wide text-gold-800 sm:text-lg">
              {WEDDING_DATA.meta.coupleHashtag}
            </p>

            <h1 className="mt-2 font-calligraphy text-3xl font-bold text-maroon-800 sm:text-4xl">
              {WEDDING_DATA.meta.subtitle}
            </h1>

            <GoldDivider className="my-4 h-7 w-60" />

            {/* Bride & Groom Names */}
            <div className="space-y-2">
              <p className="text-3xl font-bold leading-tight text-maroon-900 sm:text-4xl lg:text-[2.65rem]">
                <span className="text-gold-foil">{WEDDING_DATA.bride.shortName}</span>{' '}
                <span className="text-xl font-semibold text-kumkum sm:text-2xl">
                  {WEDDING_DATA.bride.petName}
                </span>
              </p>

              <p className="font-calligraphy text-xl font-bold text-kumkum sm:text-2xl">
                आणि
              </p>

              <p className="text-3xl font-bold leading-tight text-maroon-900 sm:text-4xl lg:text-[2.65rem]">
                <span className="text-gold-foil">{WEDDING_DATA.groom.shortName}</span>{' '}
                <span className="text-xl font-semibold text-kumkum sm:text-2xl">
                  {WEDDING_DATA.groom.petName}
                </span>
              </p>
            </div>

            <p className="mt-5 max-w-xl text-sm leading-relaxed text-maroon-700 sm:text-base">
              {WEDDING_DATA.hero.welcomeLine}
            </p>

            {/* Date, Muhurat & Venue Pill Strip */}
            <div className="mt-6 w-full max-w-xl rounded-2xl border border-gold-400/60 bg-ivory-warm/95 p-4 shadow-card sm:p-5">
              <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm font-semibold text-maroon-800 sm:text-base">
                <span className="inline-flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-kumkum" aria-hidden="true" />
                  {WEDDING_DATA.dateAndTime.fullDate}
                </span>
                <span className="inline-flex items-center gap-2">
                  <Clock className="h-4 w-4 text-kumkum" aria-hidden="true" />
                  {WEDDING_DATA.meta.muhuratBadge}
                </span>
              </div>
              <div className="mt-2.5 flex items-center justify-center gap-2 border-t border-gold-300/60 pt-2.5 text-xs font-medium text-gold-900 sm:text-sm">
                <MapPin className="h-4 w-4 shrink-0 text-kumkum" aria-hidden="true" />
                <span>
                  {WEDDING_DATA.venue.name}, कोरेगाव, ता. कोरेगाव, जि. सातारा
                </span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Ornate Decorative Arch Photo Frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.22 }}
            className="relative mx-auto w-full max-w-sm lg:col-span-5"
          >
            {/* Diyas flanking bottom on larger screens */}
            <div className="pointer-events-none absolute -bottom-3 -left-6 z-20 hidden sm:block">
              <BrassDiya className="h-20 w-14" />
            </div>
            <div className="pointer-events-none absolute -bottom-3 -right-6 z-20 hidden sm:block">
              <BrassDiya className="h-20 w-14" />
            </div>

            <div className="relative rounded-t-full rounded-b-3xl border-2 border-gold-500 bg-gradient-to-b from-maroon-800 to-maroon-950 p-3 shadow-card">
              <div className="overflow-hidden rounded-t-full rounded-b-2xl border border-gold-300/70">
                <img
                  src={WEDDING_DATA.hero.image}
                  alt={WEDDING_DATA.hero.imageAlt}
                  className="aspect-[4/5] w-full object-cover"
                />
              </div>
            </div>
          </motion.div>
        </div>

        {/* Scroll Cue */}
        <div className="mt-10 flex justify-center">
          <a
            href="#muhurat"
            className="inline-flex flex-col items-center gap-1 text-xs font-semibold text-gold-900 transition-colors hover:text-kumkum sm:text-sm"
          >
            <span>{WEDDING_DATA.hero.scrollHint}</span>
            <ChevronDown className="h-5 w-5 animate-bounce" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
