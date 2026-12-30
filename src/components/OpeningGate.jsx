import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { WEDDING_DATA } from '../data/weddingData';
import GanpatiFrame from './GanpatiFrame';
import cornerFloralOriginal from '../assets/images/corner-floral-original.png';

export default function OpeningGate({ isOpen, onOpenStart, onOpen }) {
  const [isOpening, setIsOpening] = useState(false);

  const handleOpenClick = () => {
    if (isOpening) return;
    setIsOpening(true);
    onOpenStart?.();
    setTimeout(() => {
      onOpen();
    }, 800);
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
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-50 overflow-y-auto bg-[radial-gradient(circle_at_50%_20%,#540E15_0%,#39070D_62%,#240407_100%)] px-3 py-4 sm:flex sm:items-center sm:justify-center sm:px-6 sm:py-8"
        >
          {/* Parting Royal Burgundy Panels on Open */}
          <motion.div
            aria-hidden="true"
            animate={isOpening ? { x: '-100%' } : { x: 0 }}
            transition={{ duration: 0.78, ease: [0.7, 0, 0.2, 1] }}
            className="pointer-events-none fixed inset-y-0 left-0 z-10 w-1/2 border-r border-[#B89347]/20 bg-[#3D080E]/50"
          />
          <motion.div
            aria-hidden="true"
            animate={isOpening ? { x: '100%' } : { x: 0 }}
            transition={{ duration: 0.78, ease: [0.7, 0, 0.2, 1] }}
            className="pointer-events-none fixed inset-y-0 right-0 z-10 w-1/2 border-l border-[#B89347]/20 bg-[#3D080E]/50"
          />

          {/* Luxury Ivory Stationery Card */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={
              isOpening
                ? { scale: 1.02, opacity: 0, y: -12 }
                : { scale: 1, opacity: 1, y: 0 }
            }
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-20 mx-auto my-auto w-full max-w-2xl"
          >
            {/* Outer Archival Ivory Surface with Controlled Specular Rim */}
            <div className="relative rounded-xl border border-[#B89347]/80 bg-[#FFFDF8] p-2.5 shadow-[0_2px_8px_rgba(0,0,0,0.22),0_28px_64px_-16px_rgba(12,1,3,0.72),inset_0_1px_0_rgba(255,255,255,0.9)] sm:p-3.5">
              {/* Inner Hairline Maroon & Champagne Gold Border */}
              <div className="relative rounded-lg border border-[#6B141D]/55 bg-gradient-to-b from-[#FFFDF8] via-[#FAF5E8]/85 to-[#FFFDF8] px-4 pb-6 pt-5 sm:px-10 sm:pb-8 sm:pt-7">
                {/* Original PDF Corner Floral Motifs (Subtle Opacity) */}
                <img
                  src={cornerFloralOriginal}
                  alt=""
                  aria-hidden="true"
                  className="pointer-events-none absolute left-2 top-2 h-11 w-11 object-contain opacity-75 sm:left-3 sm:top-3 sm:h-14 sm:w-14"
                />
                <img
                  src={cornerFloralOriginal}
                  alt=""
                  aria-hidden="true"
                  className="pointer-events-none absolute right-2 top-2 h-11 w-11 -scale-x-100 object-contain opacity-75 sm:right-3 sm:top-3 sm:h-14 sm:w-14"
                />
                <img
                  src={cornerFloralOriginal}
                  alt=""
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-2 left-2 h-11 w-11 -scale-y-100 object-contain opacity-75 sm:bottom-3 sm:left-3 sm:h-14 sm:w-14"
                />
                <img
                  src={cornerFloralOriginal}
                  alt=""
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-2 right-2 h-11 w-11 -scale-x-100 -scale-y-100 object-contain opacity-75 sm:bottom-3 sm:right-3 sm:h-14 sm:w-14"
                />

                <div className="relative flex flex-col items-center text-center">
                  {/* 1. Primary Auspicious Heading + Original PDF Invocations */}
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.55, delay: 0.08 }}
                    className="px-8 sm:px-12"
                  >
                    <p className="font-marathi text-sm font-bold tracking-wide text-[#73161D] sm:text-base">
                      {WEDDING_DATA.opening.invocations[0]}
                    </p>
                    <div className="mt-1 flex flex-wrap items-center justify-center gap-x-3 gap-y-0.5 font-marathiSans text-[11px] font-medium text-[#6B141D]/85 sm:text-xs">
                      {WEDDING_DATA.opening.invocations.slice(1).map((inv) => (
                        <span key={inv}>{inv}</span>
                      ))}
                    </div>
                  </motion.div>

                  {/* 2. Exact Uploaded Ganpati Bappa Photograph */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.75, delay: 0.16 }}
                    className="mt-4"
                  >
                    <GanpatiFrame sizeClass="w-36 sm:w-44" />
                  </motion.div>

                  {/* 3–8. Main Heading, Couple, Date, Time, Venue & Original PDF Wording */}
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.65, delay: 0.24 }}
                    className="mt-4 flex w-full flex-col items-center"
                  >
                    <h1
                      id="opening-invitation-title"
                      className="font-marathi text-2xl font-bold tracking-wide text-[#540E15] sm:text-[2.1rem]"
                    >
                      {WEDDING_DATA.opening.title}
                    </h1>

                    {/* Refined Hairline Antique-Gold Filigree Divider */}
                    <div
                      aria-hidden="true"
                      className="my-2.5 flex w-full max-w-[260px] items-center justify-center gap-2.5"
                    >
                      <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#B89347]" />
                      <span className="h-1.5 w-1.5 rotate-45 border border-[#B89347] bg-[#8E1F27]" />
                      <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#B89347]" />
                    </div>

                    {/* Bride & Groom */}
                    <div className="space-y-0.5 font-marathi text-[#3D080E]">
                      <p className="text-xl font-bold sm:text-2xl">
                        {WEDDING_DATA.opening.brideName}
                      </p>
                      <p className="text-xs font-semibold text-[#8E1F27] sm:text-sm">
                        आणि
                      </p>
                      <p className="text-xl font-bold sm:text-2xl">
                        {WEDDING_DATA.opening.groomName}
                      </p>
                    </div>

                    {/* Date, Time & Venue Strip */}
                    <div className="mt-3.5 w-full max-w-md rounded-lg border border-[#B89347]/45 bg-[#FAF5E8]/85 px-4 py-2.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.8)]">
                      <p className="font-marathi text-sm font-bold text-[#540E15] sm:text-base">
                        {WEDDING_DATA.opening.dateLine}
                      </p>
                      <p className="mt-0.5 font-marathi text-sm font-semibold text-[#8E1F27] sm:text-base">
                        शुभमुहूर्त : {WEDDING_DATA.opening.timeLine}
                      </p>
                      <p className="mt-1 font-marathiSans text-[11px] font-medium leading-relaxed text-[#540E15]/90 sm:text-xs">
                        {WEDDING_DATA.opening.venueLine}
                      </p>
                    </div>

                    {/* Original PDF Invitation Wording */}
                    <div className="mt-3.5 max-w-lg space-y-2 px-2 font-marathi text-xs leading-relaxed text-[#3D080E] sm:px-4 sm:text-sm">
                      <p className="font-semibold">
                        {WEDDING_DATA.opening.inviteRequest}
                      </p>
                      <p className="text-[#540E15]">
                        {WEDDING_DATA.opening.emotionalMessage}
                      </p>
                    </div>

                    {/* 9. Refined Open Invitation Button */}
                    <motion.button
                      type="button"
                      onClick={handleOpenClick}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="mt-5 inline-flex items-center justify-center rounded-full border border-[#CEAE68]/80 bg-gradient-to-b from-[#6B141D] to-[#4A0B11] px-8 py-3 font-marathiSans text-sm font-bold tracking-wide text-[#FFFDF8] shadow-[0_6px_18px_-6px_rgba(38,4,8,0.55),inset_0_1px_0_rgba(222,197,139,0.28)] transition-all hover:from-[#7D1924] hover:to-[#540E15] focus:outline-none focus:ring-2 focus:ring-[#B89347] focus:ring-offset-2 sm:text-base"
                    >
                      {WEDDING_DATA.opening.buttonText}
                    </motion.button>
                  </motion.div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
