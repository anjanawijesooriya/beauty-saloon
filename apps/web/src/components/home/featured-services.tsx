import Link from 'next/link';
import { IconClock, IconArrowRight } from '@tabler/icons-react';
import { formatPrice, formatDuration } from '@/lib/utils';

// Static placeholder data — replaced by API call in production
const FEATURED_SERVICES = [
  { id: '1', name: 'Box Braids', category: 'natural_hair', duration_min: 180, price: 4500, emoji: '🌿', description: 'Full box braids from root to tip, any length.' },
  { id: '2', name: 'Bridal Hair & Makeup', category: 'bridal', duration_min: 240, price: 15000, emoji: '👰', description: 'Complete bridal transformation package.' },
  { id: '3', name: 'Glow Facial', category: 'facial', duration_min: 60, price: 3500, emoji: '✨', description: 'Deep cleansing and hydration facial treatment.' },
  { id: '4', name: 'Glam Makeup', category: 'makeup', duration_min: 90, price: 5500, emoji: '💄', description: 'Full glam look for any occasion.' },
  { id: '5', name: 'Scalp Treatment', category: 'natural_hair', duration_min: 45, price: 2800, emoji: '🌿', description: 'Nourishing scalp care and massage.' },
  { id: '6', name: 'Skin Brightening', category: 'facial', duration_min: 75, price: 4200, emoji: '🌟', description: 'Advanced brightening and anti-aging treatment.' },
];

const categoryColors: Record<string, string> = {
  natural_hair: 'bg-teal-50 text-teal-600',
  bridal: 'bg-purple-50 text-purple-600',
  facial: 'bg-teal-50 text-teal-600',
  makeup: 'bg-gold-100 text-gold-600',
};

const categoryLabels: Record<string, string> = {
  natural_hair: 'Natural Hair',
  bridal: 'Bridal',
  facial: 'Facial',
  makeup: 'Makeup',
};

export function FeaturedServices() {
  return (
    <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex items-end justify-between mb-10">
        <div>
          <h2 className="font-display text-4xl font-semibold text-neutral-900 mb-2">Popular Services</h2>
          <p className="text-neutral-500">Most-booked experiences on GlowHer</p>
        </div>
        <Link href="/services" className="flex items-center gap-1 text-sm text-brand-400 font-medium hover:text-brand-600 transition-colors">
          View all <IconArrowRight size={16} />
        </Link>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {FEATURED_SERVICES.map((service) => (
          <Link
            key={service.id}
            href={`/book?service=${service.id}`}
            className="card p-5 hover:shadow-md transition-all hover:-translate-y-0.5 group"
          >
            <div className="flex items-start gap-4">
              <div className="text-3xl w-14 h-14 rounded-lg bg-neutral-50 flex items-center justify-center shrink-0">
                {service.emoji}
              </div>
              <div className="flex-1 min-w-0">
                <span className={`text-[10px] font-semibold uppercase tracking-wide px-2 py-0.5 rounded-full ${categoryColors[service.category]}`}>
                  {categoryLabels[service.category]}
                </span>
                <h3 className="font-semibold text-neutral-900 mt-1.5 mb-1 group-hover:text-brand-400 transition-colors">
                  {service.name}
                </h3>
                <p className="text-xs text-neutral-500 leading-relaxed mb-3">{service.description}</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-xs text-neutral-400">
                    <IconClock size={12} />
                    {formatDuration(service.duration_min)}
                  </div>
                  <span className="font-semibold text-brand-400 text-sm">{formatPrice(service.price)}</span>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
