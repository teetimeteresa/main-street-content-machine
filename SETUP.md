# Main Street Content Machine — Setup Guide

## Overview
A fully automated web app that sells monthly social media and email marketing content kits to small businesses. Built with Next.js 16, TypeScript, Tailwind CSS, SQLite (via Prisma), Stripe, Resend, and OpenAI.

## What's Built

### 13 Pages
1. **Homepage** — Hero, pain points, how-it-works, pricing overview, CTA
2. **Pricing** — 3 tiers (Rescue Kit $497, Monthly Machine $197/mo, Growth Kit $297/mo)
3. **Free Post Ideas Generator** — Business type + tone + email gate → 5 ideas
4. **Quiz** — "What Should Your Business Post This Week?" — 8 questions
5. **Checkout Success** — Celebration + onboarding link
6. **Customer Onboarding** — 4-step form with all 16+ fields
7. **Customer Dashboard** — Subscription info, content kit, downloads
8. **Admin Dashboard** — Stats, customers table, quick actions
9. **Blog** — 8 SEO-optimized blog post cards
10. **FAQ** — 10 accordion questions
11. **Contact** — Contact form
12. **Privacy Policy** — Full legal template
13. **Terms of Service** — Full legal template

### Backend Infrastructure
- **Prisma** with SQLite — models for User, Lead, Subscription, Purchase, Onboarding, ContentKit, EmailLog, MarketingContent, PageView
- **NextAuth.js** — email/password authentication with JWT sessions
- **Stripe** — SDK, checkout helper, webhook handler shell
- **Resend** — email sending (with mock mode when no API key)
- **OpenAI** — AI content generation (with mock mode when no API key)
- **Middleware** — Protects /dashboard, /admin, /onboarding, /success routes

## Accounts You Need to Create

### 1. Stripe (Payments)
- Go to https://dashboard.stripe.com/register
- Create products:
  - "Content Rescue Kit" — $497 one-time (price ID: price_xxx)
  - "Monthly Content Machine" — $197/month subscription
  - "Main Street Growth Kit" — $297/month subscription
- Get keys: `STRIPE_SECRET_KEY`, `STRIPE_PUBLISHABLE_KEY`
- Create a webhook endpoint: `https://yourdomain.com/api/webhooks/stripe`
- Get the webhook signing secret: `STRIPE_WEBHOOK_SECRET`

### 2. OpenAI (Content Generation)
- Go to https://platform.openai.com/
- Create an API key: `OPENAI_API_KEY`
- Recommended model: gpt-4o-mini (cheap and fast)

### 3. Resend (Email)
- Go to https://resend.com
- Verify your domain
- Create an API key: `RESEND_API_KEY`
- Set your from email: `RESEND_FROM_EMAIL`

### 4. GitHub & Vercel (Hosting)
- Push code to GitHub
- Import into Vercel for automatic deployment
- Set all environment variables in Vercel dashboard

## Environment Variables (.env)
```
DATABASE_URL="file:./dev.db"
NEXTAUTH_URL="http://localhost:3000"  # or your production URL
NEXTAUTH_SECRET="generate-a-random-string-here"
STRIPE_SECRET_KEY="sk_..."
STRIPE_PUBLISHABLE_KEY="pk_..."
STRIPE_WEBHOOK_SECRET="whsec_..."
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY="pk_..."
STRIPE_PRICE_CONTENT_RESCUE="price_..."
STRIPE_PRICE_MONTHLY_MACHINE="price_..."
STRIPE_PRICE_PREMIUM_GROWTH="price_..."
RESEND_API_KEY="re_..."
RESEND_FROM_EMAIL="hello@yourdomain.com"
OPENAI_API_KEY="sk-..."
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

## Quick Start
```bash
cd mainstreet-content-machine
cp .env.example .env
# Fill in .env with your keys
npm install
npx prisma generate
npx prisma db push
npm run dev
```

## Testing Before Launch
1. **Without API keys**: Everything runs in mock mode — content generation returns sample data, emails log to console instead of sending
2. **Test the flow**: Homepage → Free Generator → Enter email → See 5 ideas
3. **Test pricing**: Click "Get Started" → Stripe test checkout
4. **Test dashboard**: After "purchase" → /success → /onboarding → /dashboard
5. **Use Stripe test mode** with card number 4242 4242 4242 4242

## Launch Checklist
- [ ] Push to GitHub
- [ ] Deploy to Vercel
- [ ] Add custom domain
- [ ] Set all environment variables in Vercel
- [ ] Configure Stripe webhook
- [ ] Verify Resend domain
- [ ] Test full purchase flow with real Stripe test card
- [ ] Test email delivery (Resend test mode)
- [ ] Test content generation (OpenAI test)
- [ ] Add Google Analytics or Plausible for analytics
