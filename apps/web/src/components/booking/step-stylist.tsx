'use client';

import { useBookingStore } from '@/store/booking';
import { IconStar, IconArrowLeft } from '@tabler/icons-react';
import type { Stylist } from '@glowher/types';

const STYLISTS: (Stylist & { name: string; review_count: number; initials: string; color: string })[] = [
  { id: '1', user_id: 'u1', name: 'Nimesha Perera', bio: 'Natural hair specialist with 8 years of experience.', specialties: ['natural_hair', 'bridal'], avg_rating: 4.9, commission_rate: 70, working_hours: {}, is_active: true, review_count: 128, initials: 'NP', color: 'bg-brand-100 text-brand-600' },
  { id: '2', user_id: 'u2', name: 'Dilini Fernando', bio: 'Award-winning makeup and bridal specialist.', specialties: ['makeup', 'bridal'], avg_rating: 4.8, commission_rate: 70, working_hours: {}, is_active: true, review_count: 94, initials: 'DF', color: 'bg-purple-50 text-purple-600' },
  { id: '3', user_id: 'u3', name: 'Kavya Rajapaksa', bio: 'Certified esthetician for facials and skincare.', specialties: ['facial'], avg_rating: 4.9, commission_rate: 70, working_hours: {}, is_active: true, review_count: 211, initials: 'KR', color: 'bg-teal-50 text-teal-600' },
  { id: '4', user_id: 'u4', name: 'Shalini Mendis', bio: 'Protective styles and natural hair journeys.', specialties: ['natural_hair'], avg_rating: 4.7, commission_rate: 70, working_hours: {}, is_active: true, review_count: 76, initials: 'SM', color: 'bg-gold-100 text-gold-600' },
];

export function BookingStepStylist() {
  const { selectedService, setStylist, setStep } = useBookingStore();

  const compatible = STYLISTS.filter(
    (s) => s.is_active && (!selectedService || s.specialties.includes(selectedService.category))
  );

  return (
    <div>
      <button onClick={() => setStep(1)} className="flex items-center gap-1 text-sm text-neutral-500 hover:text-brand-400 mb-4 transition-colors">
        <IconArrowLeft size={14} /> Back
      </button>
      <h2 className="font-semibold text-neutral-900 text-lg mb-1">Choose a Stylist</h2>
      <p className="text-sm text-neutral-500 mb-5">
        {selectedService ? `Stylists available for ${selectedService.name}` : 'All available stylists'}
      </p>

      <div className="space-y-3">
        {compatible.map((stylist) => (
          <button
            key={stylist.id}
            onClick={() => setStylist(stylist)}
            className="w-full text-left card p-4 hover:border-brand-400 hover:shadow-sm transition-all group"
          >
            <div className="flex items-center gap-4">
              <div className={`w-12 h-12 rounded-full ${stylist.color} font-semibold flex items-center justify-center shrink-0`}>
                {stylist.initials}
              </div>
              <div className="flex-1">
                <div className="font-medium text-neutral-900 group-hover:text-brand-400 transition-colors">{stylist.name}</div>
                <div className="flex items-center gap-1 text-xs text-neutral-500 mt-0.5">
                  <IconStar size={11} className="text-gold-400 fill-gold-400" />
                  {Number(stylist.avg_rating).toFixed(1)} · {stylist.review_count} reviews
                </div>
                {stylist.bio && <p className="text-xs text-neutral-400 mt-1 line-clamp-1">{stylist.bio}</p>}
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
