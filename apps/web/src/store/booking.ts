import { create } from 'zustand';
import type { Service, Stylist } from '@glowher/types';

interface BookingState {
  selectedService: Service | null;
  selectedStylist: Stylist | null;
  selectedDate: Date | null;
  selectedTime: string | null;
  notes: string;
  step: 1 | 2 | 3 | 4;

  setService: (service: Service) => void;
  setStylist: (stylist: Stylist) => void;
  setDate: (date: Date) => void;
  setTime: (time: string) => void;
  setNotes: (notes: string) => void;
  setStep: (step: 1 | 2 | 3 | 4) => void;
  reset: () => void;
}

const initialState = {
  selectedService: null,
  selectedStylist: null,
  selectedDate: null,
  selectedTime: null,
  notes: '',
  step: 1 as const,
};

export const useBookingStore = create<BookingState>()((set) => ({
  ...initialState,
  setService: (service) => set({ selectedService: service, step: 2 }),
  setStylist: (stylist) => set({ selectedStylist: stylist, step: 3 }),
  setDate: (date) => set({ selectedDate: date }),
  setTime: (time) => set({ selectedTime: time }),
  setNotes: (notes) => set({ notes }),
  setStep: (step) => set({ step }),
  reset: () => set(initialState),
}));
