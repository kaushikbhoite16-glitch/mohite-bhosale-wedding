import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Home, Users } from 'lucide-react';
import { WEDDING_DATA } from '../data/weddingData';
import { GoldDivider, PeacockFeather } from './TraditionalMotifs';

function ProfileCard({ person, isBride, delay }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.65, delay }}
      className="relative flex flex-col items-center overflow-hidden rounded-3xl border-2 border-gold-400/70 bg-ivory-warm p-6 text-center shadow-card sm:p-8"
    >
      {/* Top Paithani Accent Strip */}
      <div className="paithani-strip absolute inset-x-0 top-0 h-2" aria-hidden="true" />

      <span className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-kumkum/30 bg-blush-light px-4 py-1 text-xs font-bold text-kumkum sm:text-sm">
        {person.roleLabel}
      </span>

      {/* Traditional Arch Frame */}
      <div className="relative mt-5 w-48 sm:w-56">
        <PeacockFeather
          className={`pointer-events-none absolute -top-4 h-12 w-12 ${
            isBride ? '-right-5' : '-left-5 -scale-x-100'
          }`}
        />
        <div className="arch-frame overflow-hidden border-2 border-gold-500 bg-ivory p-1.5 shadow-gold">
          <img
            src={person.image}
            alt={person.imageAlt}
            className="arch-frame aspect-[4/5] w-full object-cover"
          />
        </div>
      </div>

      {/* Name */}
      <h3 className="mt-6 text-2xl font-bold text-maroon-800 sm:text-3xl">
        {person.fullName}
      </h3>

      <GoldDivider className="my-3 h-6 w-44" />

      {/* Details */}
      <div className="w-full space-y-3 text-sm leading-relaxed text-maroon-800 sm:text-base">
        <p className="inline-flex items-center justify-center gap-2 rounded-xl bg-ivory-cream px-4 py-2 font-semibold text-maroon-900">
          <GraduationCap className="h-4 w-4 shrink-0 text-kumkum" aria-hidden="true" />
          <span>शिक्षण: {person.education}</span>
        </p>

        <div className="space-y-1.5 pt-1 text-maroon-800">
          <p className="flex items-start justify-center gap-2">
            <Users className="mt-1 h-4 w-4 shrink-0 text-gold-700" aria-hidden="true" />
            <span>{person.grandparents}</span>
          </p>
          <p className="font-medium text-maroon-900">{person.parents}</p>
        </div>

        <p className="inline-flex items-center justify-center gap-2 pt-1 text-sm font-semibold text-kumkum">
          <Home className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{person.residence}</span>
        </p>
      </div>
    </motion.article>
  );
}

export default function ProfilesSection() {
  return (
    <section id="profiles" className="relative py-14 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <p className="text-sm font-semibold text-kumkum">परिचय</p>
          <h2 className="mt-1 text-3xl font-bold text-maroon-800 sm:text-4xl">
            वधू व वर परिचय
          </h2>
          <GoldDivider className="my-3 h-7 w-56" />
        </motion.div>

        <div className="mt-8 grid gap-8 md:grid-cols-2">
          <ProfileCard person={WEDDING_DATA.bride} isBride={true} delay={0} />
          <ProfileCard person={WEDDING_DATA.groom} isBride={false} delay={0.12} />
        </div>
      </div>
    </section>
  );
}
