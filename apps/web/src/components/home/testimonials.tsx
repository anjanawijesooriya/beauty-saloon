import { IconStar, IconQuote } from '@tabler/icons-react';

const TESTIMONIALS = [
  {
    id: '1',
    name: 'Amasha Silva',
    service: 'Bridal Hair & Makeup',
    rating: 5,
    comment: 'Absolutely flawless service for my wedding day. The stylist listened to every detail and exceeded my expectations.',
    initials: 'AS',
  },
  {
    id: '2',
    name: 'Thilini Gunawardena',
    service: 'Box Braids',
    rating: 5,
    comment: 'Best braiding experience I\'ve ever had. So neat, so comfortable — and the booking process was so easy!',
    initials: 'TG',
  },
  {
    id: '3',
    name: 'Sachini Rathnayake',
    service: 'Glow Facial',
    rating: 5,
    comment: 'My skin has never felt this good. The facial was deeply relaxing and my skin glowed for days afterward.',
    initials: 'SR',
  },
];

export function TestimonialsSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-display text-4xl font-semibold text-neutral-900 mb-3">What Our Clients Say</h2>
          <p className="text-neutral-500">Verified reviews from real GlowHer customers</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t) => (
            <div key={t.id} className="card-highlight p-6 relative">
              <IconQuote size={24} className="text-brand-200 absolute top-4 right-4" />
              <div className="flex items-center gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <IconStar key={i} size={14} className="text-gold-400 fill-gold-400" />
                ))}
              </div>
              <p className="text-neutral-700 text-sm leading-relaxed mb-5">&ldquo;{t.comment}&rdquo;</p>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-brand-100 text-brand-600 text-sm font-semibold flex items-center justify-center">
                  {t.initials}
                </div>
                <div>
                  <div className="text-sm font-semibold text-neutral-900">{t.name}</div>
                  <div className="text-xs text-neutral-500">{t.service}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
