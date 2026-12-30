import React from 'react';

/**
 * पारंपरिक मंगल कलश — संयमित अँटिक सोनेरी व नैसर्गिक पानांच्या छटांमध्ये
 */
export function KalashIllustration({ className = 'w-14 h-14' }) {
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="kalash-gold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#DEC58B" />
          <stop offset="45%" stopColor="#B89347" />
          <stop offset="100%" stopColor="#75561C" />
        </linearGradient>
      </defs>
      {/* Mango leaves */}
      <path d="M60 14 C68 30 68 44 60 54 C52 44 52 30 60 14 Z" fill="#2D5A3B" />
      <path d="M37 24 C50 33 54 44 50 54 C37 50 33 38 37 24 Z" fill="#376B47" />
      <path d="M83 24 C70 33 66 44 70 54 C83 50 87 38 83 24 Z" fill="#376B47" />
      {/* Coconut */}
      <circle cx="60" cy="48" r="13.5" fill="#6F4423" stroke="#4F2F17" strokeWidth="1.4" />
      {/* Kalash pot */}
      <path
        d="M41 58 L79 58 C87 74 87 93 74 105 L46 105 C33 93 33 74 41 58 Z"
        fill="url(#kalash-gold)"
        stroke="#75561C"
        strokeWidth="1.8"
      />
      <path d="M37 58 H83" stroke="#75561C" strokeWidth="3.5" strokeLinecap="round" />
      <circle cx="60" cy="82" r="8" fill="#8E1F27" />
      <path d="M56.5 82 H63.5 M60 78.5 V85.5" stroke="#FAF5E8" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

/**
 * आंब्याच्या पानांचे आणि झेंडूच्या फुलांचे संयमित पारंपरिक तोरण
 */
export function MangoToran({ className = 'w-full h-12 sm:h-14' }) {
  const units = Array.from({ length: 10 });
  return (
    <svg
      viewBox="0 0 1200 72"
      preserveAspectRatio="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M0 10 Q150 26 300 10 T600 10 T900 10 T1200 10"
        fill="none"
        stroke="#8E6B27"
        strokeWidth="2.5"
      />
      {units.map((_, idx) => {
        const x = 60 + idx * 120;
        return (
          <g key={idx} transform={`translate(${x}, 10)`}>
            <path
              d="M-34 4 C-25 24 -18 40 -25 50 C-38 40 -40 22 -34 4 Z"
              fill="#2D5A3B"
              stroke="#1E3F28"
              strokeWidth="1"
            />
            <path
              d="M0 2 C9 23 9 44 0 56 C-9 44 -9 23 0 2 Z"
              fill="#376B47"
              stroke="#1E3F28"
              strokeWidth="1"
            />
            <path
              d="M34 4 C40 22 38 40 25 50 C18 40 25 24 34 4 Z"
              fill="#2D5A3B"
              stroke="#1E3F28"
              strokeWidth="1"
            />
            <circle cx="-17" cy="13" r="8" fill="#D4882A" stroke="#8E1F27" strokeWidth="1.2" />
            <circle cx="17" cy="13" r="8" fill="#D4882A" stroke="#8E1F27" strokeWidth="1.2" />
            <circle cx="0" cy="10" r="10" fill="#8E1F27" stroke="#DEC58B" strokeWidth="1.5" />
            <circle cx="0" cy="10" r="3.5" fill="#FAF5E8" />
          </g>
        );
      })}
    </svg>
  );
}

/**
 * समई / दिवा — नियंत्रित उबदार प्रकाशप्रभेसह (Restrained Emissive Candle Glow)
 */
export function BrassDiya({ className = 'w-12 h-16' }) {
  return (
    <svg viewBox="0 0 90 120" className={className} aria-hidden="true">
      <defs>
        <radialGradient id="diya-bloom" cx="50%" cy="28%" r="36%">
          <stop offset="0%" stopColor="#F5C469" stopOpacity="0.48" />
          <stop offset="55%" stopColor="#D4882A" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#D4882A" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="diya-brass" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#8E6B27" />
          <stop offset="50%" stopColor="#DEC58B" />
          <stop offset="100%" stopColor="#75561C" />
        </linearGradient>
      </defs>
      <circle cx="45" cy="34" r="32" fill="url(#diya-bloom)" />
      <g className="animate-flame">
        <path d="M45 13 C53 25 53 38 45 45 C37 38 37 25 45 13 Z" fill="#D98A2B" />
        <path d="M45 22 C49 29 49 38 45 43 C41 38 41 29 45 22 Z" fill="#FFF4D4" />
      </g>
      <path d="M22 50 Q45 62 68 50 L59 65 H31 Z" fill="url(#diya-brass)" stroke="#75561C" strokeWidth="1.5" />
      <rect x="41.5" y="65" width="7" height="32" fill="url(#diya-brass)" />
      <path d="M26 103 H64 L59 96 H31 Z" fill="url(#diya-brass)" stroke="#75561C" strokeWidth="1.5" />
    </svg>
  );
}

/**
 * मोरपीस (Muted Natural Peacock Feather)
 */
export function PeacockFeather({ className = 'w-12 h-12' }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <path d="M18 86 Q44 54 74 22" fill="none" stroke="#8E6B27" strokeWidth="2.2" strokeLinecap="round" />
      <ellipse cx="64" cy="34" rx="18" ry="24" transform="rotate(38 64 34)" fill="#245C46" opacity="0.88" />
      <ellipse cx="65" cy="33" rx="11.5" ry="15.5" transform="rotate(38 65 33)" fill="#B89347" />
      <ellipse cx="66" cy="32" rx="6.8" ry="9" transform="rotate(38 66 32)" fill="#1E356B" />
      <circle cx="67" cy="31" r="3" fill="#260408" />
    </svg>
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
 * कोपऱ्यातील पारंपरिक नक्षी
 */
export function CornerFloral({ className = 'w-14 h-14' }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <path d="M8 92 V28 C8 14 14 8 28 8 H92" fill="none" stroke="#B89347" strokeWidth="2" />
      <path d="M16 78 V30 C16 20 20 16 30 16 H78" fill="none" stroke="#8E1F27" strokeWidth="1.1" opacity="0.65" />
      <circle cx="24" cy="24" r="6" fill="#8E1F27" stroke="#DEC58B" strokeWidth="1.4" />
      <circle cx="24" cy="24" r="2.2" fill="#FAF5E8" />
    </svg>
  );
}

/**
 * कार्यक्रमानुसार पारंपरिक चिन्ह (साखरपान / हळदी / शुभविवाह)
 */
export function CeremonyMotif({ motif, className = 'w-12 h-12' }) {
  if (motif === 'sakharpuda') {
    return (
      <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
        <circle cx="50" cy="50" r="44" fill="#F8ECEE" stroke="#B89347" strokeWidth="1.8" />
        <path d="M50 22 C65 36 65 55 50 69 C35 55 35 36 50 22 Z" fill="#2D5A3B" stroke="#1E3F28" strokeWidth="1.4" />
        <circle cx="42" cy="63" r="8.5" fill="#DEC58B" stroke="#8E6B27" strokeWidth="1.4" />
        <circle cx="58" cy="63" r="8.5" fill="#8E1F27" stroke="#B89347" strokeWidth="1.4" />
        <circle cx="50" cy="53" r="7.5" fill="#FAF5E8" stroke="#B89347" strokeWidth="1.4" />
      </svg>
    );
  }

  if (motif === 'haldi') {
    return (
      <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
        <circle cx="50" cy="50" r="44" fill="#FAF5E8" stroke="#B89347" strokeWidth="1.8" />
        <path d="M27 52 H73 C71 71 60 79 50 79 C40 79 29 71 27 52 Z" fill="#B89347" stroke="#75561C" strokeWidth="1.6" />
        <ellipse cx="50" cy="52" rx="21" ry="6.5" fill="#D4902F" />
        <path d="M50 48 Q52 29 65 23 Q59 40 50 48 Z" fill="#2D5A3B" />
        <circle cx="38" cy="48" r="3.8" fill="#8E1F27" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <circle cx="50" cy="50" r="44" fill="#540E15" stroke="#DEC58B" strokeWidth="1.8" />
      <circle cx="41" cy="48" r="16.5" fill="none" stroke="#EED7DA" strokeWidth="4" strokeDasharray="4 3" />
      <circle cx="59" cy="48" r="16.5" fill="none" stroke="#DEC58B" strokeWidth="4" strokeDasharray="4 3" />
      <path d="M50 64 L54 73 L50 79 L46 73 Z" fill="#DEC58B" />
    </svg>
  );
}
