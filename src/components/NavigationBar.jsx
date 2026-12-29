import React, { useEffect, useState } from 'react';
import {
  Calendar,
  Heart,
  Home,
  Images,
  MapPin,
  Menu,
  Share2,
  Users,
  X,
} from 'lucide-react';
import { WEDDING_DATA } from '../data/weddingData';
import { getWhatsAppShareUrl } from '../utils/marathi';

const NAV_LINKS = [
  { href: '#home', label: 'मुख्य', icon: Home },
  { href: '#profiles', label: 'परिचय', icon: Heart },
  { href: '#ceremonies', label: 'कार्यक्रम', icon: Calendar },
  { href: '#gallery', label: 'दालन', icon: Images },
  { href: '#family', label: 'परिवार', icon: Users },
  { href: '#venue', label: 'स्थळ', icon: MapPin },
];

export default function NavigationBar() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setScrollProgress(0);
        return;
      }
      const pct = Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100));
      setScrollProgress(pct);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const shareUrl = typeof window !== 'undefined' ? window.location.href : '';
  const whatsappHref = getWhatsAppShareUrl(
    WEDDING_DATA.closing.whatsappMessage,
    shareUrl
  );

  return (
    <>
      {/* Top Sticky Header */}
      <header className="sticky top-0 z-40 border-b border-gold-400/50 bg-ivory/90 backdrop-blur-md">
        {/* Scroll Progress Bar */}
        <div
          aria-hidden="true"
          className="h-1 bg-gradient-to-r from-maroon-800 via-gold-500 to-kumkum transition-[width] duration-150"
          style={{ width: `${scrollProgress}%` }}
        />

        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-2.5 sm:px-6">
          <a
            href="#home"
            className="flex items-center gap-2 font-bold text-maroon-800"
          >
            <span className="inline-flex h-8 items-center justify-center whitespace-nowrap rounded-full border border-gold-500 bg-maroon-800 px-2.5 text-xs text-gold-200">
              {WEDDING_DATA.meta.headerMonogram}
            </span>
            <span className="text-sm sm:text-base">
              {WEDDING_DATA.meta.mainTitle}
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-5 md:flex" aria-label="मुख्य नेव्हिगेशन">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-semibold text-maroon-800 transition-colors hover:text-kumkum"
              >
                {link.label}
              </a>
            ))}
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-maroon-800 px-4 py-1.5 text-xs font-bold text-ivory transition-colors hover:bg-kumkum"
            >
              <Share2 className="h-3.5 w-3.5 text-gold-300" aria-hidden="true" />
              <span>निमंत्रण पाठवा</span>
            </a>
          </nav>

          {/* Mobile Drawer Trigger */}
          <button
            type="button"
            onClick={() => setDrawerOpen((prev) => !prev)}
            aria-expanded={drawerOpen}
            aria-label={drawerOpen ? 'मेनू बंद करा' : 'मेनू उघडा'}
            className="rounded-lg border border-gold-400/70 bg-ivory-warm p-2 text-maroon-800 md:hidden"
          >
            {drawerOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile Dropdown Menu */}
        {drawerOpen && (
          <nav
            aria-label="मोबाईल मेनू"
            className="border-t border-gold-300 bg-ivory-warm px-4 py-3 md:hidden"
          >
            <div className="grid grid-cols-2 gap-2">
              {NAV_LINKS.map((link) => {
                const Icon = link.icon;
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setDrawerOpen(false)}
                    className="flex items-center gap-2 rounded-xl border border-gold-200 bg-ivory px-3 py-2 text-sm font-semibold text-maroon-800"
                  >
                    <Icon className="h-4 w-4 text-kumkum" aria-hidden="true" />
                    <span>{link.label}</span>
                  </a>
                );
              })}
            </div>
          </nav>
        )}
      </header>

      {/* Dedicated Mobile Bottom Dock Navigation */}
      <nav
        aria-label="मोबाईल जलद नेव्हिगेशन"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-gold-400/70 bg-ivory-warm/95 px-2 py-1.5 backdrop-blur-md md:hidden"
      >
        <div className="grid grid-cols-5 gap-1">
          {NAV_LINKS.filter((l) => l.href !== '#family').map((link) => {
            const Icon = link.icon;
            return (
              <a
                key={link.href}
                href={link.href}
                className="flex flex-col items-center justify-center rounded-lg py-1 text-[11px] font-semibold text-maroon-800 active:bg-blush-light"
              >
                <Icon className="h-4 w-4 text-kumkum" aria-hidden="true" />
                <span className="mt-0.5">{link.label}</span>
              </a>
            );
          })}
        </div>
      </nav>
    </>
  );
}
