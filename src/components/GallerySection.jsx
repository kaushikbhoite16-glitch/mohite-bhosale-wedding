import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { WEDDING_DATA } from '../data/weddingData';
import { toMarathiNumber } from '../utils/marathi';
import { GoldDivider } from './TraditionalMotifs';
import cornerFloralOriginal from '../assets/images/corner-floral-original.png';

export default function GallerySection() {
  const photos = WEDDING_DATA.galleryPhotos;
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const openLightbox = (index) => setLightboxIndex(index);
  const closeLightbox = () => setLightboxIndex(null);

  const showPrev = () => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev - 1 + photos.length) % photos.length
    );
  };

  const showNext = () => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % photos.length
    );
  };

  useEffect(() => {
    if (lightboxIndex === null) return undefined;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, photos.length]);

  const currentPhoto = lightboxIndex !== null ? photos[lightboxIndex] : null;

  return (
    <section id="gallery" className="relative py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <p className="text-sm font-semibold text-kumkum">
            {WEDDING_DATA.gallerySubtitle}
          </p>
          <h2 className="mt-1 text-3xl font-bold text-maroon-800 sm:text-4xl">
            छायाचित्र दालन
          </h2>
          <GoldDivider className="my-3 h-7 w-56" />
        </motion.div>

        {/* Combined Bride & Groom Gallery */}
        {photos.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="mx-auto mt-8 max-w-2xl"
          >
            <div className="rounded-xl border-2 border-[#C89E44] bg-[#FFFDF7] p-2 shadow-card sm:p-3">
              <div className="relative rounded-lg border border-[#72131B]/75 bg-gradient-to-b from-[#FFFDF7] via-[#FBF6EA]/80 to-[#FFFDF7] px-6 py-12 text-center sm:px-12 sm:py-16">
                <img
                  src={cornerFloralOriginal}
                  alt=""
                  aria-hidden="true"
                  className="pointer-events-none absolute left-1.5 top-1.5 h-10 w-10 object-contain opacity-85 sm:left-2.5 sm:top-2.5 sm:h-14 sm:w-14"
                />
                <img
                  src={cornerFloralOriginal}
                  alt=""
                  aria-hidden="true"
                  className="pointer-events-none absolute right-1.5 top-1.5 h-10 w-10 -scale-x-100 object-contain opacity-85 sm:right-2.5 sm:top-2.5 sm:h-14 sm:w-14"
                />
                <img
                  src={cornerFloralOriginal}
                  alt=""
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-1.5 left-1.5 h-10 w-10 -scale-y-100 object-contain opacity-85 sm:bottom-2.5 sm:left-2.5 sm:h-14 sm:w-14"
                />
                <img
                  src={cornerFloralOriginal}
                  alt=""
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-1.5 right-1.5 h-10 w-10 -scale-x-100 -scale-y-100 object-contain opacity-85 sm:bottom-2.5 sm:right-2.5 sm:h-14 sm:w-14"
                />

                <div className="relative mx-auto flex max-w-md flex-col items-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#C89E44] bg-[#FBF6EA] text-[#851A21] shadow-sm">
                    <Camera className="h-7 w-7" aria-hidden="true" />
                  </div>

                  <h3 className="mt-5 font-marathi text-xl font-bold text-[#5B0E14] sm:text-2xl">
                    {WEDDING_DATA.bride.fullName} व {WEDDING_DATA.groom.fullName}
                  </h3>

                  <p className="mt-2.5 font-marathi text-sm leading-relaxed text-[#72131B] sm:text-base">
                    वधू-वरांची एकत्रित छायाचित्रे लवकरच येथे जोडली जातील.
                  </p>

                  <span className="mt-4 inline-block rounded-full border border-[#C89E44]/70 bg-[#FBF6EA] px-4 py-1 font-marathiSans text-xs font-semibold text-[#946E22]">
                    एकत्रित मंगल आठवणींचा संग्रह
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        ) : (
          <>
            <p className="text-center text-sm text-maroon-700">
              छायाचित्र मोठ्या आकारात पाहण्यासाठी त्यावर स्पर्श करा
            </p>
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {photos.map((photo, idx) => (
                <motion.button
                  key={photo.id}
                  type="button"
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.45, delay: idx * 0.05 }}
                  onClick={() => openLightbox(idx)}
                  className="group relative flex flex-col overflow-hidden rounded-2xl border-2 border-gold-400/80 bg-ivory-warm text-left shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-gold-500 hover:shadow-gold focus:outline-none focus:ring-2 focus:ring-kumkum"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-ivory-cream">
                    <img
                      src={photo.src}
                      alt={photo.title || 'वधू-वरांचे एकत्रित छायाचित्र'}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute right-3 top-3 rounded-full bg-maroon-900/75 p-2 text-ivory opacity-90 backdrop-blur-sm transition-opacity group-hover:opacity-100">
                      <Expand className="h-4 w-4" aria-hidden="true" />
                    </div>
                  </div>
                  {(photo.title || photo.caption) && (
                    <div className="p-4">
                      {photo.title && (
                        <h3 className="text-base font-bold text-maroon-800">
                          {photo.title}
                        </h3>
                      )}
                      {photo.caption && (
                        <p className="mt-0.5 text-xs text-maroon-700/85">
                          {photo.caption}
                        </p>
                      )}
                    </div>
                  )}
                </motion.button>
              ))}
            </div>
          </>
        )}
      </div>

      {/* Fullscreen Lightbox */}
      <AnimatePresence>
        {currentPhoto && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="छायाचित्र पूर्ण स्क्रीन पूर्वावलोकन"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-maroon-950/95 p-4 backdrop-blur-sm"
            onClick={closeLightbox}
          >
            <button
              type="button"
              onClick={closeLightbox}
              aria-label="पूर्वावलोकन बंद करा"
              className="absolute right-4 top-4 z-20 rounded-full border border-gold-400/50 bg-maroon-900/80 p-2.5 text-ivory hover:bg-kumkum"
            >
              <X className="h-6 w-6" />
            </button>

            {photos.length > 1 && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  showPrev();
                }}
                aria-label="मागील छायाचित्र"
                className="absolute left-3 top-1/2 z-20 -translate-y-1/2 rounded-full border border-gold-400/50 bg-maroon-900/80 p-3 text-ivory hover:bg-kumkum sm:left-6"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
            )}

            <motion.figure
              key={currentPhoto.id}
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[88vh] w-full max-w-3xl overflow-hidden rounded-2xl border-2 border-gold-400 bg-ivory-warm shadow-2xl"
            >
              <img
                src={currentPhoto.src}
                alt={currentPhoto.title || 'वधू-वरांचे एकत्रित छायाचित्र'}
                className="max-h-[70vh] w-full bg-ivory-cream object-contain"
              />
              <figcaption className="flex flex-wrap items-center justify-between gap-3 border-t border-gold-300 bg-ivory-warm px-5 py-3.5">
                <div>
                  <p className="text-base font-bold text-maroon-800">
                    {currentPhoto.title || `${WEDDING_DATA.bride.shortName} व ${WEDDING_DATA.groom.shortName}`}
                  </p>
                  {currentPhoto.caption && (
                    <p className="text-xs text-maroon-700">{currentPhoto.caption}</p>
                  )}
                </div>
                <span className="rounded-full bg-blush-light px-3 py-1 text-xs font-bold text-kumkum">
                  {toMarathiNumber(lightboxIndex + 1)} / {toMarathiNumber(photos.length)}
                </span>
              </figcaption>
            </motion.figure>

            {photos.length > 1 && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  showNext();
                }}
                aria-label="पुढील छायाचित्र"
                className="absolute right-3 top-1/2 z-20 -translate-y-1/2 rounded-full border border-gold-400/50 bg-maroon-900/80 p-3 text-ivory hover:bg-kumkum sm:right-6"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
