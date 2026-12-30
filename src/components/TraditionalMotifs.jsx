import React from 'react';
import kalashRealImg from '../assets/photos/kalash-puja-real.jpg';
import peacockRealImg from '../assets/photos/peacock-real.jpg';
import diyaRealImg from '../assets/photos/diya-real.jpg';
import flowerGarlandsImg from '../assets/photos/flower-garlands-real.jpg';
import haldiKunkuImg from '../assets/photos/haldi-kunku-real.jpg';
import marigoldGarlandImg from '../assets/photos/marigold-garland-real.jpg';
import cornerFloralOriginal from '../assets/images/corner-floral-original.png';

/**
 * पारंपरिक मंगल कलश — वास्तविक छायाचित्र (अँटिक-सोनेरी गोलाकार चौकटीत)
 */
export function KalashIllustration({ className = 'w-14 h-14' }) {
  return (
    <div
      className={`overflow-hidden rounded-full border border-[#B89347]/80 bg-[#FAF5E8] p-0.5 shadow-[0_4px_14px_-4px_rgba(38,4,8,0.3)] ${className}`}
      aria-hidden="true"
    >
      <img
        src={kalashRealImg}
        alt=""
        loading="lazy"
        className="h-full w-full rounded-full object-cover"
      />
    </div>
  );
}

/**
 * वास्तविक फुलांचे आणि आंब्याच्या पानांचे तोरण (गुलाब, झेंडू व ताजी पाने)
 */
export function MangoToran({ className = 'w-full h-11 sm:h-14' }) {
  return (
    <div
      className={`relative overflow-hidden border-b-2 border-[#B89347]/75 shadow-[0_6px_18px_-6px_rgba(38,4,8,0.35)] ${className}`}
      aria-hidden="true"
    >
      <div
        className="h-full w-full bg-repeat-x bg-center"
        style={{
          backgroundImage: `url(${flowerGarlandsImg})`,
          backgroundSize: 'auto 180%',
        }}
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#3D080E]/20 via-transparent to-[#3D080E]/30" />
    </div>
  );
}

/**
 * प्रज्वलित पारंपरिक दिवा — वास्तविक छायाचित्र (उबदार प्रकाशप्रभेसह)
 */
export function BrassDiya({ className = 'w-14 h-14' }) {
  return (
    <div
      className={`overflow-hidden rounded-full border border-[#CEAE68]/80 bg-[#260408] p-0.5 shadow-[0_6px_20px_-4px_rgba(212,136,42,0.45)] ${className}`}
      aria-hidden="true"
    >
      <img
        src={diyaRealImg}
        alt=""
        loading="lazy"
        className="h-full w-full rounded-full object-cover"
      />
    </div>
  );
}

/**
 * मोरपीस — वास्तविक छायाचित्र
 */
export function PeacockFeather({ className = 'w-12 h-12' }) {
  return (
    <div
      className={`overflow-hidden rounded-full border border-[#B89347]/80 bg-[#1B120C] p-0.5 shadow-[0_4px_14px_-4px_rgba(38,4,8,0.3)] ${className}`}
      aria-hidden="true"
    >
      <img
        src={peacockRealImg}
        alt=""
        loading="lazy"
        className="h-full w-full rounded-full object-cover"
      />
    </div>
  );
}

/**
 * सुबक अँटिक सोनेरी कोरीव विभाजक (नेहमी मध्यभागी संरेखित)
 */
export function GoldDivider({ className = 'w-56 h-7' }) {
  return (
    <svg viewBox="0 0 320 36" className={`mx-auto block ${className}`} aria-hidden="true">
      <defs>
        <linearGradient id="div-gold" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#B89347" stopOpacity="0" />
          <stop offset="35%" stopColor="#B89347" stopOpacity="0.9" />
          <stop offset="65%" stopColor="#B89347" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#B89347" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d="M16 18 H128 M192 18 H304" stroke="url(#div-gold)" strokeWidth="1.4" strokeLinecap="round" />
      <circle cx="138" cy="18" r="2.2" fill="#8E1F27" />
      <circle cx="182" cy="18" r="2.2" fill="#8E1F27" />
      <path d="M160 6 L170 18 L160 30 L150 18 Z" fill="#8E1F27" stroke="#B89347" strokeWidth="1.4" />
      <circle cx="160" cy="18" r="3.4" fill="#EDE0BA" />
    </svg>
  );
}

/**
 * कोपऱ्यातील मूळ पारंपरिक फुलांची नक्षी
 */
export function CornerFloral({ className = 'w-14 h-14' }) {
  return (
    <img
      src={cornerFloralOriginal}
      alt=""
      aria-hidden="true"
      className={`object-contain ${className}`}
    />
  );
}

/**
 * कार्यक्रमानुसार वास्तविक छायाचित्र चिन्ह (साखरपान / हळदी / शुभविवाह)
 */
export function CeremonyMotif({ motif, className = 'w-12 h-12' }) {
  const src =
    motif === 'sakharpuda'
      ? kalashRealImg
      : motif === 'haldi'
        ? haldiKunkuImg
        : marigoldGarlandImg;

  return (
    <div
      className={`overflow-hidden rounded-full border-2 border-[#B89347] bg-[#FAF5E8] shadow-sm ${className}`}
      aria-hidden="true"
    >
      <img
        src={src}
        alt=""
        loading="lazy"
        className="h-full w-full object-cover"
      />
    </div>
  );
}
