import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { WEDDING_DATA } from '../data/weddingData';
import {
  BrassDiya,
  CornerFloral,
  GaneshIllustration,
  GoldDivider,
  MangoToran,
} from './TraditionalMotifs';

export default function OpeningGate({ isOpen, onOpen }) {
  const [isOpening, setIsOpening] = useState(false);

  const handleOpenClick = () => {
    if (isOpening) return;
    setIsOpening(true);
    setTimeout(() => {
      onOpen();
    }, 950);
  };

  return (
    <AnimatePresence>
      {!isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="opening-invitation-title"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-ivory px-4 py-6"
        >
          {/* Traditional Ivory & Subtle Floral Paper Backdrop */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              backgroundImage:
                'radial-gradient(circle at 50% 25%, rgba(247, 217, 223, 0.55), transparent 58%), radial-gradient(circle at 15% 85%, rgba(200, 158, 68, 0.16), transparent 45%), radial-gradient(circle at 85% 85%, rgba(163, 36, 44, 0.1), transparent 45%)',
            }}
          />

          {/* Top Mango Leaf Toran */}
          <motion.div
            initial={{ y: -30, opacity: 0 }}
            animate={{ y: isOpening ? -40 : 0, opacity: isOpening ? 0 : 1 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="pointer-events-none absolute inset-x-0 top-0 z-20"
          >
            <MangoToran className="h-14 w-full md:h-16" />
          </motion.div>

          {/* Parting Royal Curtain Panels on Open */}
          <motion.div
            aria-hidden="true"
            animate={isOpening ? { x: '-100%' } : { x: 0 }}
            transition={{ duration: 0.9, ease: [0.7, 0, 0.2, 1] }}
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-1/2 border-r border-gold-400/50 bg-ivory/60 backdrop-blur-[1px]"
          />
          <motion.div
            aria-hidden="true"
            animate={isOpening ? { x: '100%' } : { x: 0 }}
            transition={{ duration: 0.9, ease: [0.7, 0, 0.2, 1] }}
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-1/2 border-l border-gold-400/50 bg-ivory/60 backdrop-blur-[1px]"
          />

          {/* Main Invitation Envelope Card */}
          <motion.div
            initial={{ scale: 0.94, opacity: 0, y: 20 }}
            animate={
              isOpening
                ? { scale: 1.06, opacity: 0, y: -24 }
                : { scale: 1, opacity: 1, y: 0 }
            }
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-20 w-full max-w-lg"
          >
            {/* Traditional Envelope Flap */}
            <div className="relative overflow-hidden rounded-2xl border-2 border-gold-500/70 bg-ivory-warm p-6 shadow-card sm:p-9">
              {/* Animated Envelope Triangular Top Fold */}
              <motion.div
                aria-hidden="true"
                initial={{ rotateX: 0 }}
                animate={isOpening ? { rotateX: 165, opacity: 0 } : { rotateX: 0, opacity: 1 }}
                transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformOrigin: 'top center' }}
                className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-blush-light/90 via-ivory-cream/70 to-transparent"
              >
                <svg
                  viewBox="0 0 400 100"
                  preserveAspectRatio="none"
                  className="h-full w-full opacity-75"
                >
                  <path
                    d="M0 0 L200 84 L400 0"
                    fill="none"
                    stroke="#C89E44"
                    strokeWidth="2"
                  />
                </svg>
              </motion.div>

              {/* Corner Floral Borders */}
              <CornerFloral className="pointer-events-none absolute left-2 top-2 h-12 w-12" />
              <CornerFloral className="pointer-events-none absolute right-2 top-2 h-12 w-12 rotate-90" />
              <CornerFloral className="pointer-events-none absolute bottom-2 left-2 h-12 w-12 -rotate-90" />
              <CornerFloral className="pointer-events-none absolute bottom-2 right-2 h-12 w-12 rotate-180" />

              <div className="relative flex flex-col items-center text-center">
                {/* Invocation */}
                <p className="text-sm font-semibold tracking-wide text-kumkum sm:text-base">
                  {WEDDING_DATA.opening.invocation}
                </p>

                {/* Animated Ganesha flanked by Brass Diyas */}
                <div className="mt-2 flex items-center justify-center gap-3 sm:gap-6">
                  <div className="hidden sm:block">
                    <BrassDiya className="h-16 w-12" />
                  </div>
                  <motion.div
                    animate={{ y: [0, -5, 0] }}
                    transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
                  >
                    <GaneshIllustration className="h-28 w-28 sm:h-32 sm:w-32" />
                  </motion.div>
                  <div className="hidden sm:block">
                    <BrassDiya className="h-16 w-12" />
                  </div>
                </div>

                {/* Title */}
                <p className="mt-1 text-xs font-medium text-gold-800 sm:text-sm">
                  {WEDDING_DATA.opening.subtitle}
                </p>
                <h1
                  id="opening-invitation-title"
                  className="mt-1 text-3xl font-bold leading-snug text-maroon-800 sm:text-4xl"
                >
                  {WEDDING_DATA.opening.title}
                </h1>

                <GoldDivider className="my-3 h-7 w-56" />

                <p className="text-base font-semibold text-maroon-700 sm:text-lg">
                  {WEDDING_DATA.bride.shortName} व {WEDDING_DATA.groom.shortName}
                </p>
                <p className="mt-1 text-sm text-gold-900">
                  {WEDDING_DATA.opening.dateLine}
                </p>

                <p className="mt-3 text-xs text-maroon-700/80 sm:text-sm">
                  {WEDDING_DATA.opening.promptText}
                </p>

                {/* Open Invitation Wax-Seal Gold Button */}
                <motion.button
                  type="button"
                  onClick={handleOpenClick}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="group relative mt-5 inline-flex items-center gap-2.5 overflow-hidden rounded-full border border-gold-300 bg-gradient-to-r from-maroon-800 via-kumkum to-maroon-800 px-8 py-3.5 text-base font-bold text-ivory shadow-gold transition-all hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-gold-500 focus:ring-offset-2 sm:text-lg"
                >
                  <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-gold-300/30 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                  <Sparkles className="h-5 w-5 text-gold-300" aria-hidden="true" />
                  <span>{WEDDING_DATA.opening.buttonText}</span>
                </motion.button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
