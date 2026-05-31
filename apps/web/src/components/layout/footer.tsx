import Link from 'next/link';
import { IconScissors, IconBrandInstagram, IconBrandFacebook, IconBrandTiktok } from '@tabler/icons-react';

export function Footer() {
  return (
    <footer className="bg-neutral-900 text-white mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-full bg-brand-400 flex items-center justify-center">
                <IconScissors size={16} className="text-white" />
              </div>
              <span className="font-display text-xl font-semibold">GlowHer</span>
            </div>
            <p className="text-neutral-400 text-sm leading-relaxed">
              Your go-to platform for premium beauty services. Book with confidence.
            </p>
            <div className="flex items-center gap-3 mt-4">
              <a href="#" className="text-neutral-400 hover:text-brand-400 transition-colors">
                <IconBrandInstagram size={20} />
              </a>
              <a href="#" className="text-neutral-400 hover:text-brand-400 transition-colors">
                <IconBrandFacebook size={20} />
              </a>
              <a href="#" className="text-neutral-400 hover:text-brand-400 transition-colors">
                <IconBrandTiktok size={20} />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-medium text-sm mb-4 text-neutral-200">Services</h4>
            <ul className="space-y-2 text-sm text-neutral-400">
              <li><Link href="/services?category=natural_hair" className="hover:text-brand-400 transition-colors">Natural Hair</Link></li>
              <li><Link href="/services?category=bridal" className="hover:text-brand-400 transition-colors">Bridal Beauty</Link></li>
              <li><Link href="/services?category=facial" className="hover:text-brand-400 transition-colors">Facials</Link></li>
              <li><Link href="/services?category=makeup" className="hover:text-brand-400 transition-colors">Makeup</Link></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-medium text-sm mb-4 text-neutral-200">Company</h4>
            <ul className="space-y-2 text-sm text-neutral-400">
              <li><Link href="/about" className="hover:text-brand-400 transition-colors">About Us</Link></li>
              <li><Link href="/stylists" className="hover:text-brand-400 transition-colors">Our Stylists</Link></li>
              <li><Link href="/shop" className="hover:text-brand-400 transition-colors">Beauty Shop</Link></li>
              <li><Link href="/contact" className="hover:text-brand-400 transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-medium text-sm mb-4 text-neutral-200">Support</h4>
            <ul className="space-y-2 text-sm text-neutral-400">
              <li><Link href="/faq" className="hover:text-brand-400 transition-colors">FAQ</Link></li>
              <li><Link href="/cancellation-policy" className="hover:text-brand-400 transition-colors">Cancellation Policy</Link></li>
              <li><Link href="/privacy" className="hover:text-brand-400 transition-colors">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-brand-400 transition-colors">Terms of Service</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-neutral-800 mt-10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-neutral-500">
          <p>© {new Date().getFullYear()} GlowHer. All rights reserved.</p>
          <p>Made with love for women everywhere.</p>
        </div>
      </div>
    </footer>
  );
}
