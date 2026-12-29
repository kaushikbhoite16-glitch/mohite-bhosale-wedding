import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CalendarCheck, CalendarPlus, Download, X } from 'lucide-react';
import { WEDDING_DATA } from '../data/weddingData';
import { downloadIcsFile, getGoogleCalendarUrl } from '../utils/marathi';
import { KalashIllustration } from './TraditionalMotifs';

export default function CalendarModal({ isOpen, onClose, onSavedToast }) {
  const eventPayload = {
    title: 'मोहिते × भोसले शुभविवाह — चि. सौ. कां. ऋतिका व चि. प्रतिक',
    description:
      'साखरपान समारंभ: दुपारी ११:०० वा. | हळदी समारंभ: दुपारी १२:५५ वा. | शुभविवाह मुहूर्त: सायंकाळी ५:११ वा. — आपली स्नेहपूर्ण उपस्थिती प्रार्थनीय आहे.',
    location: WEDDING_DATA.venue.fullAddress,
    startUtc: WEDDING_DATA.dateAndTime.calendarStartUtc,
    endUtc: WEDDING_DATA.dateAndTime.calendarEndUtc,
    filename: 'mohite-bhosale-shubhvivah.ics',
  };

  const googleUrl = getGoogleCalendarUrl(eventPayload);

  const handleDownloadIcs = () => {
    downloadIcsFile(eventPayload);
    onSavedToast('दिनदर्शिका फाइल (.ics) डाउनलोड केली आहे!');
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="calendar-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-end justify-center bg-maroon-950/75 p-0 backdrop-blur-sm sm:items-center sm:p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ y: 60, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 60, opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md rounded-t-3xl border-2 border-gold-400 bg-ivory-warm p-6 text-center shadow-2xl sm:rounded-3xl sm:p-7"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="बंद करा"
              className="absolute right-4 top-4 rounded-full p-2 text-maroon-800 hover:bg-blush-light"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="flex justify-center">
              <KalashIllustration className="h-14 w-14" />
            </div>

            <h2
              id="calendar-modal-title"
              className="mt-2 text-2xl font-bold text-maroon-800"
            >
              विवाहाची तारीख दिनदर्शिकेत जोडा
            </h2>
            <p className="mt-1 text-sm text-kumkum">
              {WEDDING_DATA.dateAndTime.fullDate} · {WEDDING_DATA.meta.muhuratBadge}
            </p>

            <div className="mt-6 space-y-3 text-left">
              <a
                href={googleUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={onClose}
                className="flex items-center gap-3.5 rounded-2xl border border-gold-400 bg-ivory p-4 transition-colors hover:bg-blush-light"
              >
                <div className="rounded-xl bg-maroon-800 p-2.5 text-gold-300">
                  <CalendarPlus className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-sm font-bold text-maroon-900">Google दिनदर्शिका</p>
                  <p className="text-xs text-maroon-700">अँड्रॉइड व जीमेलसाठी उपयुक्त</p>
                </div>
              </a>

              <button
                type="button"
                onClick={handleDownloadIcs}
                className="flex w-full items-center gap-3.5 rounded-2xl border border-gold-400 bg-ivory p-4 text-left transition-colors hover:bg-blush-light"
              >
                <div className="rounded-xl bg-kumkum p-2.5 text-ivory">
                  <CalendarCheck className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-sm font-bold text-maroon-900">Apple दिनदर्शिका</p>
                  <p className="text-xs text-maroon-700">आयफोन, आयपॅड व मॅकसाठी (.ics)</p>
                </div>
              </button>

              <button
                type="button"
                onClick={handleDownloadIcs}
                className="flex w-full items-center gap-3.5 rounded-2xl border border-gold-400 bg-ivory p-4 text-left transition-colors hover:bg-blush-light"
              >
                <div className="rounded-xl bg-gold-700 p-2.5 text-ivory">
                  <Download className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-sm font-bold text-maroon-900">इतर दिनदर्शिका (.ics)</p>
                  <p className="text-xs text-maroon-700">आऊटलूक व इतर उपकरणांसाठी</p>
                </div>
              </button>
            </div>

            <p className="mt-4 text-xs leading-relaxed text-gold-900">
              यामध्ये विवाहाच्या एक दिवस आधी व सकाळी ११:०० पूर्वीची स्मरणपत्रे समाविष्ट आहेत.
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
