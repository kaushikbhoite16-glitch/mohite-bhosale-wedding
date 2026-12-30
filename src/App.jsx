import React, { useEffect, useRef, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { WEDDING_DATA } from './data/weddingData';
import OpeningGate from './components/OpeningGate';
import NavigationBar from './components/NavigationBar';
import HeroSection from './components/HeroSection';
import MuhuratCountdown from './components/MuhuratCountdown';
import InvitationMessage from './components/InvitationMessage';
import ProfilesSection from './components/ProfilesSection';
import CeremonyTimeline from './components/CeremonyTimeline';
import GallerySection from './components/GallerySection';
import FamilySection from './components/FamilySection';
import VenueSection from './components/VenueSection';
import ClosingSection from './components/ClosingSection';
import PetalCanvas from './components/PetalCanvas';
import MusicPlayer from './components/MusicPlayer';
import CalendarModal from './components/CalendarModal';

const MUSIC_PREF_KEY = 'mohite_bhosale_music_pref';

/**
 * Load the official YouTube IFrame Player API once per session.
 */
function loadYouTubeIframeApi() {
  if (typeof window === 'undefined') return Promise.reject();
  if (window.YT && window.YT.Player) return Promise.resolve(window.YT);

  if (!window.__ytApiPromise) {
    window.__ytApiPromise = new Promise((resolve) => {
      const prevReady = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        if (typeof prevReady === 'function') prevReady();
        resolve(window.YT);
      };

      const existing = document.querySelector(
        'script[src="https://www.youtube.com/iframe_api"]'
      );
      if (!existing) {
        const tag = document.createElement('script');
        tag.src = 'https://www.youtube.com/iframe_api';
        tag.async = true;
        document.head.appendChild(tag);
      }
    });
  }

  return window.__ytApiPromise;
}

