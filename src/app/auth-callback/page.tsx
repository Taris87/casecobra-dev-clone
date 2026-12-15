'use client'

import { useQuery } from '@tanstack/react-query'
import { useEffect, useState } from 'react'
import { getAuthStatus } from './actions'
import { useRouter } from 'next/navigation'
import { Loader2 } from 'lucide-react'

const Page = () => {
  const [configId, setConfigId] = useState<string | null>(null)
  const router = useRouter()

  useEffect(() => {
    const configurationId = localStorage.getItem('configurationId')
    if (configurationId) setConfigId(configurationId)
  }, [])

  const { data } = useQuery({
    queryKey: ['auth-callback'],
    queryFn: async () => await getAuthStatus(),
    retry: true,
    retryDelay: 500,
  })

  useEffect(() => {
    if (!data?.success) return
    // read directly from localStorage so we don't race the state update above
    const storedId = configId ?? localStorage.getItem('configurationId')
    if (storedId) {
      localStorage.removeItem('configurationId')
      router.push(`/configure/preview?id=${storedId}`)
    } else {
      router.push('/')
    }
  }, [data?.success, configId, router])

  return (
    <div className='w-full mt-24 flex justify-center'>
      <div className='flex flex-col items-center gap-2'>
        <Loader2 className='h-8 w-8 animate-spin text-zinc-500' />
        <h3 className='font-semibold text-xl'>Du wirst angemeldet...</h3>
        <p>Du wirst in wenigen Sekunden weitergeleitet.</p>
      </div>
    </div>
  )
}

export default Page