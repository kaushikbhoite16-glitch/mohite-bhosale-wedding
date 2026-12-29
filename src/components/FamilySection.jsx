import React from 'react';
import { motion } from 'framer-motion';
import { Phone } from 'lucide-react';
import { WEDDING_DATA } from '../data/weddingData';
import { GoldDivider } from './TraditionalMotifs';

function FamilyGroupCard({ title, subtitle, children, className = '' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55 }}
      className={`relative rounded-2xl border border-gold-400/70 bg-ivory-warm p-5 shadow-card sm:p-7 ${className}`}
    >
      <div className="text-center">
        {subtitle && (
          <p className="text-[11px] font-semibold text-gold-800 sm:text-xs">
            {subtitle}
          </p>
        )}
        <h3 className="mt-0.5 text-xl font-bold text-maroon-800 sm:text-2xl">
          * {title} *
        </h3>
        <div className="mx-auto mt-2 h-0.5 w-20 bg-gradient-to-r from-transparent via-gold-500 to-transparent" />
      </div>
      <div className="mt-4">{children}</div>
    </motion.div>
  );
}

export default function FamilySection() {
  const { family } = WEDDING_DATA;

  return (
    <section
      id="family"
      className="relative bg-gradient-to-b from-ivory via-blush-light/30 to-ivory py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <p className="text-sm font-semibold text-kumkum">स्नेहबंध आणि आदरणीय परिवार</p>
          <h2 className="mt-1 text-3xl font-bold text-maroon-800 sm:text-4xl">
            निमंत्रक व परिवारजन
          </h2>
          <GoldDivider className="my-3 h-7 w-56" />
        </motion.div>

        {/* १. निमंत्रक / प्रेषक (पृष्ठ १) */}
        <div className="mt-8">
          <FamilyGroupCard
            title="निमंत्रक (प्रेषक)"
            subtitle="पृष्ठ १ — आग्रहाचे निमंत्रण"
            className="border-2 border-gold-500/80"
          >
            <div className="grid gap-4 md:grid-cols-3">
              {family.nimantrak.map((person) => (
                <div
                  key={person.name}
                  className="flex flex-col justify-between rounded-xl border border-gold-300/70 bg-ivory p-4 text-center"
                >
                  <div>
                    <p className="text-base font-bold text-maroon-900 sm:text-lg">
                      {person.name}
                    </p>
                    <div className="mt-1.5 space-y-1 text-xs leading-relaxed text-maroon-700 sm:text-sm">
                      {person.roles.map((r, i) => (
                        <p key={i}>{r}</p>
                      ))}
                    </div>
                  </div>
                  {person.phone && (
                    <a
                      href={person.telHref}
                      className="mt-3 inline-flex items-center justify-center gap-1.5 rounded-full bg-blush-light px-3 py-1.5 text-xs font-bold text-kumkum transition-colors hover:bg-kumkum hover:text-ivory"
                    >
                      <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{person.phone}</span>
                    </a>
                  )}
                </div>
              ))}
            </div>
          </FamilyGroupCard>
        </div>

        {/* २. कार्यवाहक व स्वागतोत्सुक (पृष्ठ २) */}
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <FamilyGroupCard title="कार्यवाहक" subtitle="पृष्ठ २">
            <ul className="grid grid-cols-1 gap-2 text-center text-sm font-medium text-maroon-800 sm:grid-cols-2 sm:text-base">
              {family.karyawahak.map((name) => (
                <li
                  key={name}
                  className="rounded-lg border border-gold-200 bg-ivory px-3 py-2"
                >
                  {name}
                </li>
              ))}
            </ul>
          </FamilyGroupCard>

          <FamilyGroupCard title="स्वागतोत्सुक" subtitle="पृष्ठ २">
            <ul className="grid grid-cols-1 gap-2 text-center text-sm font-medium text-maroon-800 sm:grid-cols-2 sm:text-base">
              {family.swagatotsuk.map((name) => (
                <li
                  key={name}
                  className="rounded-lg border border-gold-200 bg-ivory px-3 py-2"
                >
                  {name}
                </li>
              ))}
            </ul>
          </FamilyGroupCard>
        </div>

        {/* ३. संयोजक (पृष्ठ २) */}
        <div className="mt-6">
          <FamilyGroupCard title="संयोजक" subtitle="पृष्ठ २">
            <ul className="grid grid-cols-1 gap-2.5 text-center text-sm font-medium text-maroon-800 sm:grid-cols-3 sm:text-base">
              {family.sanyojak.map((name) => (
                <li
                  key={name}
                  className="rounded-lg border border-gold-200 bg-ivory px-3 py-2.5"
                >
                  {name}
                </li>
              ))}
            </ul>
          </FamilyGroupCard>
        </div>

        {/* ४. आपले स्नेहांकित (पृष्ठ ३) */}
        <div className="mt-6">
          <FamilyGroupCard title="आपले स्नेहांकित" subtitle="पृष्ठ ३">
            <div className="text-center">
              <p className="inline-block rounded-full border border-gold-400 bg-maroon-800 px-5 py-1.5 text-base font-bold text-ivory sm:text-lg">
                {family.snehankitLead}
              </p>
            </div>
            <ul className="mt-4 grid gap-2.5 text-center text-sm font-semibold text-maroon-800 sm:grid-cols-2 sm:text-base">
              {family.snehankit.map((name) => (
                <li
                  key={name}
                  className="rounded-lg border border-gold-200 bg-ivory px-4 py-2"
                >
                  {name}
                </li>
              ))}
            </ul>
          </FamilyGroupCard>
        </div>
      </div>
    </section>
  );
}
