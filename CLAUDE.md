# GlowHer — Development Guide

## Project Overview
GlowHer is a full-stack beauty salon platform for women (Sri Lanka market). Dual-sided: customers book appointments; stylists manage calendars. Admin control panel included.

## Monorepo Structure
```
glowher/
├── apps/
│   ├── web/      — Next.js 14 (App Router) frontend — port 3000
│   └── api/      — NestJS backend — port 3001
├── packages/
│   ├── db/       — Prisma schema + PrismaClient
│   └── types/    — Shared TypeScript types
```

## Key Commands
```bash
# Root (run everything)
npm run dev           # Start all apps

# Web only
cd apps/web && npm run dev

# API only
cd apps/api && npm run dev

# Database
cd packages/db && npx prisma migrate dev
cd packages/db && npx prisma studio
```

## Environment Setup
- Copy `apps/web/.env.example` → `apps/web/.env.local`
- Copy `apps/api/.env.example` → `apps/api/.env`
- Set `DATABASE_URL` (PostgreSQL) in api .env
- Set `NEXTAUTH_SECRET` and `JWT_SECRET` (min 32 chars)

## Tech Stack
- **Frontend**: Next.js 14 App Router, Tailwind CSS, shadcn/ui, Zustand, React Hook Form + Zod, date-fns, Framer Motion
- **Backend**: NestJS, Prisma, PostgreSQL, JWT auth
- **Payments**: Stripe (Phase 2)
- **Notifications**: SendGrid (email), Twilio (SMS) — Phase 3
- **File uploads**: Cloudinary

## Design System
- Primary color: `brand-400` = `#D4537E` (rose pink)
- Font: Plus Jakarta Sans (UI) + Cormorant Garamond (headings)
- Target market: Sri Lankan women — warm, luxurious, feminine aesthetic
- Currency: LKR (Sri Lankan Rupee)

## Build Phases
- **Phase 1 (MVP)**: Auth, services catalogue, stylist profiles, booking flow, admin dashboard ← *current*
- **Phase 2**: Stripe payments, product shop, orders, promotions
- **Phase 3**: Loyalty points, reviews, referrals, gift cards, SMS/push
- **Phase 4**: AI recommender, multi-location, React Native mobile app

## Auth
- NextAuth.js with Credentials + Google providers
- JWT strategy on NestJS API
- Role-based: `customer` | `stylist` | `admin`
- Session role augmented via `src/types/next-auth.d.ts`

## Database
- Prisma schema at `packages/db/prisma/schema.prisma`
- Run `prisma generate` after schema changes
- PostgreSQL required — use Railway/Supabase for hosted DB
