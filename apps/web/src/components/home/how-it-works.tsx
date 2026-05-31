import { IconSearch, IconCalendar, IconSparkles } from '@tabler/icons-react';

const steps = [
  {
    icon: IconSearch,
    title: 'Browse & Choose',
    desc: 'Explore services and stylists by category, rating, and availability.',
    step: '01',
  },
  {
    icon: IconCalendar,
    title: 'Book a Slot',
    desc: 'Select your preferred date and time. Pay a deposit or in full.',
    step: '02',
  },
  {
    icon: IconSparkles,
    title: 'Glow Up',
    desc: 'Arrive and enjoy. Earn loyalty points for every visit.',
    step: '03',
  },
];

export function HowItWorks() {
  return (
    <section className="bg-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <h2 className="font-display text-4xl font-semibold text-neutral-900 mb-3">How It Works</h2>
          <p className="text-neutral-500 max-w-sm mx-auto">
            Three simple steps to your next beauty experience.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 relative">
          {/* Connector line */}
          <div className="hidden md:block absolute top-10 left-1/6 right-1/6 h-px bg-brand-100" />

          {steps.map(({ icon: Icon, title, desc, step }) => (
            <div key={step} className="relative text-center">
              <div className="relative inline-block mb-6">
                <div className="w-20 h-20 rounded-full bg-brand-50 flex items-center justify-center mx-auto">
                  <Icon size={28} className="text-brand-400" />
                </div>
                <span className="absolute -top-1 -right-1 w-6 h-6 bg-brand-400 text-white text-xs font-bold rounded-full flex items-center justify-center">
                  {step}
                </span>
              </div>
              <h3 className="font-semibold text-neutral-900 mb-2">{title}</h3>
              <p className="text-sm text-neutral-500 leading-relaxed max-w-xs mx-auto">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
