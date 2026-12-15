'use client'

import { useEffect, useState, type Dispatch, type SetStateAction } from 'react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from './ui/dialog'
import Image from 'next/image'
import { LoginLink, RegisterLink } from '@kinde-oss/kinde-auth-nextjs'
import { buttonVariants } from './ui/button'

const LoginModal = ({
  isOpen,
  setIsOpen,
}: {
  isOpen: boolean
  setIsOpen: Dispatch<SetStateAction<boolean>>
}) => {
  // After login/registration always come back to /auth-callback, which then
  // sends the user back to their saved configuration.
  const [redirectUrl, setRedirectUrl] = useState<string | undefined>(undefined)
  useEffect(() => {
    setRedirectUrl(`${window.location.origin}/auth-callback`)
  }, [])

  return (
    <Dialog onOpenChange={setIsOpen} open={isOpen}>
      <DialogContent className='absolute z-[9999999]'>
        <DialogHeader>
          <div className='relative mx-auto w-24 h-24 mb-2'>
            <Image
              src='/snake-1.png'
              alt='snake image'
              className='object-contain'
              fill
            />
          </div>
          <DialogTitle className='text-3xl text-center font-bold tracking-tight text-gray-900'>
            Melde dich an zum Bestellen
          </DialogTitle>
          <DialogDescription className='text-base text-center py-2'>
            <span className='font-medium text-zinc-900'>
              Deine Konfiguration wurde gespeichert!
            </span>{' '}
            Bitte melde dich an oder erstelle ein Konto, um deinen Einkauf abzuschließen.
          </DialogDescription>
          <p className='text-sm text-center text-zinc-600'>
            Neu hier? Klick auf „Registrieren“ und leg mit deiner E-Mail-Adresse ein kostenloses Konto an.
            Danach geht es automatisch zurück zu deiner Hülle.
          </p>
        </DialogHeader>

        <div className='grid grid-cols-2 gap-6 divide-x divide-gray-200'>
          <LoginLink
            postLoginRedirectURL={redirectUrl}
            className={buttonVariants({ variant: 'outline' })}>
            Anmelden
          </LoginLink>
          <RegisterLink
            postLoginRedirectURL={redirectUrl}
            className={buttonVariants({ variant: 'default' })}>
            Registrieren
          </RegisterLink>
        </div>
      </DialogContent>
    </Dialog>
  )
}

export default LoginModal