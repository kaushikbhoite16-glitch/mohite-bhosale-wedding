import React, { useEffect, useRef } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

/**
 * पारंपरिक राग भूपालीवर आधारित सौम्य वाद्यसंगीत (Web Audio API)
 * कोणतीही बाह्य फाइल तुटण्याचा धोका नाही व केवळ वापरकर्त्याच्या स्पर्शानंतरच सुरू होते.
 */
const BHUPALI_NOTES = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25, 440.0, 392.0, 329.63, 293.66];

export default function MusicPlayer({ isPlaying, onToggle }) {
  const ctxRef = useRef(null);
  const intervalRef = useRef(null);
  const masterGainRef = useRef(null);
  const droneOscsRef = useRef([]);
  const stepRef = useRef(0);

  const stopAudioEngine = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    droneOscsRef.current.forEach((osc) => {
      try {
        osc.stop();
        osc.disconnect();
      } catch {
        // Ignore already stopped oscillators
      }
    });
    droneOscsRef.current = [];
    if (ctxRef.current && ctxRef.current.state === 'running') {
      ctxRef.current.suspend().catch(() => {});
    }
  };

  const startAudioEngine = async () => {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;

    if (!ctxRef.current) {
      ctxRef.current = new AudioCtx();
    }
    const ctx = ctxRef.current;

    if (ctx.state === 'suspended') {
      await ctx.resume();
    }

    if (!masterGainRef.current) {
      const master = ctx.createGain();
      master.gain.setValueAtTime(0.18, ctx.currentTime);
      master.connect(ctx.destination);
      masterGainRef.current = master;
    }

    // Soft Tanpura Drone (Sa - Pa)
    if (droneOscsRef.current.length === 0) {
      const droneFreqs = [130.81, 196.0];
      droneFreqs.forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = i === 0 ? 'sine' : 'triangle';
        osc.frequency.setValueAtTime(freq, ctx.currentTime);
        gain.gain.setValueAtTime(i === 0 ? 0.08 : 0.04, ctx.currentTime);
        osc.connect(gain);
        gain.connect(masterGainRef.current);
        osc.start();
        droneOscsRef.current.push(osc);
      });
    }

    // Gentle melody bell/flute notes
    const playNote = () => {
      if (!ctxRef.current || ctxRef.current.state !== 'running') return;
      const now = ctx.currentTime;
      const freq = BHUPALI_NOTES[stepRef.current % BHUPALI_NOTES.length];
      stepRef.current += 1;

      const osc = ctx.createOscillator();
      const noteGain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);

      noteGain.gain.setValueAtTime(0.0001, now);
      noteGain.gain.exponentialRampToValueAtTime(0.14, now + 0.18);
      noteGain.gain.exponentialRampToValueAtTime(0.0001, now + 1.55);

      osc.connect(noteGain);
      noteGain.connect(masterGainRef.current);

      osc.start(now);
      osc.stop(now + 1.6);
    };

    playNote();
    if (!intervalRef.current) {
      intervalRef.current = setInterval(playNote, 1350);
    }
  };

  useEffect(() => {
    if (isPlaying) {
      startAudioEngine().catch(() => {});
    } else {
      stopAudioEngine();
    }
    return () => {
      stopAudioEngine();
    };
  }, [isPlaying]);

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={isPlaying}
      aria-label={isPlaying ? 'पार्श्वसंगीत बंद करा' : 'पार्श्वसंगीत सुरू करा'}
      className={`fixed bottom-20 right-4 z-40 inline-flex items-center gap-2 rounded-full border px-3.5 py-2.5 text-xs font-bold shadow-gold transition-all sm:bottom-6 sm:right-6 sm:text-sm ${
        isPlaying
          ? 'border-gold-300 bg-maroon-800 text-ivory'
          : 'border-gold-500 bg-ivory-warm text-maroon-800 hover:bg-blush-light'
      }`}
    >
      {isPlaying ? (
        <>
          <Volume2 className="h-4 w-4 animate-pulse text-gold-300" aria-hidden="true" />
          <span className="hidden sm:inline">पार्श्वसंगीत सुरू</span>
        </>
      ) : (
        <>
          <VolumeX className="h-4 w-4 text-kumkum" aria-hidden="true" />
          <span className="hidden sm:inline">पार्श्वसंगीत बंद</span>
        </>
      )}
    </button>
  );
}
