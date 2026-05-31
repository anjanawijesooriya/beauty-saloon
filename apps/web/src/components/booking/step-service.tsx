'use client';

import { useState } from 'react';
import { useBookingStore } from '@/store/booking';
import { IconClock, IconSearch } from '@tabler/icons-react';
import { formatPrice, formatDuration, cn } from '@/lib/utils';
import type { Service, ServiceCategory } from '@glowher/types';

const SERVICES: Service[] = [
  { id: '1', name: 'Box Braids', category: 'natural_hair', duration_min: 180, price: 4500, description: 'Full box braids from root to tip.', is_active: true, created_at: new Date() },
  { id: '2', name: 'Knotless Braids', category: 'natural_hair', duration_min: 210, price: 5200, description: 'Lightweight knotless box braids.', is_active: true, created_at: new Date() },
  { id: '3', name: 'Bridal Hair & Makeup', category: 'bridal', duration_min: 240, price: 15000, description: 'Complete bridal transformation.', is_active: true, created_at: new Date() },
  { id: '4', name: 'Glow Facial', category: 'facial', duration_min: 60, price: 3500, description: 'Deep cleansing and hydration facial.', is_active: true, created_at: new Date() },
  { id: '5', name: 'Glam Makeup', category: 'makeup', duration_min: 90, price: 5500, description: 'Full glam look for any occasion.', is_active: true, created_at: new Date() },
  { id: '6', name: 'Scalp Treatment', category: 'natural_hair', duration_min: 45, price: 2800, description: 'Nourishing scalp care and massage.', is_active: true, created_at: new Date() },
  { id: '7', name: 'Skin Brightening', category: 'facial', duration_min: 75, price: 4200, description: 'Advanced brightening treatment.', is_active: true, created_at: new Date() },
  { id: '8', name: 'Everyday Makeup', category: 'makeup', duration_min: 45, price: 2500, description: 'Natural everyday makeup look.', is_active: true, created_at: new Date() },
];

const CATEGORIES: { value: ServiceCategory | 'all'; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'natural_hair', label: 'Natural Hair' },
  { value: 'bridal', label: 'Bridal' },
  { value: 'facial', label: 'Facials' },
  { value: 'makeup', label: 'Makeup' },
];

const categoryColors: Record<string, string> = {
  natural_hair: 'bg-teal-50 text-teal-600',
  bridal: 'bg-purple-50 text-purple-600',
  facial: 'bg-teal-50 text-teal-600',
  makeup: 'bg-gold-100 text-gold-600',
};

export function BookingStepService() {
  const setService = useBookingStore((s) => s.setService);
  const [filter, setFilter] = useState<ServiceCategory | 'all'>('all');
  const [search, setSearch] = useState('');

  const filtered = SERVICES.filter((s) => {
    const catMatch = filter === 'all' || s.category === filter;
    const searchMatch = s.name.toLowerCase().includes(search.toLowerCase());
    return catMatch && searchMatch;
  });

  return (
    <div>
      <h2 className="font-semibold text-neutral-900 text-lg mb-1">Choose a Service</h2>
      <p className="text-sm text-neutral-500 mb-5">Select the service you&apos;d like to book.</p>

      <div className="relative mb-4">
        <IconSearch size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
        <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search services..." className="input pl-9 text-sm" />
      </div>

      <div className="flex gap-2 overflow-x-auto pb-2 mb-5">
        {CATEGORIES.map((cat) => (
          <button
            key={cat.value}
            onClick={() => setFilter(cat.value)}
            className={cn(
              'whitespace-nowrap text-xs px-3 py-1.5 rounded-full border transition-colors',
              filter === cat.value ? 'bg-brand-400 text-white border-brand-400' : 'bg-white text-neutral-600 border-neutral-100 hover:bg-brand-50'
            )}
          >
            {cat.label}
          </button>
        ))}
      </div>

      <div className="space-y-3">
        {filtered.map((service) => (
          <button
            key={service.id}
            onClick={() => setService(service)}
            className="w-full text-left card p-4 hover:border-brand-400 hover:shadow-sm transition-all group"
          >
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className={`text-[10px] font-semibold uppercase tracking-wide px-2 py-0.5 rounded-full ${categoryColors[service.category]}`}>
                    {service.category.replace('_', ' ')}
                  </span>
                </div>
                <div className="font-medium text-neutral-900 group-hover:text-brand-400 transition-colors">{service.name}</div>
                <div className="flex items-center gap-3 mt-1">
                  <span className="text-xs text-neutral-400 flex items-center gap-1">
                    <IconClock size={11} /> {formatDuration(service.duration_min)}
                  </span>
                </div>
              </div>
              <div className="font-bold text-brand-400 text-sm">{formatPrice(service.price)}</div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
