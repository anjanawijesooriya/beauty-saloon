'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { IconLeaf, IconSparkles, IconDroplet, IconDiamond } from '@tabler/icons-react';

const categories = [
  {
    label: 'Natural Hair',
    icon: IconLeaf,
    color: 'bg-teal-50 text-teal-600',
    ring: 'ring-teal-400',
    href: '/services?category=natural_hair',
    desc: 'Locs, braids, twist-outs, scalp care',
  },
  {
    label: 'Bridal Beauty',
    icon: IconDiamond,
    color: 'bg-purple-50 text-purple-600',
    ring: 'ring-purple-400',
    href: '/services?category=bridal',
    desc: 'Hair styling, makeup, trial sessions',
  },
  {
    label: 'Facials',
    icon: IconDroplet,
    color: 'bg-teal-50 text-teal-600',
    ring: 'ring-teal-400',
    href: '/services?category=facial',
    desc: 'Skincare, hydration, glow therapies',
  },
  {
    label: 'Makeup',
    icon: IconSparkles,
    color: 'bg-gold-100 text-gold-600',
    ring: 'ring-gold-400',
    href: '/services?category=makeup',
    desc: 'Glam, editorial, everyday looks',
  },
];

export function CategoriesSection() {
  return (
    <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-12">
        <h2 className="font-display text-4xl font-semibold text-neutral-900 mb-3">Our Specialties</h2>
        <p className="text-neutral-500 text-base max-w-md mx-auto">
          Expert services across four core beauty niches, crafted exclusively for women.
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
        {categories.map(({ label, icon: Icon, color, href, desc }, i) => (
          <motion.div
            key={label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
          >
            <Link
              href={href}
              className="group block card p-6 text-center hover:shadow-md transition-all hover:-translate-y-1"
            >
              <div className={`w-14 h-14 rounded-full ${color} flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform`}>
                <Icon size={24} />
              </div>
              <h3 className="font-semibold text-neutral-900 mb-1 text-sm">{label}</h3>
              <p className="text-xs text-neutral-500 leading-relaxed">{desc}</p>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
