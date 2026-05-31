'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { IconCalendar, IconStar, IconShieldCheck } from '@tabler/icons-react';

const stats = [
  { icon: IconCalendar, label: 'Bookings Made', value: '2,400+' },
  { icon: IconStar, label: 'Avg. Rating', value: '4.9' },
  { icon: IconShieldCheck, label: 'Verified Stylists', value: '80+' },
];

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-brand-50 via-white to-purple-50 min-h-[90vh] flex items-center">
      {/* Decorative blobs */}
      <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-brand-100 opacity-40 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-20 -left-20 w-72 h-72 rounded-full bg-purple-50 opacity-60 blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 grid md:grid-cols-2 gap-12 items-center">
        {/* Text */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block bg-brand-50 text-brand-600 text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full mb-6">
            Sri Lanka&rsquo;s #1 Beauty Platform
          </span>
          <h1 className="font-display text-5xl md:text-6xl font-bold text-neutral-900 leading-tight mb-6">
            Your Beauty,{' '}
            <span className="text-brand-400 italic">Your Way</span>
          </h1>
          <p className="text-neutral-600 text-lg leading-relaxed mb-8 max-w-lg">
            Book appointments with expert stylists for natural hair, bridal beauty, facials, and makeup — all in one seamless platform.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 mb-12">
            <Link href="/book" className="btn-primary text-base px-8 py-3 text-center">
              Book an Appointment
            </Link>
            <Link href="/services" className="btn-outline text-base px-8 py-3 text-center">
              Explore Services
            </Link>
          </div>

          {/* Stats */}
          <div className="flex gap-8">
            {stats.map(({ icon: Icon, label, value }) => (
              <div key={label} className="text-center">
                <Icon size={20} className="text-brand-400 mx-auto mb-1" />
                <div className="font-display font-bold text-xl text-neutral-900">{value}</div>
                <div className="text-xs text-neutral-500">{label}</div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Image collage */}
        <motion.div
          initial={{ opacity: 0, x: 32 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="hidden md:grid grid-cols-2 gap-4"
        >
          {[
            { bg: 'bg-brand-100', label: 'Natural Hair', emoji: '💆‍♀️', h: 'h-56' },
            { bg: 'bg-purple-50', label: 'Bridal', emoji: '👰‍♀️', h: 'h-40' },
            { bg: 'bg-teal-50', label: 'Facials', emoji: '✨', h: 'h-40' },
            { bg: 'bg-gold-100', label: 'Makeup', emoji: '💄', h: 'h-56' },
          ].map(({ bg, label, emoji, h }) => (
            <div
              key={label}
              className={`${bg} ${h} rounded-xl flex flex-col items-center justify-center gap-2 text-neutral-700 font-medium text-sm`}
            >
              <span className="text-4xl">{emoji}</span>
              <span>{label}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
