import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { WEDDING_DATA } from '../data/weddingData';
import { toMarathiNumber } from '../utils/marathi';
import { GoldDivider } from './TraditionalMotifs';

export default function GallerySection() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const filteredPhotos =
    activeCategory === 'all'
      ? WEDDING_DATA.galleryPhotos
      : WEDDING_DATA.galleryPhotos.filter((p) => p.category === activeCategory);

  const openLightbox = (index) => {
    setLightboxIndex(index);
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
  };

  const showPrev = () => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev - 1 + filteredPhotos.length) % filteredPhotos.length
    );
  };

  const showNext = () => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % filteredPhotos.length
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
  }, [lightboxIndex, filteredPhotos.length]);

  const currentPhoto = lightboxIndex !== null ? filteredPhotos[lightboxIndex] : null;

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
          <p className="text-sm text-maroon-700">
            छायाचित्र मोठ्या आकारात पाहण्यासाठी त्यावर स्पर्श करा
          </p>
        </motion.div>

        {/* Category Filter Tabs */}
        <div
          className="mt-7 flex flex-wrap items-center justify-center gap-2 sm:gap-2.5"
          role="tablist"
          aria-label="छायाचित्र विभाग"
        >
          {WEDDING_DATA.galleryCategories.map((cat) => {
            const isSelected = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => {
                  setActiveCategory(cat.id);
                  setLightboxIndex(null);
                }}
                className={`rounded-full border px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
                  isSelected
                    ? 'border-gold-400 bg-maroon-800 text-ivory shadow-gold'
                    : 'border-gold-400/60 bg-ivory-warm text-maroon-800 hover:bg-blush-light'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Photo Grid */}
        <motion.div
          layout
          className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredPhotos.map((photo, idx) => (
              <motion.button
                key={photo.id}
                layout
                type="button"
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.35 }}
                onClick={() => openLightbox(idx)}
                className="group relative flex flex-col overflow-hidden rounded-2xl border-2 border-gold-400/75 bg-ivory-warm text-left shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-gold-500 hover:shadow-gold focus:outline-none focus:ring-2 focus:ring-kumkum"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-ivory-cream">
                  <img
                    src={photo.src}
                    alt={photo.title}
                    loading="lazy"
                    className={`h-full w-full transition-transform duration-500 group-hover:scale-105 ${
                      photo.isPlaceholder ? 'object-contain p-1' : 'object-cover'
                    }`}
                  />
                  <div className="absolute right-3 top-3 rounded-full bg-maroon-900/75 p-2 text-ivory opacity-90 backdrop-blur-sm transition-opacity group-hover:opacity-100">
                    <Expand className="h-4 w-4" aria-hidden="true" />
                  </div>
                </div>
                <div className="p-4">
                  <span className="inline-block rounded-full bg-blush-light px-2.5 py-0.5 text-[11px] font-semibold text-kumkum">
                    {photo.categoryLabel}
                  </span>
                  <h3 className="mt-1.5 text-base font-bold text-maroon-800">
                    {photo.title}
                  </h3>
                  <p className="mt-0.5 text-xs text-maroon-700/80">{photo.caption}</p>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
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

            {filteredPhotos.length > 1 && (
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
                alt={currentPhoto.title}
                className="max-h-[68vh] w-full bg-ivory-cream object-contain"
              />
              <figcaption className="flex flex-wrap items-center justify-between gap-3 border-t border-gold-300 bg-ivory-warm px-5 py-3.5">
                <div>
                  <p className="text-base font-bold text-maroon-800">{currentPhoto.title}</p>
                  <p className="text-xs text-maroon-700">{currentPhoto.caption}</p>
                </div>
                <span className="rounded-full bg-blush-light px-3 py-1 text-xs font-bold text-kumkum">
                  {toMarathiNumber(lightboxIndex + 1)} / {toMarathiNumber(filteredPhotos.length)}
                </span>
              </figcaption>
            </motion.figure>

            {filteredPhotos.length > 1 && (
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
