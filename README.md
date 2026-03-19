# GolfGives — Play Golf. Win Prizes. Give Back.

A subscription-based golf platform combining performance tracking, monthly prize draws, and charitable giving. Built as a full-stack web application with a modern, emotion-driven design.

## Live Demo

- **Website:** [golf-charity-platform-mauve.vercel.app](https://golf-charity-platform-mauve.vercel.app)
- **User Dashboard:** [/dashboard](https://golf-charity-platform-mauve.vercel.app/dashboard)
- **Admin Panel:** [/admin](https://golf-charity-platform-mauve.vercel.app/admin)

## Tech Stack

| Layer | Technology |
|---|---|
| **Frontend** | Next.js 16, React, TypeScript |
| **Styling** | Tailwind CSS, Framer Motion |
| **Backend** | Next.js API Routes |
| **Database** | Supabase (PostgreSQL) |
| **Authentication** | Supabase Auth (JWT) |
| **Payments** | Stripe (Checkout + Webhooks) |
| **Storage** | Supabase Storage (proof uploads) |
| **Deployment** | Vercel |

## Features

### Public Visitors
- View platform concept and homepage
- Browse charity directory with search/filter
- View individual charity profiles and events
- Understand draw mechanics and prize tiers

### Registered Subscribers
- **Score Management** — Enter up to 5 Stableford scores (1-45), rolling replacement logic, reverse chronological display
- **Monthly Draws** — View draw results, matched numbers highlighted, prize breakdowns
- **Charity Selection** — Choose from featured charities, adjustable contribution percentage (10-100%)
- **Standalone Donations** — One-time donations to any listed charity
- **Winner Proof Upload** — Upload score screenshots for verification
- **Dashboard** — Subscription status, scores, charity, draws, and winnings all in one place

### Admin Panel
- **User Management** — View/edit profiles, scores, subscriptions. Promote/demote admin roles
- **Draw Management** — Configure random or algorithmic draws, run simulations, publish results with automatic winner calculation
- **Charity Management** — Full CRUD for charities, toggle featured status
- **Winners Management** — Verify proof submissions (approve/reject), track payment status (pending/paid)
- **Reports & Analytics** — Total users, active subscriptions, prize pool totals, charity contributions, draw statistics

### Subscription & Payment
- Monthly ($9.99) and Yearly ($99) plans via Stripe Checkout
- Real-time subscription status validation
- Lifecycle management: active, cancelled, lapsed, past_due
- Non-subscribers see restricted access with subscription gate overlay

### Draw & Prize Engine
- **Random Draw** — Standard lottery-style generation (5 numbers, 1-45)
- **Algorithmic Draw** — Weighted by least frequent user scores
- **Prize Pool Split** — 5-match: 40% (jackpot, rolls over), 4-match: 35%, 3-match: 25%
- **Simulation Mode** — Admin can preview before publishing
- **Jackpot Rollover** — Unclaimed 5-match prize carries to next month

### UI/UX
- Dark, modern, emotion-driven design (not traditional golf aesthetics)
- Framer Motion animations and micro-interactions
- Skeleton loaders on every page for instant navigation feel
- Custom confirmation modals (no browser dialogs)
- Mobile-first, fully responsive
- Debounced inputs for optimal performance

## Project Structure

```
src/
├── app/
│   ├── (auth)/           # Login & Signup pages
│   ├── (main)/           # Authenticated user pages (dashboard, scores, draws, settings)
│   ├── (admin)/          # Admin panel pages (users, draws, charities, winners, reports)
│   ├── charities/        # Public + authenticated charity pages
│   └── api/              # API routes (auth, stripe, draws, donations)
├── components/
│   ├── dashboard/        # Dashboard card components
│   ├── home/             # Homepage sections (hero, how-it-works, prizes, charity, CTA)
│   ├── layout/           # Navbar, Footer, Sidebar
│   └── ui/               # Shared UI (skeleton, confirm modal, subscription gate)
├── lib/
│   ├── supabase/         # Supabase clients (browser, server, admin)
│   ├── stripe.ts         # Stripe configuration
│   └── email.ts          # Email notification templates
├── types/
│   └── database.ts       # TypeScript types for all database tables
└── middleware.ts          # Auth middleware for route protection
```

## Database Schema

| Table | Purpose |
|---|---|
| `profiles` | User profiles (extends Supabase Auth) |
| `subscriptions` | Stripe subscription tracking |
| `scores` | Golf scores (Stableford, 1-45) |
| `charities` | Charity directory |
| `charity_events` | Charity events (golf days, etc.) |
| `draws` | Monthly prize draws |
| `winners` | Draw results and verification |
| `donations` | Standalone charity donations |

All tables have Row Level Security (RLS) policies with admin overrides.

## Getting Started

### Prerequisites
- Node.js 18+
- Supabase account
- Stripe account (test mode)

### Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/suhaniawasthi10/golf-charity-platform.git
   cd golf-charity-platform
   npm install
   ```

2. **Configure environment variables**
   ```bash
   cp .env.local.example .env.local
   ```
   Fill in your Supabase and Stripe keys.

3. **Set up the database**
   Run the SQL files in Supabase SQL Editor in this order:
   - `supabase/schema.sql` — Creates all tables, RLS policies, and triggers
   - `supabase/admin-policies.sql` — Admin RLS policies
   - `supabase/seed.sql` — Sample charity data

4. **Run the development server**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000)

## Environment Variables

| Variable | Description |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anonymous key |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase service role key (server-side only) |
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` | Stripe publishable key |
| `STRIPE_SECRET_KEY` | Stripe secret key |
| `STRIPE_WEBHOOK_SECRET` | Stripe webhook signing secret |
| `NEXT_PUBLIC_APP_URL` | Application URL |
| `ADMIN_EMAIL` | Auto-admin email(s), comma-separated |

## Scalability Considerations

- Database schema supports multi-country expansion
- Extensible to teams/corporate accounts
- Campaign module ready for future activation
- Codebase structured to support a mobile app version
- All API routes are stateless and serverless-ready

---

Built for the Digital Heroes Full-Stack Development Trainee Selection Process.
