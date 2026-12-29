import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { WEDDING_DATA } from '../data/weddingData';
import { CornerFloral, GoldDivider } from './TraditionalMotifs';

export default function InvitationMessage({ onShowerAkshata }) {
  return (
    <section id="invitation" className="relative py-12 sm:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7 }}
          className="paper-texture border-zari relative overflow-hidden rounded-3xl px-5 py-10 text-center sm:px-12 sm:py-14"
        >
          <CornerFloral className="pointer-events-none absolute left-2 top-2 h-14 w-14 opacity-80" />
          <CornerFloral className="pointer-events-none absolute right-2 top-2 h-14 w-14 rotate-90 opacity-80" />
          <CornerFloral className="pointer-events-none absolute bottom-2 left-2 h-14 w-14 -rotate-90 opacity-80" />
          <CornerFloral className="pointer-events-none absolute bottom-2 right-2 h-14 w-14 rotate-180 opacity-80" />

          {/* Four Traditional Invocations from Page 3 */}
          <div className="grid gap-1.5 text-xs font-semibold text-kumkum sm:grid-cols-2 sm:text-sm">
            {WEDDING_DATA.invocations.map((inv) => (
              <p key={inv}>{inv}</p>
            ))}
          </div>

          <p className="mt-5 text-base font-bold text-maroon-800 sm:text-lg">
            {WEDDING_DATA.salutation}
          </p>

          <GoldDivider className="my-4 h-7 w-56" />

          {/* Couple names summary inside formal Patrika */}
          <div className="space-y-1.5 text-maroon-900">
            <p className="text-2xl font-bold text-maroon-800 sm:text-3xl">
              {WEDDING_DATA.bride.fullName}
            </p>
            <p className="text-xs font-medium text-gold-900 sm:text-sm">
              {WEDDING_DATA.bride.grandparents} व {WEDDING_DATA.bride.parents} ({WEDDING_DATA.bride.residence})
            </p>

            <p className="py-1 font-calligraphy text-xl font-bold text-kumkum">आणि</p>

            <p className="text-2xl font-bold text-maroon-800 sm:text-3xl">
              {WEDDING_DATA.groom.fullName}
            </p>
            <p className="text-xs font-medium text-gold-900 sm:text-sm">
              {WEDDING_DATA.groom.grandparents} व {WEDDING_DATA.groom.parents} ({WEDDING_DATA.groom.residence})
            </p>
          </div>

          <p className="mt-4 inline-block rounded-full border border-kumkum/30 bg-blush-light px-5 py-1.5 text-lg font-bold text-kumkum">
            यांचा शुभविवाह
          </p>

          {/* Original Page 3 Invitation Text */}
          <div className="mx-auto mt-6 max-w-2xl space-y-3 text-base leading-relaxed text-maroon-900 sm:text-lg">
            {WEDDING_DATA.originalMessage.bodyLines.map((line, i) => (
              <p key={i}>{line}</p>
            ))}
          </div>

          {/* Swarajya / Emotional Quote from Page 3 */}
          <blockquote className="mx-auto mt-6 max-w-2xl rounded-2xl border border-gold-400/70 bg-maroon-800 px-5 py-4 text-sm font-medium leading-relaxed text-ivory shadow-sm sm:text-base">
            “{WEDDING_DATA.originalMessage.blessingQuote}”
          </blockquote>

          {/* Interactive Akshata Button */}
          <div className="mt-7 flex flex-col items-center">
            <button
              type="button"
              onClick={onShowerAkshata}
              className="inline-flex items-center gap-2 rounded-full border border-gold-300 bg-gradient-to-r from-gold-700 via-gold-500 to-gold-700 px-7 py-3 text-sm font-bold text-maroon-950 shadow-gold transition-transform hover:scale-[1.03] active:scale-95 focus:outline-none focus:ring-2 focus:ring-kumkum sm:text-base"
            >
              <Sparkles className="h-5 w-5 text-maroon-900" aria-hidden="true" />
              <span>{WEDDING_DATA.originalMessage.akshataButton}</span>
            </button>
            <p className="mt-2 text-xs text-gold-900">
              {WEDDING_DATA.originalMessage.akshataHint}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
