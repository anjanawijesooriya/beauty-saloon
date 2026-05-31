'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  IconLayoutDashboard,
  IconCalendar,
  IconUsers,
  IconScissors,
  IconShoppingBag,
  IconTag,
  IconChartBar,
  IconBell,
  IconMapPin,
  IconScissors as IconLogo,
} from '@tabler/icons-react';
import { cn } from '@/lib/utils';

const NAV_ITEMS = [
  { label: 'Dashboard', href: '/admin', icon: IconLayoutDashboard },
  { label: 'Bookings', href: '/admin/bookings', icon: IconCalendar },
  { label: 'Customers', href: '/admin/customers', icon: IconUsers },
  { label: 'Stylists', href: '/admin/stylists', icon: IconScissors },
  { label: 'Services', href: '/admin/services', icon: IconScissors },
  { label: 'Products', href: '/admin/products', icon: IconShoppingBag },
  { label: 'Promotions', href: '/admin/promotions', icon: IconTag },
  { label: 'Analytics', href: '/admin/analytics', icon: IconChartBar },
  { label: 'Notifications', href: '/admin/notifications', icon: IconBell },
  { label: 'Locations', href: '/admin/locations', icon: IconMapPin },
];

export function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 h-full w-64 bg-white border-r border-neutral-100 flex flex-col z-40">
      {/* Brand */}
      <div className="p-5 border-b border-neutral-100">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-brand-400 flex items-center justify-center">
            <IconLogo size={16} className="text-white" />
          </div>
          <div>
            <div className="font-display font-semibold text-brand-800 text-sm">GlowHer</div>
            <div className="text-[10px] text-neutral-400 uppercase tracking-wide">Admin Panel</div>
          </div>
        </Link>
      </div>

      {/* Nav */}
      <nav className="flex-1 p-3 space-y-0.5 overflow-y-auto">
        {NAV_ITEMS.map(({ label, href, icon: Icon }) => {
          const active = pathname === href || (href !== '/admin' && pathname.startsWith(href));
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                'flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors',
                active
                  ? 'bg-brand-50 text-brand-600'
                  : 'text-neutral-600 hover:bg-neutral-50 hover:text-neutral-900'
              )}
            >
              <Icon size={16} className={active ? 'text-brand-400' : 'text-neutral-400'} />
              {label}
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-neutral-100">
        <Link href="/" className="text-xs text-neutral-400 hover:text-brand-400 transition-colors">
          ← Back to site
        </Link>
      </div>
    </aside>
  );
}
