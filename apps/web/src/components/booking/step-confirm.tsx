'use client';

import { useState } from 'react';
import { useBookingStore } from '@/store/booking';
import { IconArrowLeft, IconCalendar, IconClock, IconUser, IconScissors, IconNotes } from '@tabler/icons-react';
import { format } from 'date-fns';
import { formatPrice, formatDuration } from '@/lib/utils';
import { toast } from 'sonner';
import { useRouter } from 'next/navigation';

export function BookingStepConfirm() {
  const router = useRouter();
  const { selectedService, selectedStylist, selectedDate, selectedTime, notes, setNotes, setStep, reset } = useBookingStore();
  const [loading, setLoading] = useState(false);

  if (!selectedService || !selectedStylist || !selectedDate || !selectedTime) {
    setStep(1);
    return null;
  }

  const handleConfirm = async () => {
    setLoading(true);
    try {
      // TODO: POST to /api/appointments
      await new Promise((r) => setTimeout(r, 1200));
      toast.success('Appointment booked! Check your email for confirmation.');
      reset();
      router.push('/profile/bookings');
    } catch {
      toast.error('Booking failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <button onClick={() => setStep(3)} className="flex items-center gap-1 text-sm text-neutral-500 hover:text-brand-400 mb-4 transition-colors">
        <IconArrowLeft size={14} /> Back
      </button>
      <h2 className="font-semibold text-neutral-900 text-lg mb-1">Confirm Your Booking</h2>
      <p className="text-sm text-neutral-500 mb-6">Review your details before confirming.</p>

      {/* Summary */}
      <div className="card-highlight p-5 rounded-lg mb-5 space-y-3">
        <div className="flex items-center gap-3">
          <IconScissors size={16} className="text-brand-400 shrink-0" />
          <div>
            <div className="text-xs text-neutral-500">Service</div>
            <div className="font-medium text-neutral-900 text-sm">{selectedService.name}</div>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <IconUser size={16} className="text-brand-400 shrink-0" />
          <div>
            <div className="text-xs text-neutral-500">Stylist</div>
            <div className="font-medium text-neutral-900 text-sm">{(selectedStylist as { name?: string }).name ?? 'Selected Stylist'}</div>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <IconCalendar size={16} className="text-brand-400 shrink-0" />
          <div>
            <div className="text-xs text-neutral-500">Date</div>
            <div className="font-medium text-neutral-900 text-sm">{format(selectedDate, 'EEEE, MMMM d, yyyy')}</div>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <IconClock size={16} className="text-brand-400 shrink-0" />
          <div>
            <div className="text-xs text-neutral-500">Time & Duration</div>
            <div className="font-medium text-neutral-900 text-sm">{selectedTime} · {formatDuration(selectedService.duration_min)}</div>
          </div>
        </div>
      </div>

      {/* Price */}
      <div className="flex items-center justify-between p-4 bg-white border border-neutral-100 rounded-lg mb-5">
        <span className="text-sm text-neutral-600">Total</span>
        <span className="text-lg font-bold text-brand-400">{formatPrice(selectedService.price)}</span>
      </div>

      {/* Notes */}
      <div className="mb-6">
        <label className="flex items-center gap-1.5 text-xs font-medium text-neutral-600 uppercase tracking-wide mb-2">
          <IconNotes size={13} /> Special Requests <span className="normal-case text-neutral-400">(optional)</span>
        </label>
        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Any special requests or notes for your stylist..."
          rows={3}
          className="input resize-none"
        />
      </div>

      <button
        onClick={handleConfirm}
        disabled={loading}
        className="btn-primary w-full py-3 text-sm disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {loading ? 'Confirming...' : 'Confirm Booking'}
      </button>

      <p className="text-xs text-center text-neutral-400 mt-3">
        Free cancellation up to 24 hours before your appointment.
      </p>
    </div>
  );
}
