import React from 'react';
import ganpatiBappaPhoto from '../assets/images/ganpati-bappa.jpg';

/**
 * मूळ अपलोड केलेले श्री गणपती बाप्पाचे छायाचित्र — संयमित, अभिजात अँटिक-सोनेरी व हस्तिदंती सादरीकरण
 * (कोणतीही एडिटिंग, क्रॉपिंग किंवा वॉटरमार्क बदल न करता मूळ रूपात प्रदर्शित)
 */
export default function GanpatiFrame({ sizeClass = 'w-36 sm:w-44' }) {
  return (
    <div className={`relative mx-auto ${sizeClass}`}>
      {/* Subtle warm ambient candlelight glow behind the photograph */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-4 rounded-2xl bg-[radial-gradient(circle,rgba(206,174,104,0.32)_0%,rgba(238,215,218,0.18)_52%,transparent_76%)] blur-lg"
      />

      {/* Refined hairline antique-gold bevel + archival ivory museum mat */}
      <div className="relative rounded-xl border border-[#B89347]/70 bg-gradient-to-b from-[#FAF5E8] to-[#F3EAD7] p-2 shadow-[0_2px_6px_rgba(38,4,8,0.08),0_18px_36px_-14px_rgba(38,4,8,0.28),inset_0_1px_0_rgba(255,255,255,0.9)] sm:p-2.5">
        <div className="overflow-hidden rounded-lg border border-[#540E15]/20 bg-[#FFFDF8] shadow-[inset_0_1px_4px_rgba(38,4,8,0.08)]">
          <img
            src={ganpatiBappaPhoto}
            alt="श्री गणपती बाप्पा"
            className="block aspect-square w-full object-contain"
          />
        </div>
      </div>
    </div>
  );
}
