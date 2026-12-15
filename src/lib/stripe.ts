import Stripe from 'stripe'

// Stripe test mode: only test cards work and nothing is charged.
export const isStripeTestMode = (process.env.STRIPE_SECRET_KEY ?? '').startsWith(
  'sk_test_'
)

export const TEST_CARD_HINT =
  'Demo-Shop im Testmodus, es wird nichts abgebucht. Testkarte: 4242 4242 4242 4242, Ablaufdatum: beliebig in der Zukunft (z. B. 12/34), CVC: beliebig (z. B. 123), Name und Adresse: beliebig.'

// Shown when Checkout opens with the saved demo card and address prefilled.
export const PREFILLED_HINT =
  'Demo-Shop im Testmodus, es wird nichts abgebucht. Testkarte und Adresse sind schon eingetragen, klick einfach auf „Bezahlen“. Falls keine Karte ausgewählt ist: 4242 4242 4242 4242, Ablaufdatum 12/34, CVC 123.'

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY ?? '', {
  apiVersion: '2024-11-20.acacia',
  typescript: true,
})
