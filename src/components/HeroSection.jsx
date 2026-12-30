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
      className="relative overflow-hidden bg-gradient-to-b from-ivory via-blush-light/30 to-ivory pb-16 pt-16 sm:pb-24 sm:pt-20"
    >
      {/* Top Toran */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-10">
        <MangoToran className="h-12 w-full sm:h-14" />
      </div>

      {/* Calm Static Architectural Concentric Hairlines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-24 -translate-x-1/2 opacity-[0.06]"
      >
        <svg viewBox="0 0 400 400" className="h-[460px] w-[460px] sm:h-[600px] sm:w-[600px]">
          <circle cx="200" cy="200" r="185" fill="none" stroke="#540E15" strokeWidth="1.5" strokeDasharray="6 6" />
          <circle cx="200" cy="200" r="148" fill="none" stroke="#B89347" strokeWidth="1.5" />
          <circle cx="200" cy="200" r="110" fill="none" stroke="#8E1F27" strokeWidth="1" strokeDasharray="3 5" />
        </svg>
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-4 pt-6 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65 }}
          className="flex flex-col items-center text-center"
        >
          <div className="flex items-center gap-3">
            <KalashIllustration className="h-10 w-10 sm:h-11 sm:w-11" />
            <span className="rounded-full border border-gold-500/60 bg-ivory-warm px-4 py-1 text-xs font-semibold text-kumkum shadow-sm sm:text-sm">
              {WEDDING_DATA.invocations[0]}
            </span>
            <PeacockFeather className="h-10 w-10 sm:h-11 sm:w-11" />
          </div>
        </motion.div>

        <div className="mt-8 grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="flex flex-col items-center text-center lg:col-span-7"
          >
            <p className="text-base font-semibold tracking-wide text-gold-800 sm:text-lg">
              {WEDDING_DATA.meta.coupleHashtag}
            </p>

            <h1 className="mt-2 font-calligraphy text-3xl font-bold text-maroon-800 sm:text-4xl">
              {WEDDING_DATA.meta.subtitle}
            </h1>

            <GoldDivider className="my-4 h-7 w-60" />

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

            <div className="pbr-card mt-6 w-full max-w-xl rounded-2xl p-4 sm:p-5">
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
              <div className="mt-2.5 flex items-center justify-center gap-2 border-t border-gold-400/40 pt-2.5 text-xs font-medium text-gold-900 sm:text-sm">
                <MapPin className="h-4 w-4 shrink-0 text-kumkum" aria-hidden="true" />
                <span>
                  {WEDDING_DATA.venue.name}, कोरेगाव, ता. कोरेगाव, जि. सातारा
                </span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.18 }}
            className="relative mx-auto w-full max-w-sm lg:col-span-5"
          >
            <div className="pointer-events-none absolute -bottom-2 -left-4 z-20 hidden sm:block">
              <BrassDiya className="h-14 w-14" />
            </div>
            <div className="pointer-events-none absolute -bottom-2 -right-4 z-20 hidden sm:block">
              <BrassDiya className="h-14 w-14" />
            </div>

            <div className="relative rounded-t-full rounded-b-3xl border border-gold-500/85 bg-gradient-to-b from-maroon-800 to-maroon-950 p-2.5 shadow-card">
              <div className="relative overflow-hidden rounded-t-full rounded-b-2xl border border-gold-300/60">
                <img
                  src={WEDDING_DATA.hero.image}
                  alt={WEDDING_DATA.hero.imageAlt}
                  className="aspect-[4/5] w-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#260408]/90 via-[#260408]/20 to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 px-4 pb-5 pt-10 text-center">
                  <p className="font-marathi text-base font-bold text-[#EDE0BA] sm:text-lg">
                    {WEDDING_DATA.bride.shortName} व {WEDDING_DATA.groom.shortName}
                  </p>
                  <p className="mt-0.5 font-marathiSans text-xs text-[#EED7DA]/90">
                    {WEDDING_DATA.dateAndTime.fullDate}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="mt-10 flex justify-center">
          <a
            href="#muhurat"
            className="inline-flex flex-col items-center gap-1 text-xs font-semibold text-gold-900 transition-colors hover:text-kumkum sm:text-sm"
          >
            <span>{WEDDING_DATA.hero.scrollHint}</span>
            <ChevronDown className="h-4 w-4 transition-transform hover:translate-y-0.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
