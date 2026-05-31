'use client';

import { useState } from 'react';
import { useBookingStore } from '@/store/booking';
import { IconArrowLeft, IconCalendar, IconClock } from '@tabler/icons-react';
import { format, addDays, isSameDay, startOfToday } from 'date-fns';
import { cn } from '@/lib/utils';

const TIME_SLOTS = [
  '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
  '13:00', '13:30', '14:00', '14:30', '15:00', '15:30',
  '16:00', '16:30', '17:00', '17:30',
];

// Mock unavailable slots
const UNAVAILABLE = ['10:00', '14:00', '16:00'];

export function BookingStepDateTime() {
  const { setDate, setTime, setStep, selectedDate, selectedTime } = useBookingStore();
  const today = startOfToday();
  const [localDate, setLocalDate] = useState<Date>(selectedDate ?? addDays(today, 1));
  const [localTime, setLocalTime] = useState<string>(selectedTime ?? '');

  const dateOptions = Array.from({ length: 14 }, (_, i) => addDays(today, i + 1));

  const handleNext = () => {
    if (!localDate || !localTime) return;
    setDate(localDate);
    setTime(localTime);
    setStep(4);
  };

  return (
    <div>
      <button onClick={() => setStep(2)} className="flex items-center gap-1 text-sm text-neutral-500 hover:text-brand-400 mb-4 transition-colors">
        <IconArrowLeft size={14} /> Back
      </button>
      <h2 className="font-semibold text-neutral-900 text-lg mb-1">Pick Date & Time</h2>
      <p className="text-sm text-neutral-500 mb-6">Select your preferred appointment slot.</p>

      {/* Date picker */}
      <div className="mb-6">
        <div className="flex items-center gap-2 text-sm font-medium text-neutral-700 mb-3">
          <IconCalendar size={15} className="text-brand-400" /> Select Date
        </div>
        <div className="flex gap-2 overflow-x-auto pb-2">
          {dateOptions.map((date) => (
            <button
              key={date.toISOString()}
              onClick={() => setLocalDate(date)}
              className={cn(
                'flex flex-col items-center px-3 py-2.5 rounded-lg border text-xs font-medium shrink-0 transition-colors min-w-[52px]',
                isSameDay(localDate, date)
                  ? 'bg-brand-400 text-white border-brand-400'
                  : 'bg-white text-neutral-600 border-neutral-100 hover:bg-brand-50'
              )}
            >
              <span className="text-[10px] uppercase opacity-70">{format(date, 'EEE')}</span>
              <span className="text-base font-semibold">{format(date, 'd')}</span>
              <span className="text-[10px] opacity-70">{format(date, 'MMM')}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Time picker */}
      <div className="mb-6">
        <div className="flex items-center gap-2 text-sm font-medium text-neutral-700 mb-3">
          <IconClock size={15} className="text-brand-400" /> Select Time
        </div>
        <div className="grid grid-cols-4 gap-2">
          {TIME_SLOTS.map((time) => {
            const unavailable = UNAVAILABLE.includes(time);
            return (
              <button
                key={time}
                disabled={unavailable}
                onClick={() => setLocalTime(time)}
                className={cn(
                  'py-2 rounded-md border text-xs font-medium transition-colors',
                  unavailable
                    ? 'bg-neutral-50 text-neutral-300 border-neutral-100 cursor-not-allowed line-through'
                    : localTime === time
                    ? 'bg-brand-400 text-white border-brand-400'
                    : 'bg-white text-neutral-700 border-neutral-100 hover:bg-brand-50'
                )}
              >
                {time}
              </button>
            );
          })}
        </div>
      </div>

      <button
        onClick={handleNext}
        disabled={!localDate || !localTime}
        className="btn-primary w-full py-2.5 text-sm disabled:opacity-40 disabled:cursor-not-allowed"
      >
        Continue to Confirmation
      </button>
    </div>
  );
}
