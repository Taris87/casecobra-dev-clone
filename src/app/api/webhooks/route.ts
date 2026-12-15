import { markOrderPaidFromSession } from '@/lib/orders'
import { stripe } from '@/lib/stripe'
import { headers } from 'next/headers'
import { NextResponse } from 'next/server'
import Stripe from 'stripe'
import { Resend } from 'resend'
import OrderReceivedEmail from '@/components/emails/OrderReceivedEmail'

const resend = new Resend(process.env.RESEND_API_KEY)

export async function POST(req: Request) {
  try {
    const body = await req.text()
    const signature = headers().get('stripe-signature')

    if (!signature) {
      return new Response('Invalid signature', { status: 400 })
    }

    const event = stripe.webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET!
    )

    if (event.type === 'checkout.session.completed') {
      if (!event.data.object.customer_details?.email) {
        throw new Error('Missing user email')
      }

      const session = event.data.object as Stripe.Checkout.Session

      const { userId, orderId } = session.metadata || {
        userId: null,
        orderId: null,
      }

      if (!userId || !orderId) {
        throw new Error('Invalid request metadata')
      }

      const { order: updatedOrder, alreadyPaid } =
        await markOrderPaidFromSession(session)

      if (!alreadyPaid) {
        const shippingAddress =
          session.shipping_details?.address ?? session.customer_details?.address

        // A failing e-mail must not fail the webhook, otherwise Stripe retries it.
        try {
          await resend.emails.send({
            from: process.env.RESEND_FROM_EMAIL ?? 'CaseCobra <onboarding@resend.dev>',
            to: [event.data.object.customer_details.email],
            subject: 'Danke für deine Bestellung!',
            react: OrderReceivedEmail({
              orderId,
              orderDate: updatedOrder.createdAt.toLocaleDateString(),
              // @ts-ignore
              shippingAddress: {
                name: session.customer_details?.name ?? '',
                city: shippingAddress?.city ?? '',
                country: shippingAddress?.country ?? '',
                postalCode: shippingAddress?.postal_code ?? '',
                street: shippingAddress?.line1 ?? '',
                state: shippingAddress?.state ?? null,
              },
            }),
          })
        } catch (mailErr) {
          console.error('Order e-mail could not be sent', mailErr)
        }
      }
    }

    return NextResponse.json({ result: event, ok: true })
  } catch (err) {
    console.error(err)

    return NextResponse.json(
      { message: 'Something went wrong', ok: false },
      { status: 500 }
    )
  }
}