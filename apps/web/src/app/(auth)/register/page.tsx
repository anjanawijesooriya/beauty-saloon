'use client';

import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { signIn } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { toast } from 'sonner';
import { IconBrandGoogle, IconUser, IconMail, IconLock, IconPhone } from '@tabler/icons-react';

const schema = z.object({
  full_name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email'),
  phone: z.string().optional(),
  password: z.string().min(8, 'Password must be at least 8 characters'),
  confirm_password: z.string(),
}).refine((d) => d.password === d.confirm_password, {
  message: 'Passwords do not match',
  path: ['confirm_password'],
});

type FormData = z.infer<typeof schema>;

export default function RegisterPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: FormData) => {
    setLoading(true);
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          full_name: data.full_name,
          email: data.email,
          phone: data.phone,
          password: data.password,
        }),
      });

      if (!res.ok) {
        const error = await res.json();
        toast.error(error.message ?? 'Registration failed');
        return;
      }

      await signIn('credentials', { email: data.email, password: data.password, redirect: false });
      toast.success('Welcome to GlowHer!');
      router.push('/');
    } catch {
      toast.error('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md">
      <div className="card p-8">
        <div className="text-center mb-8">
          <h1 className="font-display text-3xl font-semibold text-neutral-900 mb-1">Create account</h1>
          <p className="text-neutral-500 text-sm">Join GlowHer and start glowing</p>
        </div>

        <button
          onClick={() => signIn('google', { callbackUrl: '/' })}
          className="w-full flex items-center justify-center gap-3 border border-neutral-100 rounded-md py-2.5 text-sm font-medium text-neutral-700 hover:bg-neutral-50 transition-colors mb-5"
        >
          <IconBrandGoogle size={18} />
          Continue with Google
        </button>

        <div className="relative flex items-center gap-3 mb-5">
          <div className="flex-1 h-px bg-neutral-100" />
          <span className="text-xs text-neutral-400">or register with email</span>
          <div className="flex-1 h-px bg-neutral-100" />
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="label block mb-1.5">Full Name</label>
            <div className="relative">
              <IconUser size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
              <input {...register('full_name')} placeholder="Amasha Silva" className="input pl-9" />
            </div>
            {errors.full_name && <p className="text-xs text-red-500 mt-1">{errors.full_name.message}</p>}
          </div>

          <div>
            <label className="label block mb-1.5">Email</label>
            <div className="relative">
              <IconMail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
              <input {...register('email')} type="email" placeholder="you@example.com" className="input pl-9" />
            </div>
            {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email.message}</p>}
          </div>

          <div>
            <label className="label block mb-1.5">Phone <span className="text-neutral-400 normal-case">(optional)</span></label>
            <div className="relative">
              <IconPhone size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
              <input {...register('phone')} type="tel" placeholder="+94 77 123 4567" className="input pl-9" />
            </div>
          </div>

          <div>
            <label className="label block mb-1.5">Password</label>
            <div className="relative">
              <IconLock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
              <input {...register('password')} type="password" placeholder="Min 8 characters" className="input pl-9" />
            </div>
            {errors.password && <p className="text-xs text-red-500 mt-1">{errors.password.message}</p>}
          </div>

          <div>
            <label className="label block mb-1.5">Confirm Password</label>
            <div className="relative">
              <IconLock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
              <input {...register('confirm_password')} type="password" placeholder="••••••••" className="input pl-9" />
            </div>
            {errors.confirm_password && <p className="text-xs text-red-500 mt-1">{errors.confirm_password.message}</p>}
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn-primary w-full py-2.5 text-sm disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {loading ? 'Creating account...' : 'Create Account'}
          </button>
        </form>

        <p className="text-center text-sm text-neutral-500 mt-6">
          Already have an account?{' '}
          <Link href="/login" className="text-brand-400 font-medium hover:text-brand-600">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
