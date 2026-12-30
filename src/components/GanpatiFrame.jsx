import React from 'react';
import ganpatiBappaPhoto from '../assets/images/ganpati-bappa.jpg';

/**
 * मूळ अपलोड केलेले श्री गणपती बाप्पाचे छायाचित्र — अँटिक सोनेरी व मरून चौकटीत
 * (कोणतीही एडिटिंग, क्रॉपिंग किंवा वॉटरमार्क बदल न करता मूळ रूपात प्रदर्शित)
 */
export default function GanpatiFrame({ sizeClass = 'w-40 sm:w-48', darkBackdrop = false }) {
  return (
    <div className={`relative mx-auto ${sizeClass}`}>
      {/* Subtle warm glow behind the photograph */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -inset-3 rounded-2xl blur-xl ${
          darkBackdrop
            ? 'bg-gradient-to-b from-[#E6C778]/35 via-[#C89E44]/20 to-[#851A21]/25'
            : 'bg-gradient-to-b from-[#E6C778]/45 via-[#F7D9DF]/35 to-[#C89E44]/25'
        }`}
      />

      {/* Antique-gold ornamental double frame */}
      <div className="relative rounded-2xl border-2 border-[#C89E44] bg-gradient-to-b from-[#E8CE8E] via-[#C89E44] to-[#946E22] p-1 shadow-[0_14px_34px_-12px_rgba(66,8,14,0.45)]">
        <div className="rounded-xl border border-[#5B0E14]/70 bg-[#FFFDF7] p-1">
          <img
            src={ganpatiBappaPhoto}
            alt="श्री गणपती बाप्पा"
            className="block aspect-square w-full rounded-lg object-contain"
          />
        </div>

        {/* Subtle ornamental gold corner studs outside the photograph */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -left-1 -top-1 h-3 w-3 rounded-full border border-[#5B0E14] bg-[#F2E2B6]"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-1 -top-1 h-3 w-3 rounded-full border border-[#5B0E14] bg-[#F2E2B6]"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-1 -left-1 h-3 w-3 rounded-full border border-[#5B0E14] bg-[#F2E2B6]"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-1 -right-1 h-3 w-3 rounded-full border border-[#5B0E14] bg-[#F2E2B6]"
        />
      </div>
    </div>
  );
}
