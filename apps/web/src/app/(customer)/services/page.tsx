'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { IconClock, IconSearch, IconFilter } from '@tabler/icons-react';
import { formatPrice, formatDuration, cn } from '@/lib/utils';
import type { ServiceCategory } from '@glowher/types';

const CATEGORIES: { value: ServiceCategory | 'all'; label: string }[] = [
  { value: 'all', label: 'All Services' },
  { value: 'natural_hair', label: 'Natural Hair' },
  { value: 'bridal', label: 'Bridal' },
  { value: 'facial', label: 'Facials' },
  { value: 'makeup', label: 'Makeup' },
];

const SERVICES = [
  { id: '1', name: 'Box Braids', category: 'natural_hair' as ServiceCategory, duration_min: 180, price: 4500, description: 'Full box braids from root to tip, any length.', is_active: true },
  { id: '2', name: 'Knotless Braids', category: 'natural_hair' as ServiceCategory, duration_min: 210, price: 5200, description: 'Lightweight, tension-free knotless box braids.', is_active: true },
  { id: '3', name: 'Loc Maintenance', category: 'natural_hair' as ServiceCategory, duration_min: 120, price: 3200, description: 'Retwisting, palm rolling, and scalp care.', is_active: true },
  { id: '4', name: 'Bridal Hair & Makeup', category: 'bridal' as ServiceCategory, duration_min: 240, price: 15000, description: 'Complete bridal transformation package for your special day.', is_active: true },
  { id: '5', name: 'Bridal Trial Session', category: 'bridal' as ServiceCategory, duration_min: 180, price: 8500, description: 'Practice run for bridal look — hair and makeup.', is_active: true },
  { id: '6', name: 'Glow Facial', category: 'facial' as ServiceCategory, duration_min: 60, price: 3500, description: 'Deep cleansing and hydration facial treatment.', is_active: true },
  { id: '7', name: 'Skin Brightening', category: 'facial' as ServiceCategory, duration_min: 75, price: 4200, description: 'Advanced brightening and anti-aging treatment.', is_active: true },
  { id: '8', name: 'Scalp Treatment', category: 'natural_hair' as ServiceCategory, duration_min: 45, price: 2800, description: 'Nourishing scalp care and therapeutic massage.', is_active: true },
  { id: '9', name: 'Glam Makeup', category: 'makeup' as ServiceCategory, duration_min: 90, price: 5500, description: 'Full glam look for any special occasion.', is_active: true },
  { id: '10', name: 'Everyday Makeup', category: 'makeup' as ServiceCategory, duration_min: 45, price: 2500, description: 'Natural, everyday makeup look for work or casual outings.', is_active: true },
  { id: '11', name: 'Acne Facial', category: 'facial' as ServiceCategory, duration_min: 90, price: 4800, description: 'Targeted acne treatment with extraction and soothing mask.', is_active: true },
  { id: '12', name: 'Editorial Makeup', category: 'makeup' as ServiceCategory, duration_min: 120, price: 7500, description: 'High-fashion, editorial makeup for photoshoots.', is_active: true },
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

export default function ServicesPage() {
  const searchParams = useSearchParams();
  const initialCategory = (searchParams.get('category') ?? 'all') as ServiceCategory | 'all';
  const [activeCategory, setActiveCategory] = useState<ServiceCategory | 'all'>(initialCategory);
  const [search, setSearch] = useState('');

  const filtered = SERVICES.filter((s) => {
    const matchesCategory = activeCategory === 'all' || s.category === activeCategory;
    const matchesSearch = s.name.toLowerCase().includes(search.toLowerCase());
    return matchesCategory && matchesSearch && s.is_active;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="mb-10">
        <h1 className="font-display text-4xl font-semibold text-neutral-900 mb-2">Our Services</h1>
        <p className="text-neutral-500">Choose a service to get started with your booking.</p>
      </div>

      {/* Search + Filters */}
      <div className="flex flex-col sm:flex-row gap-4 mb-8">
        <div className="relative flex-1">
          <IconSearch size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search services..."
            className="input pl-9"
          />
        </div>
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setActiveCategory(cat.value)}
              className={cn(
                'whitespace-nowrap text-sm px-4 py-2 rounded-full transition-colors border',
                activeCategory === cat.value
                  ? 'bg-brand-400 text-white border-brand-400'
                  : 'bg-white text-neutral-600 border-neutral-100 hover:bg-brand-50'
              )}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Results */}
      {filtered.length === 0 ? (
        <div className="text-center py-20 text-neutral-400">
          <IconFilter size={48} className="mx-auto mb-4 opacity-30" />
          <p>No services found. Try adjusting your filters.</p>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((service) => (
            <div key={service.id} className="card p-5 hover:shadow-md transition-all group">
              <div className="flex items-start justify-between mb-3">
                <span className={`text-[10px] font-semibold uppercase tracking-wide px-2 py-0.5 rounded-full ${categoryColors[service.category]}`}>
                  {categoryLabels[service.category]}
                </span>
              </div>
              <h3 className="font-semibold text-neutral-900 mb-1.5 group-hover:text-brand-400 transition-colors">
                {service.name}
              </h3>
              <p className="text-sm text-neutral-500 leading-relaxed mb-4">{service.description}</p>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1 text-xs text-neutral-400">
                  <IconClock size={12} />
                  {formatDuration(service.duration_min)}
                </div>
                <span className="font-bold text-brand-400">{formatPrice(service.price)}</span>
              </div>
              <Link
                href={`/book?service=${service.id}`}
                className="btn-primary w-full text-center text-sm mt-4 block py-2"
              >
                Book Now
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
