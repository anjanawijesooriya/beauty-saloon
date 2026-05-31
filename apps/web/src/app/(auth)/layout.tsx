import Link from 'next/link';
import { IconScissors } from '@tabler/icons-react';

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-brand-50 via-white to-purple-50 flex flex-col">
      <div className="p-6">
        <Link href="/" className="flex items-center gap-2 w-fit">
          <div className="w-8 h-8 rounded-full bg-brand-400 flex items-center justify-center">
            <IconScissors size={16} className="text-white" />
          </div>
          <span className="font-display text-xl font-semibold text-brand-800">GlowHer</span>
        </Link>
      </div>
      <div className="flex-1 flex items-center justify-center px-4 py-12">
        {children}
      </div>
    </div>
  );
}
