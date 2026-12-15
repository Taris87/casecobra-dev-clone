'use server'

import { BASE_PRICE, PRODUCT_PRICES } from '@/config/products'
import { db } from '@/db'
import { DEMO_CUSTOMER } from '@/config/demo'
import { getDemoCustomerId } from '@/lib/demo-checkout'
import {
  ADDRESS_HINT,
  isStripeTestMode,
  PREFILLED_HINT,
  stripe,
  TEST_CARD_HINT,
} from '@/lib/stripe'
import { getKindeServerSession } from '@kinde-oss/kinde-auth-nextjs/server'
import { Order } from '@prisma/client'

export const createCheckoutSession = async ({
  configId,
}: {
  configId: string
}) => {
  const configuration = await db.configuration.findUnique({
    where: { id: configId },
  })

  if (!configuration) {
    throw new Error('No such configuration found')
  }

  const { getUser } = getKindeServerSession()
  const user = await getUser()

  if (!user?.id || !user.email) {
    throw new Error('You need to be logged in')
  }

  // Make sure the user exists in our DB, even if the login did not pass
  // through /auth-callback (otherwise creating the order fails).
  await db.user.upsert({
    where: { id: user.id },
    update: {},
    create: { id: user.id, email: user.email },
  })

  const { finish, material } = configuration

  let price = BASE_PRICE
  if (finish === 'textured') price += PRODUCT_PRICES.finish.textured
  if (material === 'polycarbonate')
    price += PRODUCT_PRICES.material.polycarbonate

  let order: Order | undefined = undefined

  const existingOrder = await db.order.findFirst({
    where: {
      userId: user.id,
      configurationId: configuration.id,
    },
  })

  if (existingOrder) {
    order = existingOrder
  } else {
    order = await db.order.create({
      data: {
        amount: price / 100,
        userId: user.id,
        configurationId: configuration.id,
      },
    })
  }

  const product = await stripe.products.create({
    name: 'Personalisierte Handy hülle',
    // show the finished case (frame + colour + design), not the raw upload
    images: [
      `${process.env.NEXT_PUBLIC_SERVER_URL}/api/case-image/${configuration.id}`,
    ],
    default_price_data: {
      currency: 'EUR',
      unit_amount: price,
    },
  })

  // Demo shop (test mode): open Checkout with a saved test card, name and
  // address already filled in. Falls back to the plain form if that fails.
  let demoCustomerId: string | null = null
  if (isStripeTestMode) {
    try {
      const name =
        [user.given_name, user.family_name].filter(Boolean).join(' ') ||
        DEMO_CUSTOMER.name
      demoCustomerId = await getDemoCustomerId({ email: user.email, name })
    } catch (err) {
      console.error('Could not prepare demo customer for Checkout', err)
    }
  }

  const stripeSession = await stripe.checkout.sessions.create({
    success_url: `${process.env.NEXT_PUBLIC_SERVER_URL}/thank-you?orderId=${order.id}&session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${process.env.NEXT_PUBLIC_SERVER_URL}/configure/preview?id=${configuration.id}`,
    mode: 'payment',
    shipping_address_collection: { allowed_countries: ['DE', 'US'] },
    ...(demoCustomerId
      ? { customer: demoCustomerId }
      : { customer_email: user.email }),
    // In test mode show copyable test data next to the address fields
    // and right above the pay button
    ...(isStripeTestMode
      ? {
          custom_text: {
            shipping_address: { message: ADDRESS_HINT },
            submit: {
              message: demoCustomerId ? PREFILLED_HINT : TEST_CARD_HINT,
            },
          },
        }
      : {}),
    metadata: {
      userId: user.id,
      orderId: order.id,
    },
    line_items: [{ price: product.default_price as string, quantity: 1 }],
  })

  return { url: stripeSession.url }
}