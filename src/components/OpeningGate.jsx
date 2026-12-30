import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { WEDDING_DATA } from '../data/weddingData';
import GanpatiFrame from './GanpatiFrame';
import flowerGarlandsImg from '../assets/photos/flower-garlands-real.jpg';

/**
 * शाही पारंपरिक विवाह लिफाफा (3D Envelope Flap Opening Transition)
 * PDF नक्कल न करता आकर्षक आणि वास्तववादी लिफाफा आवरण व उघडण्याची प्रक्रिया
 */
export default function OpeningGate({ isOpen, onOpenStart, onOpen }) {
  const [stage, setStage] = useState('sealed'); // 'sealed' | 'flap-open' | 'letter-rise'

  const handleOpenClick = () => {
    if (stage !== 'sealed') return;
    onOpenStart?.();
    setStage('flap-open');
    setTimeout(() => {
      setStage('letter-rise');
    }, 380);
    setTimeout(() => {
      onOpen();
    }, 1050);
  };

  const isFlapOpen = stage === 'flap-open' || stage === 'letter-rise';
  const isLetterRising = stage === 'letter-rise';

  return (
    <AnimatePresence>
      {!isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="opening-invitation-title"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-[radial-gradient(circle_at_50%_18%,#540E15_0%,#39070D_62%,#220306_100%)] px-3 py-6 sm:px-6"
        >
          {/* Subtle top floral garland photography ribbon */}
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-x-0 top-0 h-12 overflow-hidden border-b border-[#B89347]/50 opacity-85 sm:h-14"
          >
            <div
              className="h-full w-full bg-repeat-x bg-center"
              style={{
                backgroundImage: `url(${flowerGarlandsImg})`,
                backgroundSize: 'auto 180%',
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#260408]/35 to-[#39070D]/45" />
          </div>

          {/* 3D Royal Wedding Envelope Container */}
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.97 }}
            animate={
              isLetterRising
                ? { opacity: 0, y: -24, scale: 1.03 }
                : { opacity: 1, y: 0, scale: 1 }
            }
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            style={{ perspective: '1200px' }}
            className="relative z-20 my-auto w-full max-w-xl"
          >
            {/* Inner Invitation Card Sliding Up Out of Envelope */}
            <motion.div
              aria-hidden="true"
              initial={{ y: 0, opacity: 0 }}
              animate={
                isLetterRising
                  ? { y: -72, opacity: 1 }
                  : isFlapOpen
                    ? { y: -18, opacity: 0.95 }
                    : { y: 0, opacity: 0 }
              }
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-none absolute inset-x-4 top-3 z-10 rounded-t-xl border border-[#B89347] bg-[#FFFDF8] px-6 py-8 text-center shadow-2xl"
            >
              <p className="font-marathi text-sm font-bold text-[#73161D]">
                {WEDDING_DATA.invocations[0]}
              </p>
              <p className="mt-1 font-marathi text-lg font-bold text-[#540E15]">
                {WEDDING_DATA.meta.coupleHashtag} · {WEDDING_DATA.meta.subtitle}
              </p>
            </motion.div>

            {/* Main Envelope Body */}
            <div className="relative overflow-hidden rounded-2xl border border-[#B89347]/80 bg-gradient-to-b from-[#FFFDF8] via-[#FAF5E8] to-[#EFE4CE] shadow-[0_28px_70px_-14px_rgba(12,1,3,0.78),inset_0_1px_0_rgba(255,255,255,0.95)]">
              {/* Realistic Top Triangular Envelope Flap (3D Flip) */}
              <motion.div
                aria-hidden="true"
                initial={{ rotateX: 0 }}
                animate={isFlapOpen ? { rotateX: -170 } : { rotateX: 0 }}
                transition={{ duration: 0.65, ease: [0.4, 0, 0.2, 1] }}
                style={{
                  transformOrigin: 'top center',
                  transformStyle: 'preserve-3d',
                  clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
                }}
                className="pointer-events-none absolute inset-x-0 top-0 z-20 h-28 bg-gradient-to-b from-[#F3EAD7] via-[#FAF5E8] to-[#E9DBC0] shadow-md sm:h-32"
              >
                <svg
                  viewBox="0 0 400 100"
                  preserveAspectRatio="none"
                  className="h-full w-full"
                >
                  <path
                    d="M0 0 L200 98 L400 0"
                    fill="none"
                    stroke="#B89347"
                    strokeWidth="2"
                  />
                </svg>
              </motion.div>

              {/* Envelope Side & Bottom Pocket Folds (Subtle Tactile Depth) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#E6D6B8]/40 to-transparent"
              />

              {/* Front Cover Content (Clean, Prestigious, Uncluttered) */}
              <div className="relative z-30 flex flex-col items-center px-5 pb-8 pt-7 text-center sm:px-10 sm:pb-10 sm:pt-9">
                {/* 1. Primary Auspicious Blessing */}
                <p className="font-marathi text-xs font-bold tracking-widest text-[#73161D] sm:text-sm">
                  {WEDDING_DATA.invocations[0]}
                </p>

                {/* 2. Exact Uploaded Ganpati Bappa Photograph */}
                <div className="mt-4">
                  <GanpatiFrame sizeClass="w-36 sm:w-44" />
                </div>

                {/* 3. Grand Envelope Title */}
                <p className="mt-5 font-marathi text-xs font-semibold tracking-wider text-[#8E6B27] sm:text-sm">
                  सस्नेह निमंत्रण
                </p>
                <h1
                  id="opening-invitation-title"
                  className="mt-1 font-marathi text-2xl font-bold tracking-wide text-[#540E15] sm:text-4xl"
                >
                  मोहिते भोसले शुभविवाह
                </h1>

                {/* Subtle Hairline Divider */}
                <div
                  aria-hidden="true"
                  className="my-3 flex w-full max-w-[220px] items-center justify-center gap-2.5"
                >
                  <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#B89347]" />
                  <span className="h-1.5 w-1.5 rotate-45 border border-[#B89347] bg-[#8E1F27]" />
                  <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#B89347]" />
                </div>

                {/* 4 & 5. Couple Names */}
                <p className="font-marathi text-lg font-bold text-[#3D080E] sm:text-2xl">
                  {WEDDING_DATA.bride.shortName}{' '}
                  <span className="text-sm font-semibold text-[#8E1F27] sm:text-base">
                    आणि
                  </span>{' '}
                  {WEDDING_DATA.groom.shortName}
                </p>

                {/* 6, 7 & 8. Clean Wedding Date, Time & Place Line */}
                <p className="mt-2 font-marathiSans text-xs font-medium text-[#540E15]/90 sm:text-sm">
                  {WEDDING_DATA.dateAndTime.fullDate} · {WEDDING_DATA.dateAndTime.muhuratShort}
                </p>
                <p className="mt-0.5 font-marathiSans text-[11px] text-[#75561C] sm:text-xs">
                  {WEDDING_DATA.venue.name}, कोरेगाव, जि. सातारा
                </p>

                {/* 9. Wax-Seal Inspired Envelope Open Button */}
                <motion.button
                  type="button"
                  onClick={handleOpenClick}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="mt-6 inline-flex items-center justify-center gap-2 rounded-full border border-[#DEC58B] bg-gradient-to-b from-[#6B141D] to-[#46090F] px-8 py-3.5 font-marathiSans text-sm font-bold tracking-wide text-[#FFFDF8] shadow-[0_10px_26px_-8px_rgba(38,4,8,0.65),inset_0_1px_0_rgba(222,197,139,0.3)] transition-all hover:from-[#7D1924] hover:to-[#540E15] focus:outline-none focus:ring-2 focus:ring-[#B89347] focus:ring-offset-2 sm:text-base"
                >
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
