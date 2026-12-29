import React from 'react';
import { motion } from 'framer-motion';
import { Link2, Share2 } from 'lucide-react';
import { WEDDING_DATA } from '../data/weddingData';
import { getWhatsAppShareUrl } from '../utils/marathi';
import {
  BrassDiya,
  GaneshIllustration,
  GoldDivider,
  MangoToran,
} from './TraditionalMotifs';

export default function ClosingSection({ onCopyLink }) {
  const shareUrl = typeof window !== 'undefined' ? window.location.href : '';
  const whatsappHref = getWhatsAppShareUrl(WEDDING_DATA.closing.whatsappMessage, shareUrl);

  return (
    <footer className="relative overflow-hidden bg-maroon-royal pb-24 pt-14 text-ivory sm:pb-20 sm:pt-20">
      <div className="pointer-events-none absolute inset-x-0 top-0">
        <MangoToran className="h-12 w-full sm:h-14" />
      </div>

      <div className="relative z-10 mx-auto max-w-4xl px-4 pt-6 text-center sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="flex flex-col items-center"
        >
          <div className="flex items-center justify-center gap-4 sm:gap-8">
            <BrassDiya className="h-16 w-12" />
            <GaneshIllustration className="h-28 w-28 sm:h-32 sm:w-32" light />
            <BrassDiya className="h-16 w-12" />
          </div>

          <p className="mt-4 text-lg font-semibold text-gold-200 sm:text-xl">
            {WEDDING_DATA.closing.title}
          </p>
          <h2 className="mt-1 font-calligraphy text-3xl font-bold text-gold-light sm:text-4xl">
            {WEDDING_DATA.closing.subtitle}
          </h2>

          <GoldDivider className="my-4 h-7 w-56" />

          <p className="max-w-xl text-base leading-relaxed text-ivory sm:text-xl">
            {WEDDING_DATA.closing.blessing}
          </p>

          <div className="mt-6 rounded-2xl border border-gold-400/50 bg-maroon-950/60 px-6 py-4">
            <p className="text-sm text-gold-200">{WEDDING_DATA.closing.signedBy}</p>
            <p className="mt-1 text-xl font-bold text-gold-light sm:text-2xl">
              {WEDDING_DATA.closing.families}
            </p>
          </div>

          {/* Share & Copy Actions */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 rounded-full border border-gold-300 bg-gradient-to-r from-gold-600 via-gold-400 to-gold-600 px-6 py-3 text-sm font-bold text-maroon-950 shadow-gold transition-transform hover:scale-[1.03] sm:text-base"
            >
              <Share2 className="h-5 w-5" aria-hidden="true" />
              <span>व्हॉट्सॲपवर निमंत्रण पाठवा</span>
            </a>

            <button
              type="button"
              onClick={onCopyLink}
              className="inline-flex items-center gap-2.5 rounded-full border border-gold-400/70 bg-maroon-800/80 px-6 py-3 text-sm font-bold text-ivory transition-colors hover:bg-maroon-700 sm:text-base"
            >
              <Link2 className="h-5 w-5 text-gold-300" aria-hidden="true" />
              <span>निमंत्रणाची लिंक कॉपी करा</span>
            </button>
          </div>

          <p className="mt-8 text-xs text-gold-200/75">
            चि. सौ. कां. ऋतिका (सेजल) व चि. प्रतिक (तानाजी) · मंगळवार, २६ जानेवारी २०२७
          </p>
        </motion.div>
      </div>
    </footer>
  );
}
