# G1ASS Store — Production Deployment Checklist

Use this checklist before every production deployment. Each section must be verified and signed off.

---

## 1. Environment Variables

All secrets must be set in the deployment platform (Vercel, AWS, etc.) — **never** commit them to the repository.

| Variable | Required | Notes |
|---|---|---|
| `AUTH_SECRET` | Yes | Generate with `openssl rand -base64 32`. NextAuth v5 uses `AUTH_SECRET` instead of `NEXTAUTH_SECRET`. |
| `NEXTAUTH_URL` | Vercel auto-detects | Set manually for non-Vercel hosts (e.g. `https://g1ass.store`). |
| `GOOGLE_CLIENT_ID` | Yes | Google Cloud Console OAuth 2.0 credential. |
| `GOOGLE_CLIENT_SECRET` | Yes | Google Cloud Console OAuth 2.0 credential. |
| `FACEBOOK_CLIENT_ID` | Yes | Meta for Developers app ID. |
| `FACEBOOK_CLIENT_SECRET` | Yes | Meta for Developers app secret. |
| `ADMIN_EMAIL` | Yes | Email address that has admin dashboard access. |
| `DATABASE_URL` | Yes | Supabase pooled connection string (with `?pgbouncer=true`). |
| `DATABASE_DIRECT_URL` | Yes | Supabase direct connection string (for migrations). |
| `MONGODB_URI` | Yes | MongoDB Atlas connection string. |
| `MONGODB_DB_NAME` | Yes | Defaults to `g1ass_catalog`. |
| `REDIS_URL` | Recommended | Required for production rate limiting. Use Upstash Redis. |
| `STRIPE_SECRET_KEY` | Yes | Live key (`sk_live_...`). |
| `STRIPE_PUBLISHABLE_KEY` | Yes | Live key (`pk_live_...`). |
| `STRIPE_WEBHOOK_SECRET` | Yes | Webhook signing secret (`whsec_...`). |
| `KPAY_API_KEY` | Yes | KBZ Pay production API key. |
| `KPAY_MERCHANT_ID` | Yes | KBZ Pay merchant ID. |
| `WAVEPAY_API_KEY` | Yes | WavePay production API key. |
| `WAVEPAY_MERCHANT_ID` | Yes | WavePay merchant ID. |
| `OPENAI_API_KEY` | Recommended | For AI translations and recommendations. |
| `SENDGRID_API_KEY` | Recommended | For transactional emails. |
| `AWS_ACCESS_KEY_ID` | Recommended | For S3 image storage. |
| `AWS_SECRET_ACCESS_KEY` | Recommended | For S3 image storage. |
| `SENTRY_DSN` | Recommended | For error monitoring. |

---

## 2. Database Migrations

Run the following commands **before** deploying the new build:

```bash
# Generate Prisma Client
npx prisma generate

# Apply pending migrations to the production PostgreSQL database
npx prisma migrate deploy

# (Optional) Verify the schema matches
npx prisma db pull --print
```

Ensure the MongoDB Atlas cluster has the required indexes by running:

```bash
npx tsx scripts/seed-catalog.ts --indexes-only
```

---

## 3. OAuth Redirect URIs

### Google Cloud Console

Navigate to **APIs & Services > Credentials > OAuth 2.0 Client ID** and add:

- Authorized JavaScript origins: `https://g1ass.store`
- Authorized redirect URIs: `https://g1ass.store/api/auth/callback/google`

### Meta for Developers (Facebook)

Navigate to **Facebook Login > Settings** and add:

- Valid OAuth Redirect URIs: `https://g1ass.store/api/auth/callback/facebook`
- App Domains: `g1ass.store`

Ensure the Facebook app is set to **Live** mode (not Development).

---

## 4. Payment Gateway Setup

### Stripe

- [ ] Switch from test keys (`sk_test_`) to live keys (`sk_live_`)
- [ ] Register the webhook endpoint: `https://g1ass.store/api/webhooks/stripe`
- [ ] Subscribe to events: `checkout.session.completed`, `payment_intent.succeeded`, `payment_intent.payment_failed`
- [ ] Verify webhook signature validation is working

