import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { WEDDING_DATA } from '../data/weddingData';
import ganpatiOriginal from '../assets/images/ganpati-original.png';
import cornerFloralOriginal from '../assets/images/corner-floral-original.png';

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
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-50 overflow-y-auto bg-[#F5EFE0] px-3 py-4 sm:flex sm:items-center sm:justify-center sm:px-6 sm:py-8"
        >
          {/* Subtle Paper Backdrop */}
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 opacity-40"
            style={{
              backgroundImage:
                'radial-gradient(rgba(91, 14, 20, 0.05) 1px, transparent 1px)',
              backgroundSize: '24px 24px',
            }}
          />

          {/* Parting Paper Panels on Open */}
          <motion.div
            aria-hidden="true"
            animate={isOpening ? { x: '-100%' } : { x: 0 }}
            transition={{ duration: 0.8, ease: [0.7, 0, 0.2, 1] }}
            className="pointer-events-none fixed inset-y-0 left-0 z-10 w-1/2 border-r border-maroon-800/15 bg-[#FBF7EC]/75"
          />
          <motion.div
            aria-hidden="true"
            animate={isOpening ? { x: '100%' } : { x: 0 }}
            transition={{ duration: 0.8, ease: [0.7, 0, 0.2, 1] }}
            className="pointer-events-none fixed inset-y-0 right-0 z-10 w-1/2 border-l border-maroon-800/15 bg-[#FBF7EC]/75"
          />

          {/* Authentic Printed-Card Opening Frame */}
          <motion.div
            initial={{ scale: 0.97, opacity: 0, y: 12 }}
            animate={
              isOpening
                ? { scale: 1.03, opacity: 0, y: -16 }
                : { scale: 1, opacity: 1, y: 0 }
            }
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-20 mx-auto my-auto w-full max-w-2xl"
          >
            {/* Outer Paper Card */}
            <div className="relative rounded-lg border-2 border-maroon-800/80 bg-[#FFFDF7] p-2 shadow-[0_18px_48px_-16px_rgba(66,8,14,0.28)] sm:p-3">
              {/* Inner Traditional Thin Maroon + Subtle Antique Gold Border */}
              <div className="relative rounded border border-[#C89E44]/70 px-4 pb-7 pt-6 sm:px-10 sm:pb-9 sm:pt-8">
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
                  {/* Top Four Invocations from Page 3 */}
                  <div className="font-marathiSans grid max-w-lg grid-cols-1 gap-y-0.5 px-8 text-[11px] font-semibold tracking-wide text-[#72131B] sm:grid-cols-2 sm:gap-x-6 sm:px-10 sm:text-xs">
                    {WEDDING_DATA.opening.invocations.map((inv) => (
                      <p key={inv}>{inv}</p>
                    ))}
                  </div>

                  {/* Authentic Maroon Ganpati Bappa Extracted from Page 1 */}
                  <div className="mt-3 flex justify-center sm:mt-4">
                    <img
                      src={ganpatiOriginal}
                      alt="श्री गणेश — मूळ लग्नपत्रिकेतील पारंपरिक चित्र"
                      className="h-28 w-auto object-contain sm:h-36"
                    />
                  </div>

                  {/* Main Wedding Heading */}
                  <h1
                    id="opening-invitation-title"
                    className="mt-2 font-marathi text-2xl font-bold tracking-wide text-[#5B0E14] sm:text-4xl"
                  >
                    {WEDDING_DATA.opening.title}
                  </h1>

                  {/* Thin Traditional Maroon & Gold Rule */}
                  <div
                    aria-hidden="true"
                    className="my-3 flex w-full max-w-xs items-center justify-center gap-2"
                  >
                    <span className="h-[1px] flex-1 bg-[#72131B]/50" />
                    <span className="h-2 w-2 rotate-45 border border-[#C89E44] bg-[#851A21]" />
                    <span className="h-[1px] flex-1 bg-[#72131B]/50" />
                  </div>

                  {/* Couple Names */}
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

                  {/* Wedding Date & Time Box */}
                  <div className="mt-4 w-full max-w-md border-y border-[#72131B]/45 bg-[#FBF6EA]/80 px-4 py-2 font-marathi text-sm font-semibold text-[#5B0E14] sm:text-base">
                    <p>{WEDDING_DATA.opening.dateLine}</p>
                    <p className="mt-0.5 text-[#851A21]">
                      शुभमुहूर्त : {WEDDING_DATA.opening.timeLine}
                    </p>
                  </div>

                  {/* Original Page 3 Invitation Request & Emotional Message */}
                  <div className="mt-4 max-w-lg space-y-2.5 px-2 font-marathi text-xs leading-relaxed text-[#42080E] sm:px-4 sm:text-sm">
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
                    className="mt-6 inline-flex items-center justify-center rounded-full border border-[#C89E44] bg-[#6A1018] px-8 py-3 font-marathiSans text-sm font-bold tracking-wide text-[#FFFDF7] shadow-md transition-colors hover:bg-[#851A21] focus:outline-none focus:ring-2 focus:ring-[#C89E44] focus:ring-offset-2 sm:text-base"
                  >
                    {WEDDING_DATA.opening.buttonText}
                  </motion.button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
