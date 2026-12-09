# IRONFORGE — Gym Management Platform

A full-stack single-gym starter built with Next.js App Router, TypeScript, Tailwind CSS, Better Auth, Prisma, Neon PostgreSQL, Stripe Checkout, Motion/GSAP and React Three Fiber.

## Included
- Public landing page and membership plans
- Email/password registration and login (Better Auth)
- Server-protected ADMIN, TRAINER and MEMBER dashboards
- Admin: account/role management, membership plan creation, subscription/revenue overview
- Trainer: member list and workout assignment
- Member: membership status, workout list, attendance check-in/out
- Stripe Checkout and signed webhook payment confirmation
- 3D hero object, GSAP scroll reveals and responsive dark styling

## 1. Requirements
Node.js 20.9+, npm, a Neon PostgreSQL database and a Stripe account (test mode is fine).

## 2. Install
```bash
npm install
cp .env.example .env
```
Fill in `DATABASE_URL`, `DIRECT_URL`, `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL`, `NEXT_PUBLIC_APP_URL`, `STRIPE_SECRET_KEY`, and `STRIPE_WEBHOOK_SECRET`. Generate a secret with `openssl rand -base64 32`.

Use Neon connection pooling for `DATABASE_URL` and the direct (unpooled) connection for `DIRECT_URL`. Both should use SSL.

## 3. Database
```bash
npx prisma generate
npx prisma db push
npm run db:seed
```
`db:push` is convenient for a first local setup. For production schema history, use `npx prisma migrate dev --name init` during development and `npx prisma migrate deploy` in deployment.

## 4. Create your first admin
1. Start the app: `npm run dev`.
2. Register an account at http://localhost:3000/register.
3. In another terminal run:
```bash
npx tsx prisma/promote-user.ts your-email@example.com ADMIN
```
Promote a second account to `TRAINER` with the same command and `TRAINER`. New signups are always MEMBER; users cannot select their own role.

## 5. Stripe webhooks
In Stripe Dashboard create a webhook endpoint:
`https://YOUR_DOMAIN/api/stripe/webhook`
Subscribe to `checkout.session.completed`. Copy its signing secret into `STRIPE_WEBHOOK_SECRET`.
For local testing install Stripe CLI and run:
```bash
stripe listen --forward-to localhost:3000/api/stripe/webhook
```
Copy the CLI `whsec_...` value into `.env` and restart the app. Use Stripe test keys and test card `4242 4242 4242 4242` with any future expiry and CVC.

**Currency note:** membership prices in the seed are stored in cents and checkout currently uses USD. Change the currency and display formatting deliberately if your gym will charge BDT; confirm Stripe account/currency availability first. The webhook currently activates a 30-day subscription; adjust it to use the selected plan's `durationDays` (recommended production enhancement) before launch.

## 6. Run
```bash
npm run dev
```
Visit http://localhost:3000.

## Important production checklist
- Configure a real email verification and password-reset delivery provider in Better Auth before accepting real customers.
- Add rate limiting, CSRF/origin policy, audit logging and monitoring.
- Restrict admin role changes to trusted staff; protect admin accounts with MFA.
- Implement subscription expiry jobs, refunds, failed-payment handling, idempotent webhook event storage and Stripe customer portal if needed.
- Validate membership expiry and active status for gym entry; attendance UI is a starter workflow, not a physical access-control system.
- Add pagination/search and more granular trainer-to-member assignment rules for larger gyms.
- Keep all secrets server-side; never expose Stripe secret or Better Auth secret through `NEXT_PUBLIC_` variables.

## Notes
The app uses the `@/` alias mapped to `src/`. shadcn/ui is configured in `components.json`; the included Button is a small local primitive so the starter runs without requiring generated component files. Add further shadcn components using `npx shadcn@latest add ...`.
