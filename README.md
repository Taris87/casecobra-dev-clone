# CaseCobra

A web shop for custom phone cases. Customers upload a photo, place it on a phone case in the design configurator, pick model, color, material and finish, and pay with Stripe. An admin dashboard lists incoming orders.

**Live demo:** [casecobra-dev-clone.vercel.app](https://casecobra-dev-clone.vercel.app)

## Features

- Image upload with drag and drop (UploadThing)
- Design configurator: move and resize the image on the case, choose phone model (iPhone X to 15), color, material and finish
- Live price calculation and order preview
- Checkout with Stripe; orders are confirmed through a Stripe webhook
- Order confirmation email via Resend (React Email template)
- Sign-in with Kinde; you can design a case without an account and sign in at checkout
- Thank-you page that checks the payment status directly with Stripe
- Admin dashboard with weekly and monthly revenue and an order status dropdown (awaiting shipment, shipped, fulfilled)

## Tech stack

- [Next.js 14](https://nextjs.org/) (App Router), React 18, TypeScript
- Tailwind CSS, shadcn/ui (Radix UI), Framer Motion
- PostgreSQL with [Prisma](https://www.prisma.io/)
- [Kinde](https://kinde.com/) for authentication
- [Stripe](https://stripe.com/) for payments
- [UploadThing](https://uploadthing.com/) for image uploads, `sharp` for image processing
- [Resend](https://resend.com/) and React Email for emails
- TanStack Query, Zod

The shop interface is in German.

## Getting started

Requirements: Node.js 18 or newer, a PostgreSQL database and accounts for Kinde, Stripe, UploadThing and Resend.

```bash
git clone https://github.com/Taris87/casecobra-dev-clone.git
cd casecobra-dev-clone
npm install          # also runs `prisma generate`
npx prisma db push   # creates the tables in your database
npm run dev
```

The app runs at [http://localhost:3000](http://localhost:3000).

## Environment variables

Copy [`.env.example`](.env.example) to `.env` in the project root and fill in these keys:

| Variable | Purpose |
| --- | --- |
| `DATABASE_URL` | PostgreSQL connection string |
| `NEXT_PUBLIC_SERVER_URL` | Base URL of the site, e.g. `http://localhost:3000` |
| `KINDE_CLIENT_ID`, `KINDE_CLIENT_SECRET`, `KINDE_ISSUER_URL` | Kinde application credentials |
| `KINDE_SITE_URL` | Base URL of the site |
| `KINDE_POST_LOGIN_REDIRECT_URL` | `<site>/auth-callback` |
| `KINDE_POST_LOGOUT_REDIRECT_URL` | Base URL of the site |
| `STRIPE_SECRET_KEY` | Stripe secret key |
| `STRIPE_WEBHOOK_SECRET` | Signing secret of the webhook that points to `/api/webhooks` |
| `UPLOADTHING_SECRET`, `UPLOADTHING_APP_ID` | UploadThing credentials |
| `RESEND_API_KEY` | Resend API key |
| `RESEND_FROM_EMAIL` | Optional sender address, defaults to `onboarding@resend.dev` |
| `ADMIN_EMAIL` | Email of the account that may open `/dashboard` |

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint |

## Project structure

```
prisma/              database schema
src/app/
  configure/         upload → design → preview steps
  auth-callback/     return point after sign-in
  thank-you/         order confirmation
  dashboard/         admin order overview
  api/               Kinde auth, UploadThing and Stripe webhook routes
src/components/      shared UI components and the email template
```

## Deployment

The live site runs on [Vercel](https://vercel.com/). Add the environment variables above to the Vercel project and register the Stripe webhook for `https://<your-domain>/api/webhooks`.

---

Made by [Steven](https://github.com/Taris87)
