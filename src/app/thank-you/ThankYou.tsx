'use client'

import { useQuery } from '@tanstack/react-query'
import { getPaymentStatus } from './actions'
import { useSearchParams } from 'next/navigation'
import { Loader2 } from 'lucide-react'
import PhonePreview from '@/components/PhonePreview'
import { formatPrice } from '@/lib/utils'


const ThankYou = () => {
  const searchParams = useSearchParams()
  const orderId = searchParams.get('orderId') || ''
  const sessionId = searchParams.get('session_id') || undefined

  const { data } = useQuery({
    queryKey: ['get-payment-status', orderId],
    queryFn: async () => await getPaymentStatus({ orderId, sessionId }),
    retry: true,
    retryDelay: 500,
    // "false" means "not paid yet": keep polling until the payment is confirmed
    refetchInterval: (query) => (query.state.data === false ? 1500 : false),
  })
 
  if (data === undefined) {
    return (
      <div className='w-full mt-24 flex justify-center'>
        <div className='flex flex-col items-center gap-2'>
          <Loader2 className='h-8 w-8 animate-spin text-zinc-500' />
          <h3 className='font-semibold text-xl'>Bestellung wird geladen...</h3>
          <p>Diese Seite wird automatisch weitergeleitet.</p>
        </div>
      </div>
    )
  }
  
  if (data === false) {
    return (
      <div className='w-full mt-24 flex justify-center'>
        <div className='flex flex-col items-center gap-2'>
          <Loader2 className='h-8 w-8 animate-spin text-zinc-500' />
          <h3 className='font-semibold text-xl'>Zahlung wird verifiziert...</h3>
          <p>Dies kann ein paar Sekunden dauern.</p>
        </div>
      </div>
    )
  }
 
  const { configuration, billingAddress, shippingAddress, amount } = data
  const { color } = configuration

  return (
    <div className='bg-white'>
      <div className='mx-auto max-w-3xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8'>
        <div className='max-w-xl'>
          <p className='text-base font-bold text-primary'>Danke!</p>
          <h1 className='mt-2 text-4xl font-bold tracking-tight sm:text-5xl'>
            Deine Hülle ist auf dem Weg!
          </h1>
          <p className='mt-2 text-base text-zinc-500'>
           Deine Bestellung wird von uns bearbeitet.
          </p>

          <div className='mt-12 text-sm font-medium'>
            <p className='text-zinc-900'>Bestellnummer</p>
            <p className='mt-2 text-zinc-500'>{orderId}</p>
          </div>
        </div>

        <div className='mt-10 border-t border-zinc-200'>
          <div className='mt-10 flex flex-auto flex-col'>
            <h4 className='font-semibold text-zinc-900'>
              Du hast eine gute Wahl getroffen!
            </h4>
            <p className='mt-2 text-sm text-zinc-600'>
            Wir bei CaseCobra glauben, dass eine Handyhülle nicht nur gut aussehen, sondern auch langlebig und zuverlässig sein sollte. Daher bieten wir eine 5-Jahres-Druckgarantie: Sollte deine Handyhülle nicht unseren höchsten Qualitätsstandards entsprechen, senden wir dir kostenlos eine neue zu.
            </p>
          </div>
        </div>

        <div className='flex space-x-6 overflow-hidden mt-4 rounded-xl bg-gray-900/5 ring-1 ring-inset ring-gray-900/10 lg:rounded-2xl'>
          <PhonePreview
            croppedImageUrl={configuration.croppedImageUrl!}
            color={color!}
          />
        </div>

        <div>
          <div className='grid grid-cols-2 gap-x-6 py-10 text-sm'>
            <div>
              <p className='font-medium text-gray-900'>Versandadresse</p>
              <div className='mt-2 text-zinc-700'>
                <address className='not-italic'>
                  <span className='block'>{shippingAddress?.name}</span>
                  <span className='block'>{shippingAddress?.street}</span>
                  <span className='block'>
                    {shippingAddress?.postalCode} {shippingAddress?.city}
                  </span>
                </address>
              </div>
            </div>
            <div>
              <p className='font-medium text-gray-900'>Rechnungsadresse</p>
              <div className='mt-2 text-zinc-700'>
                <address className='not-italic'>
                  <span className='block'>{billingAddress?.name}</span>
                  <span className='block'>{billingAddress?.street}</span>
                  <span className='block'>
                    {billingAddress?.postalCode} {billingAddress?.city}
                  </span>
                </address>
              </div>
            </div>
          </div>

          <div className='grid grid-cols-2 gap-x-6 border-t border-zinc-200 py-10 text-sm'>
            <div>
              <p className='font-medium text-zinc-900'>Zahlungsstatus</p>
              <p className='mt-2 text-zinc-700'>Bezahlt</p>
            </div>

            <div>
              <p className='font-medium text-zinc-900'>Versandmethode</p>
              <p className='mt-2 text-zinc-700'>
                DHL, nimmt bis zu 3 Werktagen an
              </p>
            </div>
          </div>
        </div>

        <div className='space-y-6 border-t border-zinc-200 pt-10 text-sm'>
          <div className='flex justify-between'>
            <p className='font-medium text-zinc-900'>Bestellsumme</p>
            <p className='text-zinc-700'>{formatPrice(amount)}</p>
          </div>
          <div className='flex justify-between'>
            <p className='font-medium text-zinc-900'>Versand</p>
            <p className='text-zinc-700'>{formatPrice(0)}</p>
          </div>
          <div className='flex justify-between'>
            <p className='font-medium text-zinc-900'>Gesamtbetrag</p>
            <p className='text-zinc-700'>{formatPrice(amount)}</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ThankYou