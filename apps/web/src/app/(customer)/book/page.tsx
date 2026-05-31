'use client';

import { useBookingStore } from '@/store/booking';
import { BookingStepService } from '@/components/booking/step-service';
import { BookingStepStylist } from '@/components/booking/step-stylist';
import { BookingStepDateTime } from '@/components/booking/step-datetime';
import { BookingStepConfirm } from '@/components/booking/step-confirm';
import { IconCheck } from '@tabler/icons-react';
import { cn } from '@/lib/utils';

const STEPS = [
  { label: 'Service', number: 1 },
  { label: 'Stylist', number: 2 },
  { label: 'Date & Time', number: 3 },
  { label: 'Confirm', number: 4 },
];

export default function BookPage() {
  const step = useBookingStore((s) => s.step);

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-10">
        <h1 className="font-display text-4xl font-semibold text-neutral-900 mb-2">Book an Appointment</h1>
        <p className="text-neutral-500">Follow the steps to book your beauty service.</p>
      </div>

      {/* Progress stepper */}
      <div className="flex items-center mb-10">
        {STEPS.map((s, i) => (
          <div key={s.number} className="flex items-center flex-1 last:flex-none">
            <div className="flex flex-col items-center">
              <div
                className={cn(
                  'w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold transition-colors',
                  step > s.number
                    ? 'bg-brand-400 text-white'
                    : step === s.number
                    ? 'bg-brand-400 text-white ring-4 ring-brand-100'
                    : 'bg-neutral-100 text-neutral-400'
                )}
              >
                {step > s.number ? <IconCheck size={14} /> : s.number}
              </div>
              <span className={cn('text-xs mt-1.5 font-medium', step >= s.number ? 'text-brand-400' : 'text-neutral-400')}>
                {s.label}
              </span>
            </div>
            {i < STEPS.length - 1 && (
              <div className={cn('flex-1 h-px mx-2 mb-5 transition-colors', step > s.number ? 'bg-brand-400' : 'bg-neutral-100')} />
            )}
          </div>
        ))}
      </div>

      {/* Step content */}
      <div className="card p-6 sm:p-8">
        {step === 1 && <BookingStepService />}
        {step === 2 && <BookingStepStylist />}
        {step === 3 && <BookingStepDateTime />}
        {step === 4 && <BookingStepConfirm />}
      </div>
    </div>
  );
}
