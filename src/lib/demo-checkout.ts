import Stripe from 'stripe'
import { DEMO_CUSTOMER } from '@/config/demo'
import { stripe } from '@/lib/stripe'

// Sample address used to prefill Stripe Checkout in the demo shop (test mode).
const DEMO_ADDRESS: Stripe.AddressParam = {
  line1: DEMO_CUSTOMER.street,
  postal_code: DEMO_CUSTOMER.postalCode,
  city: DEMO_CUSTOMER.city,
  country: DEMO_CUSTOMER.country,
}

/**
 * Test mode only. Returns a Stripe customer for this user that already has a
 * name, a shipping address and the Visa test card (4242 4242 4242 4242)
 * saved with allow_redisplay "always". Passing this customer to Checkout
 * prefills email, name, card, billing and shipping address, so the buyer
 * only has to click "Pay".
 */
export async function getDemoCustomerId({
  email,
  name,
}: {
  email: string
  name: string
}): Promise<string> {
  const existing = await stripe.customers.list({ email, limit: 1 })

  let customer = existing.data[0]
  if (!customer) {
    customer = await stripe.customers.create({
      email,
      name,
      address: DEMO_ADDRESS,
      shipping: { name, address: DEMO_ADDRESS },
      metadata: { demo: 'true' },
    })
  } else if (!customer.shipping?.address?.line1) {
    customer = await stripe.customers.update(customer.id, {
      name: customer.name ?? name,
      shipping: { name: customer.name ?? name, address: DEMO_ADDRESS },
    })
  }

  const cards = await stripe.customers.listPaymentMethods(customer.id, {
    type: 'card',
    limit: 20,
  })
  const hasPrefillableCard = cards.data.some(
    (pm) => pm.allow_redisplay === 'always'
  )

  if (!hasPrefillableCard) {
    // pm_card_visa is Stripe's test token for the 4242 Visa card
    const card = await stripe.paymentMethods.attach('pm_card_visa', {
      customer: customer.id,
    })
    await stripe.paymentMethods.update(card.id, {
      allow_redisplay: 'always',
      billing_details: {
        name: customer.name ?? name,
        email,
        address: DEMO_ADDRESS,
      },
    })
  }

  return customer.id
}
