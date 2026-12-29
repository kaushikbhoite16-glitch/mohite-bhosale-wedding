import React from 'react';

/**
 * श्री गणेश मूर्ती — पारंपरिक मरून व सोनेरी नक्षीदार चित्र
 */
export function GaneshIllustration({ className = 'w-28 h-28', light = false }) {
  const primary = light ? '#FBF6EA' : '#5B0E14';
  const accent = light ? '#E6C778' : '#C89E44';
  const kumkum = '#A3242C';

  return (
    <svg
      viewBox="0 0 180 180"
      className={className}
      role="img"
      aria-label="श्री गणेश मूर्ती"
    >
      <defs>
        <radialGradient id={`g-halo-${light ? 'l' : 'd'}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={accent} stopOpacity="0.32" />
          <stop offset="70%" stopColor={accent} stopOpacity="0.08" />
          <stop offset="100%" stopColor={accent} stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Halo */}
      <circle cx="90" cy="84" r="76" fill={`url(#g-halo-${light ? 'l' : 'd'})`} />
      <circle
        cx="90"
        cy="84"
        r="64"
        fill="none"
        stroke={accent}
        strokeWidth="1.2"
        strokeDasharray="4 5"
        opacity="0.7"
      />

      {/* Crown (मुकुट) */}
      <path
        d="M72 44 L90 18 L108 44 Z"
        fill={accent}
        stroke={primary}
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M76 44 Q90 32 104 44"
        fill={kumkum}
        stroke={accent}
        strokeWidth="1.5"
      />
      <circle cx="90" cy="16" r="3.5" fill={kumkum} />

      {/* Ears */}
      <path
        d="M66 54 C44 46 38 72 52 86 C58 92 66 84 68 74 Z"
        fill={primary}
        stroke={accent}
        strokeWidth="1.8"
      />
      <path
        d="M114 54 C136 46 142 72 128 86 C122 92 114 84 112 74 Z"
        fill={primary}
        stroke={accent}
        strokeWidth="1.8"
      />

      {/* Head & Trunk */}
      <circle cx="90" cy="66" r="24" fill={primary} stroke={accent} strokeWidth="1.8" />
      <path
        d="M88 68 C86 86 84 98 95 104 C103 108 109 102 106 94 C103 88 96 90 95 95"
        fill="none"
        stroke={accent}
        strokeWidth="7.5"
        strokeLinecap="round"
      />
      <path
        d="M88 68 C86 86 84 98 95 104 C103 108 109 102 106 94"
        fill="none"
        stroke={primary}
        strokeWidth="4.2"
        strokeLinecap="round"
      />

      {/* Tilak & Eyes */}
      <path d="M90 50 L90 58" stroke={kumkum} strokeWidth="3" strokeLinecap="round" />
      <circle cx="90" cy="54" r="2.2" fill={accent} />
      <circle cx="80" cy="62" r="2.1" fill="#FFFDF7" />
      <circle cx="100" cy="62" r="2.1" fill="#FFFDF7" />

      {/* Body & Dhoti */}
      <path
        d="M64 128 C58 100 72 86 90 86 C108 86 122 100 116 128 Z"
        fill={primary}
        stroke={accent}
        strokeWidth="1.8"
      />
      {/* Pitambar / Scarf */}
      <path
        d="M66 96 Q90 114 114 96"
        fill="none"
        stroke={accent}
        strokeWidth="4"
        strokeLinecap="round"
      />
      {/* Blessing Hands */}
      <path
        d="M64 96 C50 102 44 114 52 120"
        fill="none"
        stroke={accent}
        strokeWidth="4.5"
        strokeLinecap="round"
      />
      <path
        d="M116 96 C130 102 136 114 128 120"
        fill="none"
        stroke={accent}
        strokeWidth="4.5"
        strokeLinecap="round"
      />
      {/* Modak */}
      <circle cx="51" cy="121" r="4.5" fill={accent} />

      {/* Lotus Pedestal (कमळासन) */}
      <path
        d="M46 138 Q90 156 134 138 Q116 128 90 132 Q64 128 46 138 Z"
        fill={kumkum}
        stroke={accent}
        strokeWidth="1.6"
      />
      <path
        d="M58 144 Q90 162 122 144"
        fill="none"
        stroke={accent}
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * पारंपरिक मंगल कलश — नारळ व आंब्याच्या पानांसह
 */
export function KalashIllustration({ className = 'w-16 h-16' }) {
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
      {/* Mango leaves */}
      <path d="M60 12 C69 30 69 44 60 54 C51 44 51 30 60 12 Z" fill="#2E6B3E" />
      <path d="M36 22 C50 32 54 44 50 54 C36 50 32 38 36 22 Z" fill="#3B804D" />
      <path d="M84 22 C70 32 66 44 70 54 C84 50 88 38 84 22 Z" fill="#3B804D" />
      {/* Coconut */}
      <circle cx="60" cy="48" r="14" fill="#7A4924" stroke="#5E4312" strokeWidth="1.5" />
      {/* Kalash pot */}
      <path
        d="M40 58 L80 58 C88 74 88 94 74 106 L46 106 C32 94 32 74 40 58 Z"
        fill="#C89E44"
        stroke="#7A591A"
        strokeWidth="2"
      />
      <path d="M36 58 H84" stroke="#7A591A" strokeWidth="4" strokeLinecap="round" />
      {/* Swastik / Kumkum */}
      <circle cx="60" cy="82" r="9" fill="#A3242C" />
      <path
        d="M56 82 H64 M60 78 V86"
        stroke="#FBF6EA"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * आंब्याच्या पानांचे आणि झेंडूच्या फुलांचे तोरण
 */
export function MangoToran({ className = 'w-full h-14' }) {
  const units = Array.from({ length: 10 });
  return (
    <svg
      viewBox="0 0 1200 72"
      preserveAspectRatio="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M0 10 Q150 28 300 10 T600 10 T900 10 T1200 10"
        fill="none"
        stroke="#946E22"
        strokeWidth="3"
      />
      {units.map((_, idx) => {
        const x = 60 + idx * 120;
        return (
          <g key={idx} transform={`translate(${x}, 10)`}>
            {/* Left & Right Mango Leaves */}
            <path
              d="M-36 4 C-26 24 -18 42 -26 52 C-40 42 -42 22 -36 4 Z"
              fill="#2E6B3E"
              stroke="#1E4A29"
              strokeWidth="1"
            />
            <path
              d="M0 2 C10 24 10 46 0 58 C-10 46 -10 24 0 2 Z"
              fill="#3A7F4B"
              stroke="#1E4A29"
              strokeWidth="1"
            />
            <path
              d="M36 4 C42 22 40 42 26 52 C18 42 26 24 36 4 Z"
              fill="#2E6B3E"
              stroke="#1E4A29"
              strokeWidth="1"
            />
            {/* Marigold Flower (झेंडू) */}
            <circle cx="-18" cy="14" r="9" fill="#E69A28" stroke="#A3242C" strokeWidth="1.2" />
            <circle cx="18" cy="14" r="9" fill="#E69A28" stroke="#A3242C" strokeWidth="1.2" />
            <circle cx="0" cy="10" r="11" fill="#A3242C" stroke="#E6C778" strokeWidth="1.5" />
            <circle cx="0" cy="10" r="4" fill="#F2E2B6" />
          </g>
        );
      })}
    </svg>
  );
}

/**
 * प्रज्वलित पारंपरिक दिवा (समई)
 */
export function BrassDiya({ className = 'w-14 h-20' }) {
  return (
    <svg viewBox="0 0 90 120" className={className} aria-hidden="true">
      {/* Glow */}
      <circle cx="45" cy="30" r="24" fill="#F5B041" opacity="0.28" />
      {/* Flame */}
      <g className="animate-flame">
        <path
          d="M45 10 C55 24 55 38 45 46 C35 38 35 24 45 10 Z"
          fill="#F39C12"
        />
        <path
          d="M45 20 C50 28 50 38 45 44 C40 38 40 28 45 20 Z"
          fill="#FFF3CC"
        />
      </g>
      {/* Diya bowl */}
      <path
        d="M20 50 Q45 64 70 50 L60 66 H30 Z"
        fill="#C89E44"
        stroke="#7A591A"
        strokeWidth="1.8"
      />
      {/* Stand */}
      <rect x="41" y="66" width="8" height="32" fill="#946E22" />
      <path d="M24 104 H66 L60 96 H30 Z" fill="#C89E44" stroke="#7A591A" strokeWidth="1.5" />
    </svg>
  );
}

/**
 * मोरपीस (Peacock Feather)
 */
export function PeacockFeather({ className = 'w-14 h-14' }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <path
        d="M16 88 Q42 54 74 20"
        fill="none"
        stroke="#946E22"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <ellipse
        cx="64"
        cy="34"
        rx="20"
        ry="26"
        transform="rotate(38 64 34)"
        fill="#1F6F50"
        opacity="0.88"
      />
      <ellipse
        cx="65"
        cy="33"
        rx="13"
        ry="17"
        transform="rotate(38 65 33)"
        fill="#C89E44"
      />
      <ellipse
        cx="66"
        cy="32"
        rx="7.5"
        ry="10"
        transform="rotate(38 66 32)"
        fill="#1E3A8A"
      />
      <circle cx="67" cy="31" r="3.5" fill="#2A0508" />
    </svg>
  );
}

/**
 * सोनेरी कोरीव विभाजक (Divider)
 */
export function GoldDivider({ className = 'w-64 h-8 mx-auto' }) {
  return (
    <svg viewBox="0 0 320 36" className={className} aria-hidden="true">
      <path
        d="M10 18 H122 M198 18 H310"
        stroke="#C89E44"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <circle cx="132" cy="18" r="2.5" fill="#A3242C" />
      <circle cx="188" cy="18" r="2.5" fill="#A3242C" />
      {/* Center lotus diamond */}
      <path
        d="M160 4 L172 18 L160 32 L148 18 Z"
        fill="#A3242C"
        stroke="#C89E44"
        strokeWidth="1.6"
      />
      <circle cx="160" cy="18" r="4" fill="#F2E2B6" />
    </svg>
  );
}

/**
 * कोपऱ्यातील पारंपरिक फुलांची नक्षी
 */
export function CornerFloral({ className = 'w-16 h-16' }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <path
        d="M8 92 V28 C8 14 14 8 28 8 H92"
        fill="none"
        stroke="#C89E44"
        strokeWidth="2.4"
      />
      <path
        d="M16 78 V30 C16 20 20 16 30 16 H78"
        fill="none"
        stroke="#A3242C"
        strokeWidth="1.2"
        opacity="0.7"
      />
      <circle cx="24" cy="24" r="7" fill="#A3242C" stroke="#E6C778" strokeWidth="1.5" />
      <circle cx="24" cy="24" r="2.5" fill="#FBF6EA" />
      <path d="M34 18 Q48 10 56 20 Q44 26 34 18 Z" fill="#C89E44" opacity="0.85" />
      <path d="M18 34 Q10 48 20 56 Q26 44 18 34 Z" fill="#C89E44" opacity="0.85" />
    </svg>
  );
}

/**
 * कार्यक्रमानुसार पारंपरिक चिन्ह (साखरपान / हळदी / शुभविवाह)
 */
export function CeremonyMotif({ motif, className = 'w-14 h-14' }) {
  if (motif === 'sakharpuda') {
    return (
      <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
        <circle cx="50" cy="50" r="44" fill="#FDF0F2" stroke="#C89E44" strokeWidth="2" />
        {/* Betel leaf & sweets bowl */}
        <path
          d="M50 22 C66 36 66 56 50 70 C34 56 34 36 50 22 Z"
          fill="#2E6B3E"
          stroke="#1E4A29"
          strokeWidth="1.5"
        />
        <circle cx="42" cy="64" r="9" fill="#E6C778" stroke="#946E22" strokeWidth="1.5" />
        <circle cx="58" cy="64" r="9" fill="#A3242C" stroke="#C89E44" strokeWidth="1.5" />
        <circle cx="50" cy="54" r="8" fill="#FBF6EA" stroke="#C89E44" strokeWidth="1.5" />
      </svg>
    );
  }

  if (motif === 'haldi') {
    return (
      <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
        <circle cx="50" cy="50" r="44" fill="#FFF7D6" stroke="#C89E44" strokeWidth="2" />
        {/* Haldi bowl + mango sprig */}
        <path d="M26 52 H74 C72 72 60 80 50 80 C40 80 28 72 26 52 Z" fill="#C89E44" stroke="#7A591A" strokeWidth="1.8" />
        <ellipse cx="50" cy="52" rx="22" ry="7" fill="#F4B400" />
        <path d="M50 48 Q52 28 66 22 Q60 40 50 48 Z" fill="#2E6B3E" />
        <circle cx="38" cy="48" r="4" fill="#A3242C" />
      </svg>
    );
  }

  // शुभविवाह (Varmala & Mangalsutra)
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <circle cx="50" cy="50" r="44" fill="#5B0E14" stroke="#E6C778" strokeWidth="2" />
      <circle
        cx="41"
        cy="48"
        r="17"
        fill="none"
        stroke="#F7D9DF"
        strokeWidth="4.5"
        strokeDasharray="4 3"
      />
      <circle
        cx="59"
        cy="48"
        r="17"
        fill="none"
        stroke="#E6C778"
        strokeWidth="4.5"
        strokeDasharray="4 3"
      />
      <path d="M50 64 L54 74 L50 80 L46 74 Z" fill="#E6C778" />
    </svg>
  );
}
