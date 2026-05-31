'use client';

import { useState } from 'react';
import Link from 'next/link';
import { IconStar, IconSearch } from '@tabler/icons-react';
import { cn } from '@/lib/utils';

const STYLISTS = [
  { id: '1', name: 'Nimesha Perera', bio: 'Specialist in natural hair with 8 years of experience in locs, braids, and twist-outs.', specialties: ['natural_hair', 'bridal'], avg_rating: 4.9, review_count: 128, initials: 'NP', color: 'bg-brand-100 text-brand-600', is_active: true },
  { id: '2', name: 'Dilini Fernando', bio: 'Award-winning makeup artist specializing in bridal and editorial looks.', specialties: ['makeup', 'bridal'], avg_rating: 4.8, review_count: 94, initials: 'DF', color: 'bg-purple-50 text-purple-600', is_active: true },
  { id: '3', name: 'Kavya Rajapaksa', bio: 'Certified esthetician with expertise in skincare treatments and facial therapies.', specialties: ['facial'], avg_rating: 4.9, review_count: 211, initials: 'KR', color: 'bg-teal-50 text-teal-600', is_active: true },
  { id: '4', name: 'Shalini Mendis', bio: 'Natural hair enthusiast passionate about healthy hair journeys and protective styles.', specialties: ['natural_hair'], avg_rating: 4.7, review_count: 76, initials: 'SM', color: 'bg-gold-100 text-gold-600', is_active: true },
  { id: '5', name: 'Hiruni Bandara', bio: 'Versatile beauty artist skilled in glam makeup and everyday looks.', specialties: ['makeup', 'facial'], avg_rating: 4.8, review_count: 102, initials: 'HB', color: 'bg-brand-100 text-brand-600', is_active: true },
  { id: '6', name: 'Thilini Wickrama', bio: 'Bridal specialist with over 200 brides styled across Sri Lanka.', specialties: ['bridal', 'makeup'], avg_rating: 5.0, review_count: 189, initials: 'TW', color: 'bg-purple-50 text-purple-600', is_active: true },
];

const specialtyLabels: Record<string, string> = {
  natural_hair: 'Natural Hair',
  bridal: 'Bridal',
  facial: 'Facials',
  makeup: 'Makeup',
};

const FILTER_OPTIONS = ['All', 'Natural Hair', 'Bridal', 'Facials', 'Makeup'];
const filterMap: Record<string, string> = { 'Natural Hair': 'natural_hair', Bridal: 'bridal', Facials: 'facial', Makeup: 'makeup' };

export default function StylistsPage() {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');

  const filtered = STYLISTS.filter((s) => {
    const matchesSearch = s.name.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === 'All' || s.specialties.includes(filterMap[filter]);
    return matchesSearch && matchesFilter && s.is_active;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-10">
        <h1 className="font-display text-4xl font-semibold text-neutral-900 mb-2">Our Stylists</h1>
        <p className="text-neutral-500">Browse verified beauty professionals and book your favourite.</p>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 mb-8">
        <div className="relative flex-1">
          <IconSearch size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search stylists..." className="input pl-9" />
        </div>
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {FILTER_OPTIONS.map((opt) => (
            <button
              key={opt}
              onClick={() => setFilter(opt)}
              className={cn(
                'whitespace-nowrap text-sm px-4 py-2 rounded-full transition-colors border',
                filter === opt
                  ? 'bg-brand-400 text-white border-brand-400'
                  : 'bg-white text-neutral-600 border-neutral-100 hover:bg-brand-50'
              )}
            >
              {opt}
            </button>
          ))}
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((stylist) => (
          <div key={stylist.id} className="card p-6 hover:shadow-md transition-all">
            <div className="flex items-start gap-4">
              <div className={`w-14 h-14 rounded-full ${stylist.color} text-lg font-semibold flex items-center justify-center shrink-0`}>
                {stylist.initials}
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-neutral-900 mb-1">{stylist.name}</h3>
                <div className="flex items-center gap-1 text-sm mb-2">
                  <IconStar size={13} className="text-gold-400 fill-gold-400" />
                  <span className="font-medium text-neutral-900">{stylist.avg_rating}</span>
                  <span className="text-neutral-400">({stylist.review_count} reviews)</span>
                </div>
                <div className="flex flex-wrap gap-1">
                  {stylist.specialties.map((s) => (
                    <span key={s} className="text-[10px] bg-neutral-50 text-neutral-600 border border-neutral-100 px-2 py-0.5 rounded-full">
                      {specialtyLabels[s]}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            <p className="text-sm text-neutral-500 mt-3 leading-relaxed line-clamp-2">{stylist.bio}</p>
            <div className="flex gap-2 mt-4">
              <Link href={`/stylists/${stylist.id}`} className="btn-outline flex-1 text-center text-sm py-2">
                View Profile
              </Link>
              <Link href={`/book?stylist=${stylist.id}`} className="btn-primary flex-1 text-center text-sm py-2">
                Book
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
