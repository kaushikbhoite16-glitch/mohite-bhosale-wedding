import React from 'react';
import { Music, Pause, Play } from 'lucide-react';
import { WEDDING_DATA } from '../data/weddingData';

/**
 * तळाशी उजव्या कोपऱ्यातील तरंगणारा "कुडमयी" पार्श्वसंगीत नियंत्रक
 */
export default function MusicPlayer({ status, onToggle }) {
  const isPlaying = status === 'playing';
  const statusLabel =
    status === 'playing'
      ? WEDDING_DATA.music.statusPlaying
      : status === 'paused'
        ? WEDDING_DATA.music.statusPaused
        : WEDDING_DATA.music.statusStopped;

  return (
    <div
      role="region"
      aria-label="पार्श्वसंगीत नियंत्रक"
      className="fixed bottom-16 right-3 z-40 flex items-center gap-2.5 rounded-2xl border-2 border-gold-400 bg-maroon-900/95 px-3 py-2 text-ivory shadow-gold backdrop-blur-md sm:bottom-6 sm:right-6 sm:gap-3 sm:px-4 sm:py-2.5"
    >
      {/* Music Icon */}
      <div
        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-gold-400/70 bg-maroon-800 text-gold-300 ${
          isPlaying ? 'animate-pulse' : ''
        }`}
        aria-hidden="true"
      >
        <Music className="h-4 w-4" />
      </div>

      {/* Song Title & Marathi Status */}
      <div className="min-w-0 leading-tight">
        <p className="text-xs font-bold text-gold-200 sm:text-sm">
          {WEDDING_DATA.music.songTitle}
        </p>
        <p className="font-marathiSans text-[11px] text-ivory/90 sm:text-xs">
          {statusLabel}
        </p>
      </div>

      {/* Play / Pause Button */}
      <button
        type="button"
        onClick={onToggle}
        aria-pressed={isPlaying}
        aria-label={isPlaying ? 'पार्श्वसंगीत थांबवा' : 'पार्श्वसंगीत सुरू करा'}
        className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-gold-300 bg-gradient-to-b from-gold-400 to-gold-600 text-maroon-950 shadow-sm transition-transform hover:scale-105 active:scale-95 focus:outline-none focus:ring-2 focus:ring-gold-300"
      >
        {isPlaying ? (
          <Pause className="h-4 w-4 fill-current" aria-hidden="true" />
        ) : (
          <Play className="ml-0.5 h-4 w-4 fill-current" aria-hidden="true" />
        )}
      </button>
    </div>
  );
}
