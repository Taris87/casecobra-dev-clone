import { DEMO_CARD, DEMO_CUSTOMER } from '@/config/demo'
import Stripe from 'stripe'

// Stripe test mode: only test cards work and nothing is charged.
export const isStripeTestMode = (process.env.STRIPE_SECRET_KEY ?? '').startsWith(
  'sk_test_'
)

const cardNumber = DEMO_CARD.number.replace(/\s/g, '')

// Shown above the pay button: test data to copy and paste.
export const TEST_CARD_HINT = `**Demo-Shop im Testmodus, es wird nichts abgebucht.** Testdaten zum Kopieren: Kartennummer **${cardNumber}** · Ablaufdatum **${DEMO_CARD.expiry}** · CVC **${DEMO_CARD.cvc}** · Name **${DEMO_CUSTOMER.name}**`

// Shown above the pay button when the demo card is already prefilled.
export const PREFILLED_HINT = `**Demo-Shop im Testmodus, es wird nichts abgebucht.** Testkarte und Adresse sind schon eingetragen, klick einfach auf „Bezahlen“. Falls etwas fehlt: Kartennummer **${cardNumber}** · Ablaufdatum **${DEMO_CARD.expiry}** · CVC **${DEMO_CARD.cvc}** · Name **${DEMO_CUSTOMER.name}**`

// Shown next to the shipping address fields.
export const ADDRESS_HINT = `Testadresse zum Kopieren: **${DEMO_CUSTOMER.street}** · PLZ **${DEMO_CUSTOMER.postalCode}** · Stadt **${DEMO_CUSTOMER.city}**`

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY ?? '', {
  apiVersion: '2024-11-20.acacia',
  typescript: true,
})
