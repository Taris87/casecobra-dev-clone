import { db } from '@/db'
import { getKindeServerSession } from '@kinde-oss/kinde-auth-nextjs/server'
import { isStripeTestMode } from '@/lib/stripe'
import { notFound } from 'next/navigation'
import DesignPreview from './DesignPreview'

interface PageProps {
  searchParams: {
    [key: string]: string | string[] | undefined
  }
}

const Page = async ({ searchParams }: PageProps) => {
  const { id } = searchParams

  if (!id || typeof id !== 'string') {
    return notFound()
  }

  const configuration = await db.configuration.findUnique({
    where: { id },
  })

  if(!configuration) {
    return notFound()
  }

  const { getUser } = getKindeServerSession()
  const user = await getUser()

  return (
    <DesignPreview
      configuration={configuration}
      isLoggedIn={!!user?.id}
      isTestMode={isStripeTestMode}
    />
  )
}

export default Page