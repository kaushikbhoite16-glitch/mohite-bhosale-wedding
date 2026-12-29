import React from 'react';
import { motion } from 'framer-motion';
import { Copy, ExternalLink, MapPin, Navigation } from 'lucide-react';
import { WEDDING_DATA } from '../data/weddingData';
import { GoldDivider } from './TraditionalMotifs';

export default function VenueSection({ onCopyAddress }) {
  return (
    <section id="venue" className="relative py-14 sm:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <p className="text-sm font-semibold text-kumkum">शुभस्थळ व मार्गदर्शक</p>
          <h2 className="mt-1 text-3xl font-bold text-maroon-800 sm:text-4xl">
            {WEDDING_DATA.venue.title}
          </h2>
          <GoldDivider className="my-3 h-7 w-56" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65 }}
          className="mt-8 overflow-hidden rounded-3xl border-2 border-gold-500/80 bg-ivory-warm shadow-card"
        >
          {/* Venue Artwork */}
          <div className="relative border-b border-gold-300 bg-ivory">
            <img
              src={WEDDING_DATA.venue.image}
              alt={WEDDING_DATA.venue.imageAlt}
              className="aspect-[16/9] w-full object-cover"
            />
          </div>

          <div className="p-6 text-center sm:p-10">
            {/* Stylized Local Route Sketch */}
            <div className="mx-auto mb-6 max-w-md rounded-2xl border border-gold-300 bg-ivory px-4 py-3">
              <svg viewBox="0 0 320 74" className="h-16 w-full" aria-hidden="true">
                <path
                  d="M24 50 C100 50, 110 26, 175 30 C235 34, 245 48, 296 24"
                  fill="none"
                  stroke="#C89E44"
                  strokeWidth="3"
                  strokeDasharray="6 4"
                />
                <circle cx="24" cy="50" r="5" fill="#946E22" />
                <circle cx="165" cy="30" r="4.5" fill="#946E22" />
                <circle cx="296" cy="24" r="6" fill="#A3242C" />
                <text
                  x="24"
                  y="68"
                  textAnchor="start"
                  fill="#5B0E14"
                  fontSize="11"
                  fontWeight="600"
                >
                  एस.टी. डेपो, कोरेगाव
                </text>
                <text
                  x="165"
                  y="18"
                  textAnchor="middle"
                  fill="#946E22"
                  fontSize="11"
                  fontWeight="600"
                >
                  तडवळे रोड
                </text>
                <text
                  x="298"
                  y="68"
                  textAnchor="end"
                  fill="#A3242C"
                  fontSize="11"
                  fontWeight="700"
                >
                  शिवरत्न मंगल कार्यालय
                </text>
              </svg>
            </div>

            <div className="inline-flex items-center justify-center rounded-full bg-blush-light p-3 text-kumkum">
              <MapPin className="h-6 w-6" aria-hidden="true" />
            </div>

            <h3 className="mt-3 text-2xl font-bold text-maroon-800 sm:text-3xl">
              {WEDDING_DATA.venue.name}
            </h3>

            <address className="mt-3 space-y-1 text-base not-italic leading-relaxed text-maroon-800 sm:text-lg">
              {WEDDING_DATA.venue.addressLines.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </address>

            {/* Action Buttons */}
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
              <a
                href={WEDDING_DATA.venue.googleMapsPlaceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-gold-400 bg-ivory px-5 py-2.5 text-sm font-bold text-maroon-800 shadow-sm transition-colors hover:bg-blush-light"
              >
                <ExternalLink className="h-4 w-4 text-kumkum" aria-hidden="true" />
                <span>Google Maps वर स्थळ पहा</span>
              </a>

              <a
                href={WEDDING_DATA.venue.googleMapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-gold-300 bg-gradient-to-r from-maroon-800 via-kumkum to-maroon-800 px-6 py-2.5 text-sm font-bold text-ivory shadow-gold transition-transform hover:scale-[1.02]"
              >
                <Navigation className="h-4 w-4 text-gold-300" aria-hidden="true" />
                <span>मार्ग दाखवा</span>
              </a>

              <button
                type="button"
                onClick={onCopyAddress}
                className="inline-flex items-center gap-2 rounded-full border border-gold-400 bg-ivory-cream px-5 py-2.5 text-sm font-bold text-maroon-800 transition-colors hover:bg-gold-100"
              >
                <Copy className="h-4 w-4 text-gold-800" aria-hidden="true" />
                <span>पत्ता कॉपी करा</span>
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
