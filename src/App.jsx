import React, { useRef, useState } from 'react';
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

export default function App() {
  const [isOpened, setIsOpened] = useState(false);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const petalRef = useRef(null);
  const toastTimerRef = useRef(null);

  const showToast = (msg) => {
    setToastMessage(msg);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToastMessage(''), 3200);
  };

  const handleInvitationOpen = () => {
    setIsOpened(true);
    setIsMusicPlaying(true);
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
        {/* Opening Animation Gate */}
        <OpeningGate isOpen={isOpened} onOpen={handleInvitationOpen} />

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

        {/* Background Music Toggle (starts only after user interaction) */}
        {isOpened && (
          <MusicPlayer
            isPlaying={isMusicPlaying}
            onToggle={() => setIsMusicPlaying((prev) => !prev)}
          />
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
            className="fixed bottom-20 left-1/2 z-50 -translate-x-1/2 rounded-full border border-gold-400 bg-maroon-900 px-5 py-2.5 text-center text-xs font-semibold text-ivory shadow-xl sm:bottom-8 sm:text-sm"
          >
            {toastMessage}
          </div>
        )}
      </div>
    </MotionConfig>
  );
}
