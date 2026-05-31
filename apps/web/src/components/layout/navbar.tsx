'use client';

import Link from 'next/link';
import { useSession, signOut } from 'next-auth/react';
import { useCartStore } from '@/store/cart';
import {
  IconShoppingBag,
  IconBell,
  IconUser,
  IconScissors,
  IconChevronDown,
  IconMenu2,
  IconX,
} from '@tabler/icons-react';
import { useState } from 'react';
import { cn } from '@/lib/utils';

const navLinks = [
  { label: 'Services', href: '/services' },
  { label: 'Stylists', href: '/stylists' },
  { label: 'Shop', href: '/shop' },
  { label: 'Book Now', href: '/book', highlight: true },
];

export function Navbar() {
  const { data: session } = useSession();
  const itemCount = useCartStore((s) => s.itemCount());
  const [mobileOpen, setMobileOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-neutral-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-brand-400 flex items-center justify-center">
              <IconScissors size={16} className="text-white" />
            </div>
            <span className="font-display text-xl font-semibold text-brand-800">GlowHer</span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  'px-4 py-2 rounded-md text-sm font-medium transition-colors',
                  link.highlight
                    ? 'bg-brand-400 text-white hover:bg-brand-600'
                    : 'text-neutral-600 hover:text-neutral-900 hover:bg-neutral-50'
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-2">
            {/* Cart */}
            <Link href="/shop/cart" className="relative p-2 text-neutral-600 hover:text-brand-400 transition-colors">
              <IconShoppingBag size={20} />
              {itemCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-brand-400 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                  {itemCount}
                </span>
              )}
            </Link>

            {/* Notifications */}
            {session && (
              <button className="p-2 text-neutral-600 hover:text-brand-400 transition-colors">
                <IconBell size={20} />
              </button>
            )}

            {/* User menu */}
            {session ? (
              <div className="relative">
                <button
                  onClick={() => setUserMenuOpen(!userMenuOpen)}
                  className="flex items-center gap-2 p-1.5 rounded-full hover:bg-neutral-50 transition-colors"
                >
                  <div className="w-8 h-8 rounded-full bg-brand-100 flex items-center justify-center text-brand-600 text-sm font-semibold">
                    {session.user?.name?.charAt(0) ?? 'U'}
                  </div>
                  <IconChevronDown size={14} className="text-neutral-400" />
                </button>

                {userMenuOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-md border border-neutral-100 py-1 z-50">
                    <Link href="/profile" className="block px-4 py-2 text-sm text-neutral-700 hover:bg-neutral-50" onClick={() => setUserMenuOpen(false)}>
                      My Profile
                    </Link>
                    <Link href="/profile/bookings" className="block px-4 py-2 text-sm text-neutral-700 hover:bg-neutral-50" onClick={() => setUserMenuOpen(false)}>
                      My Bookings
                    </Link>
                    <Link href="/profile/orders" className="block px-4 py-2 text-sm text-neutral-700 hover:bg-neutral-50" onClick={() => setUserMenuOpen(false)}>
                      My Orders
                    </Link>
                    {session.user?.role === 'admin' && (
                      <Link href="/admin" className="block px-4 py-2 text-sm text-brand-600 font-medium hover:bg-brand-50" onClick={() => setUserMenuOpen(false)}>
                        Admin Dashboard
                      </Link>
                    )}
                    <div className="border-t border-neutral-100 mt-1 pt-1">
                      <button
                        onClick={() => { signOut(); setUserMenuOpen(false); }}
                        className="w-full text-left px-4 py-2 text-sm text-red-500 hover:bg-red-50"
                      >
                        Sign Out
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="hidden md:flex items-center gap-2">
                <Link href="/login" className="btn-outline text-sm">Sign In</Link>
                <Link href="/register" className="btn-primary text-sm">Get Started</Link>
              </div>
            )}

            {/* Mobile menu toggle */}
            <button
              className="md:hidden p-2 text-neutral-600"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              {mobileOpen ? <IconX size={20} /> : <IconMenu2 size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile nav */}
      {mobileOpen && (
        <div className="md:hidden border-t border-neutral-100 bg-white px-4 py-3 space-y-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="block px-3 py-2 rounded-md text-sm font-medium text-neutral-700 hover:bg-neutral-50"
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          {!session && (
            <div className="flex gap-2 pt-2">
              <Link href="/login" className="btn-outline flex-1 text-center">Sign In</Link>
              <Link href="/register" className="btn-primary flex-1 text-center">Get Started</Link>
            </div>
          )}
        </div>
      )}
    </header>
  );
}
