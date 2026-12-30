import React from 'react';
import { motion } from 'framer-motion';
import { Link2, Share2 } from 'lucide-react';
import { WEDDING_DATA } from '../data/weddingData';
import { getWhatsAppShareUrl } from '../utils/marathi';
import GanpatiFrame from './GanpatiFrame';
import cornerFloralOriginal from '../assets/images/corner-floral-original.png';
import kalashOriginal from '../assets/images/kalash-original.png';

export default function ClosingSection({ onCopyLink }) {
  const shareUrl = typeof window !== 'undefined' ? window.location.href : '';
  const whatsappHref = getWhatsAppShareUrl(WEDDING_DATA.closing.whatsappMessage, shareUrl);

  return (
    <footer
      id="closing"
      className="relative overflow-hidden bg-[radial-gradient(circle_at_50%_18%,#540E15_0%,#39070D_64%,#240407_100%)] pb-24 pt-14 sm:pb-20 sm:pt-20"
    >
      <div className="relative z-10 mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-xl border border-[#B89347]/80 bg-[#FFFDF8] p-2.5 shadow-[0_2px_8px_rgba(0,0,0,0.22),0_26px_60px_-16px_rgba(12,1,3,0.7),inset_0_1px_0_rgba(255,255,255,0.9)] sm:p-3.5"
        >
          {/* Matching Hairline Maroon & Champagne Gold Inner Frame */}
          <div className="relative rounded-lg border border-[#6B141D]/55 bg-gradient-to-b from-[#FFFDF8] via-[#FAF5E8]/85 to-[#FFFDF8] px-5 py-9 text-center sm:px-10 sm:py-12">
            {/* Same 4 Original Corner Floral Motifs */}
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

            <div className="relative flex flex-col items-center">
              {/* Traditional Auspicious Closing Heading */}
              <p className="font-marathi text-base font-bold tracking-wide text-[#73161D] sm:text-lg">
                {WEDDING_DATA.closing.auspiciousLine}
              </p>

              {/* Same Exact Uploaded Ganpati Bappa Photograph */}
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.7, delay: 0.08 }}
                className="mt-4"
              >
                <GanpatiFrame sizeClass="w-36 sm:w-44" />
              </motion.div>

              {/* Subtle Kalash Accent */}
              <div className="mt-4 flex items-center justify-center gap-3">
                <span className="h-[1px] w-12 bg-gradient-to-r from-transparent to-[#B89347]" aria-hidden="true" />
                <img
                  src={kalashOriginal}
                  alt=""
                  aria-hidden="true"
                  className="h-8 w-auto object-contain opacity-80"
                />
                <span className="h-[1px] w-12 bg-gradient-to-l from-transparent to-[#B89347]" aria-hidden="true" />
              </div>

              {/* Couple & Shubhvivah Title */}
              <p className="mt-3 font-marathi text-lg font-bold text-[#73161D] sm:text-xl">
                {WEDDING_DATA.closing.title}
              </p>
              <h2 className="mt-0.5 font-marathi text-2xl font-bold text-[#540E15] sm:text-3xl">
                {WEDDING_DATA.closing.subtitle}
              </h2>

              {/* Original PDF Closing Blessing & Message */}
              <div className="mt-4 max-w-xl space-y-2.5 px-2 font-marathi text-sm leading-relaxed text-[#3D080E] sm:text-base">
                <p className="font-semibold">{WEDDING_DATA.closing.blessing}</p>
                <p className="text-[#540E15]">{WEDDING_DATA.closing.emotionalLine}</p>
              </div>

              {/* Original PDF Family Sign-off */}
              <div className="mt-5 rounded-lg border border-[#B89347]/50 bg-[#FAF5E8]/85 px-6 py-3.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.8)]">
                <p className="font-marathiSans text-xs font-semibold text-[#8E1F27] sm:text-sm">
                  {WEDDING_DATA.closing.signedBy}
                </p>
                <p className="mt-1 font-marathi text-base font-bold text-[#540E15] sm:text-lg">
                  {WEDDING_DATA.closing.families}
                </p>
              </div>

              {/* Share & Copy Actions */}
              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#CEAE68]/80 bg-gradient-to-b from-[#6B141D] to-[#4A0B11] px-6 py-2.5 font-marathiSans text-xs font-bold text-[#FFFDF8] shadow-[0_6px_16px_-6px_rgba(38,4,8,0.5)] transition-all hover:from-[#7D1924] hover:to-[#540E15] sm:text-sm"
                >
                  <Share2 className="h-4 w-4 text-[#DEC58B]" aria-hidden="true" />
                  <span>व्हॉट्सॲपवर निमंत्रण पाठवा</span>
                </a>

                <button
                  type="button"
                  onClick={onCopyLink}
                  className="inline-flex items-center gap-2 rounded-full border border-[#B89347]/70 bg-[#FAF5E8] px-6 py-2.5 font-marathiSans text-xs font-bold text-[#540E15] transition-colors hover:bg-[#F3EAD7] sm:text-sm"
                >
                  <Link2 className="h-4 w-4 text-[#8E1F27]" aria-hidden="true" />
                  <span>निमंत्रणाची लिंक कॉपी करा</span>
                </button>
              </div>

              <p className="mt-6 font-marathiSans text-xs text-[#6B141D]/80">
                {WEDDING_DATA.bride.shortName} {WEDDING_DATA.bride.petName} व{' '}
                {WEDDING_DATA.groom.shortName} {WEDDING_DATA.groom.petName} ·{' '}
                {WEDDING_DATA.dateAndTime.fullDate}
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
