import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, MapPin } from 'lucide-react';
import { WEDDING_DATA } from '../data/weddingData';
import { CeremonyMotif, GoldDivider } from './TraditionalMotifs';

export default function CeremonyTimeline() {
  return (
    <section
      id="ceremonies"
      className="relative bg-gradient-to-b from-ivory via-blush-light/35 to-ivory py-14 sm:py-20"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <p className="text-sm font-semibold text-kumkum">मंगल कार्यक्रम</p>
          <h2 className="mt-1 text-3xl font-bold text-maroon-800 sm:text-4xl">
            विवाह सोहळा वेळापत्रक
          </h2>
          <GoldDivider className="my-3 h-7 w-56" />
          <p className="text-sm text-maroon-700 sm:text-base">
            मूळ निमंत्रण पत्रिकेनुसार मंगळवार, दिनांक २६ जानेवारी २०२७ रोजीचे मंगल कार्यक्रम
          </p>
        </motion.div>

        {/* Vertical Timeline */}
        <ol className="relative mt-10 space-y-8 before:absolute before:left-7 before:top-4 before:h-[calc(100%-2rem)] before:w-0.5 before:bg-gradient-to-b before:from-gold-500 before:via-kumkum before:to-gold-500 sm:before:left-1/2 sm:before:-translate-x-1/2">
          {WEDDING_DATA.ceremonies.map((item, idx) => {
            const isEven = idx % 2 === 0;
            return (
              <motion.li
                key={item.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="relative flex flex-col gap-4 pl-16 sm:flex-row sm:items-center sm:pl-0"
              >
                {/* Center / Left Traditional Ceremony Badge */}
                <div className="absolute left-0 top-1 z-10 flex h-14 w-14 items-center justify-center rounded-full border-2 border-gold-500 bg-ivory shadow-gold sm:left-1/2 sm:top-1/2 sm:-translate-x-1/2 sm:-translate-y-1/2">
                  <CeremonyMotif motif={item.motif} className="h-12 w-12" />
                </div>

                {/* Card */}
                <div
                  className={`w-full sm:w-[calc(50%-2.75rem)] ${
                    isEven ? 'sm:mr-auto sm:text-right' : 'sm:ml-auto sm:text-left'
                  }`}
                >
                  <div
                    className={`rounded-2xl border p-6 shadow-card transition-transform hover:-translate-y-0.5 ${
                      item.featured
                        ? 'border-2 border-gold-400 bg-maroon-royal text-ivory'
                        : 'border-gold-400/70 bg-ivory-warm text-maroon-900'
                    }`}
                  >
                    <p
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold ${
                        item.featured
                          ? 'bg-gold-500/20 text-gold-200'
                          : 'bg-blush-light text-kumkum'
                      }`}
                    >
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{item.time}</span>
                    </p>

                    <h3
                      className={`mt-3 text-2xl font-bold ${
                        item.featured ? 'text-gold-light' : 'text-maroon-800'
                      }`}
                    >
                      {item.title}
                    </h3>

                    <div
                      className={`mt-3 space-y-1.5 text-sm ${
                        item.featured ? 'text-ivory/90' : 'text-maroon-700'
                      }`}
                    >
                      <p
                        className={`flex items-center gap-2 ${
                          isEven ? 'sm:justify-end' : 'sm:justify-start'
                        }`}
                      >
                        <Calendar className="h-4 w-4 shrink-0 text-gold-500" aria-hidden="true" />
                        <span>{item.date}</span>
                      </p>
                      <p
                        className={`flex items-center gap-2 ${
                          isEven ? 'sm:justify-end' : 'sm:justify-start'
                        }`}
                      >
                        <MapPin className="h-4 w-4 shrink-0 text-gold-500" aria-hidden="true" />
                        <span>{item.venue}</span>
                      </p>
                    </div>

                    <p
                      className={`mt-3 text-xs leading-relaxed sm:text-sm ${
                        item.featured ? 'text-blush/90' : 'text-gold-900'
                      }`}
                    >
                      {item.description}
                    </p>
                  </div>
                </div>
              </motion.li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
