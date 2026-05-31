'use client';

import { useSession } from 'next-auth/react';
import { redirect } from 'next/navigation';
import { IconCalendar, IconShoppingBag, IconGift, IconStar, IconUser } from '@tabler/icons-react';
import Link from 'next/link';

const TIER_THRESHOLDS = { Bronze: 0, Silver: 5000, Gold: 20000 };

export default function ProfilePage() {
  const { data: session, status } = useSession();

  if (status === 'unauthenticated') redirect('/login');
  if (status === 'loading') return <div className="flex items-center justify-center min-h-screen"><div className="text-neutral-400">Loading...</div></div>;

  const user = session?.user;
  const loyaltyPoints = 1240; // TODO: fetch from API
  const tier = loyaltyPoints >= 20000 ? 'Gold' : loyaltyPoints >= 5000 ? 'Silver' : 'Bronze';

  const tierColors = { Bronze: 'text-amber-700 bg-amber-50', Silver: 'text-neutral-600 bg-neutral-100', Gold: 'text-gold-600 bg-gold-100' };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Profile header */}
      <div className="card p-6 mb-6 flex items-start gap-5">
        <div className="w-20 h-20 rounded-full bg-brand-100 text-brand-600 text-2xl font-semibold flex items-center justify-center shrink-0">
          {user?.name?.charAt(0) ?? 'U'}
        </div>
        <div className="flex-1">
          <h1 className="font-display text-2xl font-semibold text-neutral-900">{user?.name}</h1>
          <p className="text-neutral-500 text-sm mb-3">{user?.email}</p>
          <div className="flex items-center gap-3">
            <span className={`text-xs font-semibold px-3 py-1 rounded-full ${tierColors[tier as keyof typeof tierColors]}`}>
              {tier} Member
            </span>
            <span className="text-sm text-neutral-500">
              <span className="font-semibold text-brand-400">{loyaltyPoints.toLocaleString()}</span> loyalty points
            </span>
          </div>
        </div>
        <Link href="/profile/edit" className="btn-outline text-sm">
          Edit Profile
        </Link>
      </div>

      {/* Quick links */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { href: '/profile/bookings', icon: IconCalendar, label: 'My Bookings', desc: 'View all appointments' },
          { href: '/profile/orders', icon: IconShoppingBag, label: 'My Orders', desc: 'Track your orders' },
          { href: '/profile/reviews', icon: IconStar, label: 'My Reviews', desc: 'Rate past services' },
          { href: '/profile/gift-cards', icon: IconGift, label: 'Gift Cards', desc: 'View and redeem cards' },
        ].map(({ href, icon: Icon, label, desc }) => (
          <Link key={href} href={href} className="card p-4 hover:shadow-md transition-all hover:-translate-y-0.5">
            <Icon size={20} className="text-brand-400 mb-2" />
            <div className="font-medium text-neutral-900 text-sm">{label}</div>
            <div className="text-xs text-neutral-500 mt-0.5">{desc}</div>
          </Link>
        ))}
      </div>
    </div>
  );
}
