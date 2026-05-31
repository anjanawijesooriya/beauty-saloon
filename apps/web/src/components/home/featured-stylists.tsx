import Link from 'next/link';
import { IconStar, IconArrowRight } from '@tabler/icons-react';

const STYLISTS = [
  { id: '1', name: 'Nimesha Perera', specialties: ['Natural Hair', 'Bridal'], rating: 4.9, reviews: 128, initials: 'NP', color: 'bg-brand-100 text-brand-600' },
  { id: '2', name: 'Dilini Fernando', specialties: ['Makeup', 'Bridal'], rating: 4.8, reviews: 94, initials: 'DF', color: 'bg-purple-50 text-purple-600' },
  { id: '3', name: 'Kavya Rajapaksa', specialties: ['Facials', 'Skincare'], rating: 4.9, reviews: 211, initials: 'KR', color: 'bg-teal-50 text-teal-600' },
  { id: '4', name: 'Shalini Mendis', specialties: ['Natural Hair'], rating: 4.7, reviews: 76, initials: 'SM', color: 'bg-gold-100 text-gold-600' },
];

export function FeaturedStylists() {
  return (
    <section className="bg-brand-50 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-10">
          <div>
            <h2 className="font-display text-4xl font-semibold text-neutral-900 mb-2">Meet Our Stylists</h2>
            <p className="text-neutral-500">Verified professionals with proven track records</p>
          </div>
          <Link href="/stylists" className="flex items-center gap-1 text-sm text-brand-400 font-medium hover:text-brand-600 transition-colors">
            All stylists <IconArrowRight size={16} />
          </Link>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {STYLISTS.map((stylist) => (
            <Link
              key={stylist.id}
              href={`/stylists/${stylist.id}`}
              className="card p-5 text-center hover:shadow-md transition-all hover:-translate-y-0.5"
            >
              <div className={`w-16 h-16 rounded-full ${stylist.color} flex items-center justify-center text-lg font-semibold mx-auto mb-3`}>
                {stylist.initials}
              </div>
              <h3 className="font-semibold text-neutral-900 mb-1">{stylist.name}</h3>
              <div className="flex flex-wrap gap-1 justify-center mb-3">
                {stylist.specialties.map((s) => (
                  <span key={s} className="text-[10px] bg-neutral-50 text-neutral-600 border border-neutral-100 px-2 py-0.5 rounded-full">
                    {s}
                  </span>
                ))}
              </div>
              <div className="flex items-center justify-center gap-1 text-sm">
                <IconStar size={14} className="text-gold-400 fill-gold-400" />
                <span className="font-semibold text-neutral-900">{stylist.rating}</span>
                <span className="text-neutral-400">({stylist.reviews})</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
