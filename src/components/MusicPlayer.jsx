import React from 'react';
import { Music, Pause, Play } from 'lucide-react';
import { WEDDING_DATA } from '../data/weddingData';

/**
 * तळाशी उजव्या कोपऱ्यातील "मंगल रंग" पार्श्वसंगीत नियंत्रक
 * अँटिक-सोनेरी व शाही मरून सजावटीसह Play / Pause / Resume व खरी स्थिती दाखवणारा नियंत्रक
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
      className={`fixed right-3 z-[60] flex items-center gap-2.5 rounded-2xl border border-[#B89347]/80 bg-gradient-to-b from-[#540E15]/95 to-[#38060B]/95 px-3 py-2 text-[#FAF5E8] shadow-[0_8px_24px_-8px_rgba(24,2,5,0.65),inset_0_1px_0_rgba(222,197,139,0.22)] backdrop-blur-md md:bottom-6 md:right-6 md:gap-3 md:px-3.5 md:py-2 ${
        isOpeningOpen ? 'bottom-4' : 'bottom-[72px]'
      }`}
    >
      {/* Music Icon */}
      <div
        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#B89347]/65 bg-[#3D080E] text-[#DEC58B] sm:h-9 sm:w-9 ${
          isPlaying ? 'shadow-[0_0_12px_rgba(206,174,104,0.35)]' : ''
        }`}
        aria-hidden="true"
      >
        <Music className="h-4 w-4" />
      </div>

      {/* Song Title & Honest Marathi Status */}
      <div className="min-w-0 leading-tight">
        <p className="text-xs font-bold text-[#EDE0BA] sm:text-sm">
          {WEDDING_DATA.music.songTitle}
        </p>
        <p className="font-marathiSans text-[11px] text-[#FAF5E8]/85 sm:text-xs">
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
        className={`inline-flex shrink-0 items-center justify-center gap-1 rounded-full border border-[#EDE0BA]/75 bg-gradient-to-b from-[#DEC58B] to-[#A88236] font-marathiSans text-xs font-bold text-[#260408] shadow-[inset_0_1px_0_rgba(255,255,255,0.45)] transition-transform hover:scale-105 active:scale-95 focus:outline-none focus:ring-2 focus:ring-[#DEC58B] ${
          needsTap ? 'px-3 py-1.5 ring-1 ring-[#DEC58B]/50' : 'h-9 w-9'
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
