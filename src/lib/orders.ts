import { db } from '@/db'
import Stripe from 'stripe'

/**
 * Marks an order as paid based on a completed Stripe Checkout session.
 * Used by the Stripe webhook and as a fallback on the thank-you page,
 * so the flow also finishes when the webhook is not (yet) delivered.
 * Idempotent: an order that is already paid is returned unchanged.
 */
export async function markOrderPaidFromSession(session: Stripe.Checkout.Session) {
  const orderId = session.metadata?.orderId
  if (!orderId) throw new Error('Invalid request metadata')

  const existing = await db.order.findUnique({ where: { id: orderId } })
  if (!existing) throw new Error('This order does not exist.')
  if (existing.isPaid) return { order: existing, alreadyPaid: true }

  const name = session.customer_details?.name ?? ''
  const billing = session.customer_details?.address
  const shipping = session.shipping_details?.address ?? billing

  const toAddress = (a: Stripe.Address | null | undefined) => ({
    name,
    city: a?.city ?? '',
    country: a?.country ?? '',
    postalCode: a?.postal_code ?? '',
    street: a?.line1 ?? '',
    state: a?.state ?? null,
  })

  const order = await db.order.update({
    where: { id: orderId },
    data: {
      isPaid: true,
      shippingAddress: { create: toAddress(shipping) },
      billingAddress: { create: toAddress(billing) },
    },
  })

  return { order, alreadyPaid: false }
}
