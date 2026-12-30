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
      className="relative overflow-hidden bg-gradient-to-b from-[#42080E] via-[#5B0E14] to-[#2A0508] pb-24 pt-14 sm:pb-20 sm:pt-20"
    >
      <div className="relative z-10 mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7 }}
          className="rounded-xl border-2 border-[#C89E44] bg-[#FFFDF7] p-2 shadow-[0_24px_60px_-14px_rgba(18,2,4,0.65)] sm:p-3"
        >
          {/* Matching Maroon & Antique Gold Ornamental Inner Frame */}
          <div className="relative rounded-lg border border-[#72131B]/80 bg-gradient-to-b from-[#FFFDF7] via-[#FBF6EA]/75 to-[#FFFDF7] px-5 py-9 text-center sm:px-10 sm:py-12">
            {/* Same 4 Original Corner Floral Motifs */}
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

            <div className="relative flex flex-col items-center">
              {/* Traditional Auspicious Closing Heading */}
              <p className="font-marathi text-base font-bold tracking-wide text-[#72131B] sm:text-lg">
                {WEDDING_DATA.closing.auspiciousLine}
              </p>

              {/* Same Exact Uploaded Ganpati Bappa Photograph */}
              <motion.div
                initial={{ opacity: 0, scale: 0.97 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.75, delay: 0.1 }}
                className="mt-4"
              >
                <GanpatiFrame sizeClass="w-40 sm:w-48" />
              </motion.div>

              {/* Subtle Kalash Accent */}
              <div className="mt-4 flex items-center justify-center gap-3">
                <span className="h-[1px] w-12 bg-[#C89E44]/80" aria-hidden="true" />
                <img
                  src={kalashOriginal}
                  alt=""
                  aria-hidden="true"
                  className="h-8 w-auto object-contain opacity-85"
                />
                <span className="h-[1px] w-12 bg-[#C89E44]/80" aria-hidden="true" />
              </div>

              {/* Couple & Shubhvivah Title */}
              <p className="mt-3 font-marathi text-lg font-bold text-[#72131B] sm:text-xl">
                {WEDDING_DATA.closing.title}
              </p>
              <h2 className="mt-0.5 font-marathi text-2xl font-bold text-[#5B0E14] sm:text-3xl">
                {WEDDING_DATA.closing.subtitle}
              </h2>

              {/* Original PDF Closing Blessing & Message */}
              <div className="mt-4 max-w-xl space-y-2.5 px-2 font-marathi text-sm leading-relaxed text-[#42080E] sm:text-base">
                <p className="font-semibold">{WEDDING_DATA.closing.blessing}</p>
                <p className="text-[#5B0E14]">{WEDDING_DATA.closing.emotionalLine}</p>
              </div>

              {/* Original PDF Family Sign-off */}
              <div className="mt-5 rounded-xl border border-[#C89E44]/75 bg-[#FBF6EA] px-6 py-3.5">
                <p className="font-marathiSans text-xs font-semibold text-[#851A21] sm:text-sm">
                  {WEDDING_DATA.closing.signedBy}
                </p>
                <p className="mt-1 font-marathi text-base font-bold text-[#5B0E14] sm:text-lg">
                  {WEDDING_DATA.closing.families}
                </p>
              </div>

              {/* Share & Copy Actions */}
              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#E6C778] bg-gradient-to-r from-[#5B0E14] via-[#851A21] to-[#5B0E14] px-6 py-2.5 font-marathiSans text-xs font-bold text-[#FFFDF7] shadow-gold transition-transform hover:scale-[1.02] sm:text-sm"
                >
                  <Share2 className="h-4 w-4 text-[#E6C778]" aria-hidden="true" />
                  <span>व्हॉट्सॲपवर निमंत्रण पाठवा</span>
                </a>

                <button
                  type="button"
                  onClick={onCopyLink}
                  className="inline-flex items-center gap-2 rounded-full border border-[#C89E44] bg-[#FBF6EA] px-6 py-2.5 font-marathiSans text-xs font-bold text-[#5B0E14] transition-colors hover:bg-[#F5EEDD] sm:text-sm"
                >
                  <Link2 className="h-4 w-4 text-[#851A21]" aria-hidden="true" />
                  <span>निमंत्रणाची लिंक कॉपी करा</span>
                </button>
              </div>

              <p className="mt-6 font-marathiSans text-xs text-[#72131B]/80">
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
