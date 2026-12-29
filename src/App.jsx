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

export default function App() {
  const [isOpened, setIsOpened] = useState(false);
  const [musicStatus, setMusicStatus] = useState(() => {
    if (typeof window === 'undefined') return 'stopped';
    return window.sessionStorage.getItem(MUSIC_PREF_KEY) === 'paused'
      ? 'paused'
      : 'stopped';
  });
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const petalRef = useRef(null);
  const toastTimerRef = useRef(null);
  const audioRef = useRef(null);

  const showToast = (msg) => {
    setToastMessage(msg);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToastMessage(''), 3500);
  };

  const playKudmayi = async (notifyIfMissing = false) => {
    const audio = audioRef.current;
    if (!audio) return;

    try {
      await audio.play();
      setMusicStatus('playing');
      window.sessionStorage.setItem(MUSIC_PREF_KEY, 'playing');
    } catch {
      setMusicStatus((prev) => (prev === 'playing' ? 'paused' : prev));
      if (notifyIfMissing) {
        showToast(WEDDING_DATA.music.missingFileToast);
      }
    }
  };

  const pauseKudmayi = () => {
    const audio = audioRef.current;
    if (audio && !audio.paused) {
      audio.pause();
    }
    setMusicStatus('paused');
    window.sessionStorage.setItem(MUSIC_PREF_KEY, 'paused');
  };

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return undefined;

    const handleEnded = () => {
      if (!audio.loop) setMusicStatus('stopped');
    };

    const handleError = () => {
      setMusicStatus((prev) => (prev === 'playing' ? 'stopped' : prev));
    };

    audio.addEventListener('ended', handleEnded);
    audio.addEventListener('error', handleError);
    return () => {
      audio.removeEventListener('ended', handleEnded);
      audio.removeEventListener('error', handleError);
    };
  }, []);

  const handleOpenStart = () => {
    const savedPref = window.sessionStorage.getItem(MUSIC_PREF_KEY);
    if (savedPref !== 'paused') {
      playKudmayi(false);
    }
  };

  const handleInvitationOpen = () => {
    setIsOpened(true);
  };

  const handleToggleMusic = () => {
    if (musicStatus === 'playing') {
      pauseKudmayi();
    } else {
      playKudmayi(true);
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
        {/* Single Persistent Audio Instance for "कुडमयी" */}
        <audio
          ref={audioRef}
          src={WEDDING_DATA.music.src}
          loop
          preload="none"
        />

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

        {/* Floating Kudmayi Music Player */}
        {isOpened && (
          <MusicPlayer status={musicStatus} onToggle={handleToggleMusic} />
        )}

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
            className="fixed bottom-32 left-1/2 z-50 -translate-x-1/2 rounded-full border border-gold-400 bg-maroon-900 px-5 py-2.5 text-center text-xs font-semibold text-ivory shadow-xl sm:bottom-8 sm:text-sm"
          >
            {toastMessage}
          </div>
        )}
      </div>
    </MotionConfig>
  );
}
