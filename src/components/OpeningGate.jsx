import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { WEDDING_DATA } from '../data/weddingData';
import GanpatiFrame from './GanpatiFrame';
import cornerFloralOriginal from '../assets/images/corner-floral-original.png';
import kalashOriginal from '../assets/images/kalash-original.png';

export default function OpeningGate({ isOpen, onOpenStart, onOpen }) {
  const [isOpening, setIsOpening] = useState(false);

  const handleOpenClick = () => {
    if (isOpening) return;
    setIsOpening(true);
    onOpenStart?.();
    setTimeout(() => {
      onOpen();
    }, 850);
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
          className="fixed inset-0 z-50 overflow-y-auto bg-gradient-to-b from-[#3B060B] via-[#5B0E14] to-[#2A0508] px-3 py-4 sm:flex sm:items-center sm:justify-center sm:px-6 sm:py-8"
        >
          {/* Parting Royal Burgundy Panels on Open */}
          <motion.div
            aria-hidden="true"
            animate={isOpening ? { x: '-100%' } : { x: 0 }}
            transition={{ duration: 0.8, ease: [0.7, 0, 0.2, 1] }}
            className="pointer-events-none fixed inset-y-0 left-0 z-10 w-1/2 border-r border-[#C89E44]/25 bg-[#42080E]/55"
          />
          <motion.div
            aria-hidden="true"
            animate={isOpening ? { x: '100%' } : { x: 0 }}
            transition={{ duration: 0.8, ease: [0.7, 0, 0.2, 1] }}
            className="pointer-events-none fixed inset-y-0 right-0 z-10 w-1/2 border-l border-[#C89E44]/25 bg-[#42080E]/55"
          />

          {/* Grand Traditional Ivory & Antique Gold Card */}
          <motion.div
            initial={{ scale: 0.96, opacity: 0, y: 16 }}
            animate={
              isOpening
                ? { scale: 1.03, opacity: 0, y: -16 }
                : { scale: 1, opacity: 1, y: 0 }
            }
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-20 mx-auto my-auto w-full max-w-2xl"
          >
            {/* Outer Antique Gold & Maroon Border */}
            <div className="relative rounded-xl border-2 border-[#C89E44] bg-[#FFFDF7] p-2 shadow-[0_24px_60px_-14px_rgba(18,2,4,0.65)] sm:p-3">
              {/* Inner Maroon & Hairline Gold Ornamental Frame */}
              <div className="relative rounded-lg border border-[#72131B]/80 bg-gradient-to-b from-[#FFFDF7] via-[#FBF6EA]/70 to-[#FFFDF7] px-4 pb-7 pt-6 sm:px-10 sm:pb-9 sm:pt-8">
                {/* Original PDF Corner Floral Motifs (4 Corners) */}
                <img
                  src={cornerFloralOriginal}
                  alt=""
                  aria-hidden="true"
                  className="pointer-events-none absolute left-1.5 top-1.5 h-12 w-12 object-contain opacity-90 sm:left-2.5 sm:top-2.5 sm:h-16 sm:w-16"
                />
                <img
                  src={cornerFloralOriginal}
                  alt=""
                  aria-hidden="true"
                  className="pointer-events-none absolute right-1.5 top-1.5 h-12 w-12 -scale-x-100 object-contain opacity-90 sm:right-2.5 sm:top-2.5 sm:h-16 sm:w-16"
                />
                <img
                  src={cornerFloralOriginal}
                  alt=""
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-1.5 left-1.5 h-12 w-12 -scale-y-100 object-contain opacity-90 sm:bottom-2.5 sm:left-2.5 sm:h-16 sm:w-16"
                />
                <img
                  src={cornerFloralOriginal}
                  alt=""
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-1.5 right-1.5 h-12 w-12 -scale-x-100 -scale-y-100 object-contain opacity-90 sm:bottom-2.5 sm:right-2.5 sm:h-16 sm:w-16"
                />

                <div className="relative flex flex-col items-center text-center">
                  {/* Top Four Invocations from Original PDF */}
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                    className="grid max-w-lg grid-cols-1 gap-y-0.5 px-8 font-marathiSans text-[11px] font-semibold tracking-wide text-[#72131B] sm:grid-cols-2 sm:gap-x-6 sm:px-10 sm:text-xs"
                  >
                    {WEDDING_DATA.opening.invocations.map((inv) => (
                      <p key={inv}>{inv}</p>
                    ))}
                  </motion.div>

                  {/* Subtle Kalash & Lotus Accent Row */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.7, delay: 0.18 }}
                    className="mt-2.5 flex items-center justify-center gap-3"
                  >
                    <span className="h-[1px] w-10 bg-[#C89E44]/80" aria-hidden="true" />
                    <img
                      src={kalashOriginal}
                      alt=""
                      aria-hidden="true"
                      className="h-9 w-auto object-contain opacity-90 sm:h-11"
                    />
                    <span className="h-[1px] w-10 bg-[#C89E44]/80" aria-hidden="true" />
                  </motion.div>

                  {/* Exact Uploaded Ganpati Bappa Photograph in Antique-Gold Frame */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.25 }}
                    className="mt-3"
                  >
                    <GanpatiFrame sizeClass="w-36 sm:w-44" />
                  </motion.div>

                  {/* Main Wedding Title & Details */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.35 }}
                    className="mt-4 flex flex-col items-center"
                  >
                    <h1
                      id="opening-invitation-title"
                      className="font-marathi text-2xl font-bold tracking-wide text-[#5B0E14] sm:text-4xl"
                    >
                      {WEDDING_DATA.opening.title}
                    </h1>

                    {/* Traditional Gold & Maroon Divider */}
                    <div
                      aria-hidden="true"
                      className="my-2.5 flex w-full max-w-xs items-center justify-center gap-2"
                    >
                      <span className="h-[1px] flex-1 bg-[#72131B]/45" />
                      <span className="h-2 w-2 rotate-45 border border-[#C89E44] bg-[#851A21]" />
                      <span className="h-[1px] flex-1 bg-[#72131B]/45" />
                    </div>

                    {/* Bride & Groom */}
                    <div className="space-y-0.5 font-marathi text-[#42080E]">
                      <p className="text-xl font-bold sm:text-2xl">
                        {WEDDING_DATA.opening.brideName}
                      </p>
                      <p className="text-sm font-semibold text-[#851A21] sm:text-base">
                        आणि
                      </p>
                      <p className="text-xl font-bold sm:text-2xl">
                        {WEDDING_DATA.opening.groomName}
                      </p>
                    </div>

                    {/* Date, Time & Venue Strip */}
                    <div className="mt-3.5 w-full max-w-md border-y border-[#C89E44]/75 bg-[#FBF6EA]/90 px-4 py-2 font-marathi text-sm font-semibold text-[#5B0E14] sm:text-base">
                      <p>{WEDDING_DATA.opening.dateLine}</p>
                      <p className="mt-0.5 text-[#851A21]">
                        शुभमुहूर्त : {WEDDING_DATA.opening.timeLine}
                      </p>
                      <p className="mt-1 font-marathiSans text-[11px] font-medium text-[#5B0E14]/90 sm:text-xs">
                        {WEDDING_DATA.opening.venueLine}
                      </p>
                    </div>

                    {/* Original PDF Invitation Wording */}
                    <div className="mt-3.5 max-w-lg space-y-2 px-2 font-marathi text-xs leading-relaxed text-[#42080E] sm:px-4 sm:text-sm">
                      <p className="font-semibold">
                        {WEDDING_DATA.opening.inviteRequest}
                      </p>
                      <p className="text-[#5B0E14]">
                        {WEDDING_DATA.opening.emotionalMessage}
                      </p>
                    </div>

                    {/* Open Invitation Button */}
                    <motion.button
                      type="button"
                      onClick={handleOpenClick}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="mt-5 inline-flex items-center justify-center rounded-full border border-[#E6C778] bg-gradient-to-r from-[#5B0E14] via-[#851A21] to-[#5B0E14] px-8 py-3 font-marathiSans text-sm font-bold tracking-wide text-[#FFFDF7] shadow-gold transition-all hover:brightness-110 focus:outline-none focus:ring-2 focus:ring-[#C89E44] focus:ring-offset-2 sm:text-base"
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
