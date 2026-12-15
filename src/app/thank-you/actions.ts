'use server'

import { db } from '@/db'
import { markOrderPaidFromSession } from '@/lib/orders'
import { stripe } from '@/lib/stripe'
import { getKindeServerSession } from '@kinde-oss/kinde-auth-nextjs/server'

export const getPaymentStatus = async ({
  orderId,
  sessionId,
}: {
  orderId: string
  sessionId?: string
}) => {
  const { getUser } = getKindeServerSession()
  const user = await getUser()

  if (!user?.id || !user.email) {
    throw new Error('You need to be logged in to view this page.')
  }

  const include = {
    billingAddress: true,
    configuration: true,
    shippingAddress: true,
    user: true,
  } as const

  const found = await db.order.findUnique({
    where: { id: orderId, userId: user.id },
    include,
  })

  if (!found) throw new Error('This order does not exist.')
  let order = found

  // Fallback if the Stripe webhook has not arrived (or is not configured):
  // ask Stripe directly whether this checkout session was paid.
  if (!order.isPaid && sessionId) {
    try {
      const session = await stripe.checkout.sessions.retrieve(sessionId)
      if (
        session.payment_status === 'paid' &&
        session.metadata?.orderId === order.id
      ) {
        await markOrderPaidFromSession(session)
        const refreshed = await db.order.findUnique({
          where: { id: orderId, userId: user.id },
          include,
        })
        if (refreshed) order = refreshed
      }
    } catch (err) {
      console.error('Could not verify Stripe session', err)
    }
  }

  if (order.isPaid) {
    return order
  } else {
    return false
  }
}