export default function App() {
  const [isOpened, setIsOpened] = useState(false);
  const [musicStatus, setMusicStatus] = useState(() => {
    if (typeof window === 'undefined') return 'ready';
    return window.sessionStorage.getItem(MUSIC_PREF_KEY) === 'paused'
      ? 'paused'
      : 'ready';
  });
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  const petalRef = useRef(null);
  const toastTimerRef = useRef(null);
  const ytContainerRef = useRef(null);
  const ytPlayerRef = useRef(null);
  const ytReadyRef = useRef(false);
  const usedFallbackRef = useRef(false);
  const statusRef = useRef(musicStatus);
  statusRef.current = musicStatus;

  const showToast = (msg) => {
    setToastMessage(msg);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToastMessage(''), 3500);
  };

  const attemptStartPlayback = () => {
    const player = ytPlayerRef.current;
    if (!player || !ytReadyRef.current) return;
    try {
      player.unMute();
      player.setVolume(80);
      player.playVideo();
    } catch {
      // Autoplay blocked or player not ready; UI remains honest until PLAYING event
    }
  };

  // Single persistent official YouTube IFrame Player API instance
  useEffect(() => {
    let isMounted = true;

    loadYouTubeIframeApi()
      .then((YT) => {
        if (!isMounted || !ytContainerRef.current || ytPlayerRef.current) return;

        ytPlayerRef.current = new YT.Player(ytContainerRef.current, {
          width: '200',
          height: '113',
          videoId: WEDDING_DATA.music.youtubeVideoId,
          playerVars: {
            autoplay: 1,
            loop: 1,
            playlist: WEDDING_DATA.music.youtubeVideoId,
            controls: 0,
            modestbranding: 1,
            rel: 0,
            playsinline: 1,
            enablejsapi: 1,
            origin: window.location.origin,
          },
          events: {
            onReady: (event) => {
              if (!isMounted) return;
              ytReadyRef.current = true;
              const pref = window.sessionStorage.getItem(MUSIC_PREF_KEY);
              if (pref !== 'paused') {
                try {
                  event.target.unMute();
                  event.target.setVolume(80);
                  event.target.playVideo();
                } catch {
                  // Browser blocked autoplay with sound; status remains 'ready'
                }
              }
            },
            onStateChange: (event) => {
              if (!isMounted) return;
              const state = event.data;
              if (state === YT.PlayerState.PLAYING) {
                setMusicStatus('playing');
                window.sessionStorage.setItem(MUSIC_PREF_KEY, 'playing');
              } else if (state === YT.PlayerState.PAUSED) {
                setMusicStatus('paused');
              } else if (state === YT.PlayerState.ENDED) {
                // Ensure continuous looping
                event.target.playVideo();
              }
            },
            onError: (event) => {
              if (!isMounted) return;
              // If primary video is blocked from embedding (101/150), fall back to second official Saregama upload
              if (
                !usedFallbackRef.current &&
                (event.data === 101 || event.data === 150) &&
                WEDDING_DATA.music.fallbackVideoId
              ) {
                usedFallbackRef.current = true;
                event.target.loadVideoById({
                  videoId: WEDDING_DATA.music.fallbackVideoId,
                });
                return;
              }
              setMusicStatus('ready');
              showToast(WEDDING_DATA.music.errorToast);
            },
          },
        });
      })
      .catch(() => {
        if (isMounted) setMusicStatus('ready');
      });

    return () => {
      isMounted = false;
      if (ytPlayerRef.current && typeof ytPlayerRef.current.destroy === 'function') {
        ytPlayerRef.current.destroy();
        ytPlayerRef.current = null;
        ytReadyRef.current = false;
      }
    };
  }, []);

  // If browser blocked autoplay, start music immediately on visitor's first interaction
  useEffect(() => {
    const handleFirstInteraction = (e) => {
      if (statusRef.current === 'playing' || statusRef.current === 'paused') {
        return;
      }
      const pref = window.sessionStorage.getItem(MUSIC_PREF_KEY);
      if (pref === 'paused') return;

      // Avoid double-triggering if user clicked inside the MusicPlayer toggle button itself
      const musicRegion = e.target?.closest?.('[aria-label="पार्श्वसंगीत नियंत्रक"]');
      if (musicRegion) return;

      attemptStartPlayback();
    };

    window.addEventListener('pointerdown', handleFirstInteraction, { passive: true });
    window.addEventListener('keydown', handleFirstInteraction, { passive: true });
    return () => {
      window.removeEventListener('pointerdown', handleFirstInteraction);
      window.removeEventListener('keydown', handleFirstInteraction);
    };
  }, []);

  const handleOpenStart = () => {
    const pref = window.sessionStorage.getItem(MUSIC_PREF_KEY);
    if (pref !== 'paused' && statusRef.current !== 'playing') {
      attemptStartPlayback();
    }
  };

  const handleInvitationOpen = () => {
    setIsOpened(true);
  };

  const handleToggleMusic = () => {
    const player = ytPlayerRef.current;
    if (!player || !ytReadyRef.current) {
      showToast('पार्श्वसंगीत तयार होत आहे, कृपया पुन्हा प्रयत्न करा.');
      return;
    }

    if (musicStatus === 'playing') {
      player.pauseVideo();
      setMusicStatus('paused');
      window.sessionStorage.setItem(MUSIC_PREF_KEY, 'paused');
    } else {
      window.sessionStorage.setItem(MUSIC_PREF_KEY, 'playing');
      attemptStartPlayback();
    }
  };

  const handleShowerAkshata = () => {
    petalRef.current?.burst();
    showToast(WEDDING_DATA.originalMessage.akshataToast);
  };

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(WEDDING_DATA.venue.fullAddress);
      showToast('विवाह स्थळाचा पत्ता कॉपी केला आहे!');
    } catch {
      showToast('पत्ता कॉपी करता आला नाही.');
    }
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      showToast('निमंत्रणाची लिंक कॉपी केली आहे!');
    } catch {
      showToast('लिंक कॉपी करता आली नाही.');
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-ivory text-maroon-900">
        {/* Single Persistent Official YouTube IFrame Player (kept off-viewport so it never obscures UI) */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed -left-[9999px] top-0 h-[113px] w-[200px] overflow-hidden opacity-0"
        >
          <div ref={ytContainerRef} />
        </div>

        {/* Opening Animation Gate */}
        <OpeningGate
          isOpen={isOpened}
          onOpenStart={handleOpenStart}
          onOpen={handleInvitationOpen}
        />

        {/* Gentle Falling Flower Petals */}
        <PetalCanvas ref={petalRef} active={isOpened} />

        {/* Navigation */}
        <NavigationBar />

        {/* Main Content */}
        <main>
          <HeroSection />
          <MuhuratCountdown onOpenCalendar={() => setIsCalendarOpen(true)} />
          <InvitationMessage onShowerAkshata={handleShowerAkshata} />
          <ProfilesSection />
          <CeremonyTimeline />
          <GallerySection />
          <FamilySection />
          <VenueSection onCopyAddress={handleCopyAddress} />
        </main>

        <ClosingSection onCopyLink={handleCopyLink} />

        {/* Floating Mangal Rang Music Player (displayed immediately even if autoplay is blocked) */}
        <MusicPlayer
          status={musicStatus}
          isOpeningOpen={!isOpened}
          onToggle={handleToggleMusic}
        />

        {/* Calendar Sheet Modal */}
        <CalendarModal
          isOpen={isCalendarOpen}
          onClose={() => setIsCalendarOpen(false)}
          onSavedToast={showToast}
        />

        {/* Marathi Status Toast */}
        {toastMessage && (
          <div
            role="status"
            aria-live="polite"
            className="fixed bottom-32 left-1/2 z-[70] -translate-x-1/2 rounded-full border border-gold-400 bg-maroon-900 px-5 py-2.5 text-center text-xs font-semibold text-ivory shadow-xl sm:bottom-8 sm:text-sm"
          >
            {toastMessage}
          </div>
        )}
      </div>
    </MotionConfig>
  );
}