### KBZ Pay (KPay)

- [ ] Obtain production API credentials from KBZ Bank
- [ ] Register callback URL: `https://g1ass.store/api/webhooks/kpay`
- [ ] Test a real transaction in the KPay sandbox before going live

### WavePay

- [ ] Obtain production merchant credentials
- [ ] Configure callback URL in the WavePay merchant portal
- [ ] Verify currency handling (MMK)

---

## 5. CDN / Image Storage Setup

- [ ] Create an S3 bucket (`g1ass-store-assets`) in `ap-southeast-1`
- [ ] Configure CORS on the bucket to allow uploads from `https://g1ass.store`
- [ ] Set up CloudFront distribution pointing to the S3 bucket
- [ ] Configure the custom domain `cdn.g1ass.store` with an SSL certificate
- [ ] Verify `next.config.ts` `images.remotePatterns` includes all image sources

---

## 6. Monitoring & Observability

- [ ] **Sentry**: Install `@sentry/nextjs`, configure `SENTRY_DSN`, and verify source maps upload
- [ ] **Vercel Analytics**: Enable Web Vitals and Speed Insights in the Vercel dashboard
- [ ] **Uptime monitoring**: Set up a health check on `https://g1ass.store/api/health` (create if needed)
- [ ] **Log aggregation**: Configure structured logging (e.g. Axiom, Datadog, or Vercel Logs)
- [ ] **Alerting**: Set up alerts for 5xx error rate spikes, high latency, and payment failures

---

## 7. Security Checklist

- [ ] `AUTH_SECRET` is a strong random value (minimum 32 characters)
- [ ] `poweredByHeader` is `false` in `next.config.ts` (hides `X-Powered-By: Next.js`)
- [ ] CSP headers are configured in `next.config.ts` and `middleware.ts`
- [ ] HSTS header is set with `max-age=63072000; includeSubDomains; preload`
- [ ] `X-Frame-Options: DENY` prevents clickjacking
- [ ] `X-Content-Type-Options: nosniff` prevents MIME sniffing
- [ ] Admin routes (`/admin/*`) are protected by session + email check
- [ ] All API routes that access user data validate the session
- [ ] Rate limiting is active on API routes (replace in-memory store with Redis for production)
- [ ] `robots.txt` disallows `/admin`, `/api`, `/checkout`, `/profile`, `/orders`, `/settings`
- [ ] HTTPS is enforced (redirect HTTP to HTTPS at the CDN/load-balancer level)
- [ ] No secrets are committed to the repository (check `.gitignore`)
- [ ] Stripe webhook endpoints validate the `stripe-signature` header
- [ ] Database connection strings use SSL (`?sslmode=require`)

---

## 8. Performance Checklist

- [ ] Run `next build` and verify no build errors
- [ ] Check bundle size with `@next/bundle-analyzer`
- [ ] Verify images are served via `next/image` with proper `width`/`height`
- [ ] Confirm static pages are ISR or SSG where possible
- [ ] Test Lighthouse score (target: Performance > 90, Accessibility > 95)
- [ ] Verify `compress: true` is set in `next.config.ts`

---

## 9. Pre-Launch Smoke Tests

- [ ] Home page loads correctly
- [ ] Google OAuth sign-in flow works end-to-end
- [ ] Facebook OAuth sign-in flow works end-to-end
- [ ] Product search returns results
- [ ] Add to cart and checkout flow completes
- [ ] KPay payment flow works
- [ ] WavePay payment flow works
- [ ] Stripe card payment flow works
- [ ] Order confirmation email is received
- [ ] Admin dashboard is accessible only to the admin email
- [ ] 404 page renders correctly for unknown routes
- [ ] Mobile responsive layout works on iOS Safari and Android Chrome

---

## 10. Post-Launch

- [ ] Monitor error rates in Sentry for the first 24 hours
- [ ] Verify payment webhook deliveries in Stripe/KPay/WavePay dashboards
- [ ] Check database connection pool usage
- [ ] Submit sitemap to Google Search Console
- [ ] Verify OG image renders correctly on social media (use https://opengraph.xyz)
