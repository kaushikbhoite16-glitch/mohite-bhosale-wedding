import React from 'react';
import { Music, Pause, Play } from 'lucide-react';
import { WEDDING_DATA } from '../data/weddingData';

/**
 * तळाशी उजव्या कोपऱ्यातील "कुडमयी" पार्श्वसंगीत नियंत्रक
 * मराठी स्थिती, Play / Pause / Resume नियंत्रण व autoplay अडथळ्यासाठी ठळक बटण
 */
export default function MusicPlayer({
  status,
  isOpeningOpen,
  onToggle,
}) {
  const isPlaying = status === 'playing';
  const isPaused = status === 'paused';
  const needsTap = !isPlaying && !isPaused;

  const statusLabel = isPlaying
    ? WEDDING_DATA.music.statusPlaying
    : isPaused
      ? WEDDING_DATA.music.statusPaused
      : WEDDING_DATA.music.statusReady;

  return (
    <div
      role="region"
      aria-label="पार्श्वसंगीत नियंत्रक"
      className={`fixed right-3 z-[60] flex items-center gap-2.5 rounded-2xl border-2 border-gold-400 bg-maroon-900/95 px-3 py-2 text-ivory shadow-gold backdrop-blur-md md:bottom-6 md:right-6 md:gap-3 md:px-3.5 md:py-2 ${
        isOpeningOpen ? 'bottom-4' : 'bottom-[72px]'
      }`}
    >
      {/* Music Icon */}
      <div
        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-gold-400/70 bg-maroon-800 text-gold-300 sm:h-9 sm:w-9 ${
          isPlaying ? 'animate-pulse' : ''
        }`}
        aria-hidden="true"
      >
        <Music className="h-4 w-4" />
      </div>

      {/* Song Title & Honest Marathi Status */}
      <div className="min-w-0 leading-tight">
        <p className="text-xs font-bold text-gold-200 sm:text-sm">
          {WEDDING_DATA.music.songTitle}
        </p>
        <p className="font-marathiSans text-[11px] text-ivory/90 sm:text-xs">
          {statusLabel}
        </p>
      </div>

      {/* Play / Pause / Resume Button */}
      <button
        type="button"
        onClick={onToggle}
        aria-pressed={isPlaying}
        aria-label={
          isPlaying
            ? 'पार्श्वसंगीत थांबवा'
            : isPaused
              ? 'पार्श्वसंगीत पुन्हा सुरू करा'
              : 'पार्श्वसंगीत सुरू करा'
        }
        className={`inline-flex shrink-0 items-center justify-center gap-1 rounded-full border border-gold-300 bg-gradient-to-b from-gold-400 to-gold-600 font-marathiSans text-xs font-bold text-maroon-950 shadow-sm transition-transform hover:scale-105 active:scale-95 focus:outline-none focus:ring-2 focus:ring-gold-300 ${
          needsTap ? 'px-3 py-1.5 ring-2 ring-gold-300/60' : 'h-9 w-9'
        }`}
      >
        {isPlaying ? (
          <Pause className="h-4 w-4 fill-current" aria-hidden="true" />
        ) : (
          <>
            <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
            {needsTap && <span>सुरू करा</span>}
          </>
        )}
      </button>
    </div>
  );
}
