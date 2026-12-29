import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, CalendarPlus, Clock, MapPin, Navigation } from 'lucide-react';
import { WEDDING_DATA } from '../data/weddingData';
import { toMarathiNumber } from '../utils/marathi';
import { GoldDivider, KalashIllustration } from './TraditionalMotifs';

function getRemainingTime(targetIso) {
  const target = new Date(targetIso).getTime();
  const now = Date.now();
  const diff = target - now;

  if (diff <= 0) {
    return { completed: true, days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  return { completed: false, days, hours, minutes, seconds };
}

export default function MuhuratCountdown({ onOpenCalendar }) {
  const [timeLeft, setTimeLeft] = useState(() =>
    getRemainingTime(WEDDING_DATA.dateAndTime.isoDateTimeIST)
  );

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(getRemainingTime(WEDDING_DATA.dateAndTime.isoDateTimeIST));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const units = [
    { key: 'days', label: 'दिवस', value: toMarathiNumber(timeLeft.days, 2) },
    { key: 'hours', label: 'तास', value: toMarathiNumber(timeLeft.hours, 2) },
    { key: 'minutes', label: 'मिनिटे', value: toMarathiNumber(timeLeft.minutes, 2) },
    { key: 'seconds', label: 'सेकंद', value: toMarathiNumber(timeLeft.seconds, 2) },
  ];

  return (
    <section id="muhurat" className="relative py-14 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <div className="flex justify-center">
            <KalashIllustration className="h-14 w-14" />
          </div>
          <p className="mt-2 text-sm font-semibold text-kumkum">शुभदिनाची नोंद ठेवा</p>
          <h2 className="mt-1 text-3xl font-bold text-maroon-800 sm:text-4xl">
            विवाह शुभमुहूर्त व स्थळ
          </h2>
          <GoldDivider className="my-3 h-7 w-56" />
        </motion.div>

        {/* Three Key Cards (matching reference layout) */}
        <div className="mt-8 grid gap-5 sm:grid-cols-3">
          {/* Date Card */}
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col items-center rounded-2xl border border-gold-400/70 bg-ivory-warm p-6 text-center shadow-card"
          >
            <Calendar className="h-7 w-7 text-kumkum" aria-hidden="true" />
            <p className="mt-3 text-xs font-semibold text-gold-800">दिनांक</p>
            <p className="mt-2 text-5xl font-bold text-gold-foil">
              {WEDDING_DATA.dateAndTime.dayNumber}
            </p>
            <p className="mt-1 text-lg font-bold text-maroon-800">
              {WEDDING_DATA.dateAndTime.monthYear}
            </p>
            <p className="mt-1 text-sm font-medium text-maroon-700">
              {WEDDING_DATA.dateAndTime.weekday}
            </p>
          </motion.article>

          {/* Shubh Muhurat Card (Royal Maroon Highlight) */}
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex flex-col items-center rounded-2xl border-2 border-gold-400 bg-maroon-royal p-6 text-center text-ivory shadow-card"
          >
            <Clock className="h-7 w-7 text-gold-300" aria-hidden="true" />
            <p className="mt-3 text-xs font-semibold text-gold-200">शुभमुहूर्त</p>
            <p className="mt-2 text-4xl font-bold text-gold-light sm:text-5xl">
              {WEDDING_DATA.dateAndTime.muhuratTime}
            </p>
            <p className="mt-1 text-lg font-bold text-gold-100">
              {WEDDING_DATA.dateAndTime.muhuratPeriod}
            </p>
            <p className="mt-1 text-xs text-blush sm:text-sm">
              {WEDDING_DATA.dateAndTime.muhuratFull}
            </p>
          </motion.article>

          {/* Venue Card */}
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-col items-center rounded-2xl border border-gold-400/70 bg-ivory-warm p-6 text-center shadow-card"
          >
            <MapPin className="h-7 w-7 text-kumkum" aria-hidden="true" />
            <p className="mt-3 text-xs font-semibold text-gold-800">विवाह स्थळ</p>
            <h3 className="mt-2 text-xl font-bold text-maroon-800">
              {WEDDING_DATA.venue.name}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-maroon-700">
              एस.टी. डेपो शेजारी, तडवळे रोड, कोरेगाव, ता. कोरेगाव, जि. सातारा.
            </p>
          </motion.article>
        </div>

        {/* Action Buttons */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={onOpenCalendar}
            className="inline-flex items-center gap-2.5 rounded-full border border-gold-300 bg-gradient-to-r from-maroon-800 via-kumkum to-maroon-800 px-6 py-3 text-sm font-bold text-ivory shadow-gold transition-transform hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-gold-500 sm:text-base"
          >
            <CalendarPlus className="h-5 w-5 text-gold-300" aria-hidden="true" />
            <span>विवाहाची तारीख दिनदर्शिकेत जोडा</span>
          </button>

          <a
            href={WEDDING_DATA.venue.googleMapsDirectionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 rounded-full border border-gold-500 bg-ivory-warm px-6 py-3 text-sm font-bold text-maroon-800 shadow-sm transition-colors hover:bg-blush-light sm:text-base"
          >
            <Navigation className="h-5 w-5 text-kumkum" aria-hidden="true" />
            <span>Google Maps मार्गदर्शन</span>
          </a>
        </div>

        {/* Live IST Countdown */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mt-10 rounded-3xl border border-gold-400/70 bg-ivory-warm/90 p-6 text-center shadow-card sm:p-8"
        >
          <p className="text-base font-bold text-maroon-800 sm:text-lg">
            शुभविवाहास राहिलेला वेळ (भारतीय प्रमाणवेळ)
          </p>
          <p className="mt-1 text-xs text-gold-900 sm:text-sm">
            २६ जानेवारी २०२७, सायंकाळी ५:११ वा.
          </p>

          {timeLeft.completed ? (
            <div className="mt-5 rounded-2xl border border-gold-400 bg-blush-light/60 p-5 text-base font-semibold leading-relaxed text-maroon-800 sm:text-lg">
              {WEDDING_DATA.dateAndTime.completedMessage}
            </div>
          ) : (
            <div
              className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-5"
              role="timer"
              aria-live="off"
              aria-label="शुभविवाहाची उलट गणना"
            >
              {units.map((unit) => (
                <div
                  key={unit.key}
                  className="rounded-2xl border border-gold-400/60 bg-gradient-to-b from-ivory to-ivory-cream px-3 py-4 shadow-innerGold"
                >
                  <div className="text-3xl font-extrabold text-maroon-800 sm:text-4xl">
                    {unit.value}
                  </div>
                  <div className="mt-1 text-xs font-semibold text-kumkum sm:text-sm">
                    {unit.label}
                  </div>
                </div>
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
