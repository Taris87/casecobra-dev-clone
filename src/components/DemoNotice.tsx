'use client'

import { useEffect, useState } from 'react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from './ui/dialog'
import { Button } from './ui/button'
import { CONTACT_EMAIL, CONTACT_FALLBACK_URL } from '@/config/demo'

const STORAGE_KEY = 'casecobra_demo_notice'
const STORAGE_VERSION = 'v1'
export const OPEN_DEMO_NOTICE_EVENT = 'open-demo-notice'

/**
 * Welcome dialog shown on the first visit: how the demo works (sign-up with
 * a real email address) and what happens with uploaded images (GDPR).
 * Can be opened again from the footer.
 */
const DemoNotice = ({ isTestMode }: { isTestMode: boolean }) => {
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    try {
      if (localStorage.getItem(STORAGE_KEY) !== STORAGE_VERSION) setIsOpen(true)
    } catch {
      setIsOpen(true)
    }
    const open = () => setIsOpen(true)
    window.addEventListener(OPEN_DEMO_NOTICE_EVENT, open)
    return () => window.removeEventListener(OPEN_DEMO_NOTICE_EVENT, open)
  }, [])

  const onOpenChange = (open: boolean) => {
    setIsOpen(open)
    if (!open) {
      try {
        localStorage.setItem(STORAGE_KEY, STORAGE_VERSION)
      } catch {
        // private mode: the notice just shows again next time
      }
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className='z-[9999999] max-h-[90vh] overflow-y-auto'>
        <DialogHeader>
          <DialogTitle className='text-2xl font-bold tracking-tight text-gray-900'>
            Willkommen bei CaseCobra
          </DialogTitle>
          <DialogDescription className='text-base text-zinc-700'>
            Das ist ein Demo-Shop zum Ausprobieren. Es wird nichts verschickt
            {isTestMode ? ' und nichts abgebucht' : ''}.
          </DialogDescription>
        </DialogHeader>

        <div className='text-sm text-zinc-700 space-y-4'>
          <div>
            <p className='font-semibold text-zinc-900'>So funktioniert es</p>
            <ol className='mt-1 list-decimal list-inside space-y-1'>
              <li>
                <span className='font-medium'>Bild hochladen:</span> ein Motiv
                für deine Hülle, z. B. eine Landschaft oder eine Grafik.
              </li>
              <li>
                <span className='font-medium'>Hülle gestalten:</span> Handymodell,
                Farbe, Material und Oberfläche wählen.
              </li>
              <li>
                <span className='font-medium'>Bestellen:</span> mit deiner{' '}
                <span className='font-semibold'>E-Mail-Adresse</span> registrieren
                oder anmelden. Du bekommst einen Bestätigungscode per E-Mail,
                die Adresse muss also echt sein.
              </li>
              <li>
                <span className='font-medium'>Bezahlen:</span>{' '}
                {isTestMode
                  ? 'Testkarte und Adresse sind schon eingetragen oder stehen zum Kopieren da. Danach landest du auf der Danke-Seite.'
                  : 'Zahlungsdaten eingeben. Danach landest du auf der Danke-Seite.'}
              </li>
            </ol>
          </div>

          <div className='rounded-lg border border-amber-300 bg-amber-50 p-3 text-amber-900'>
            <p className='font-semibold'>Datenschutz (DSGVO)</p>
            <ul className='mt-1 list-disc list-inside space-y-1'>
              <li>
                Bitte lade <span className='font-semibold'>keine privaten Fotos</span>{' '}
                hoch, vor allem keine Bilder, auf denen Personen zu erkennen sind.
              </li>
              <li>
                Hochgeladene Bilder werden bei UploadThing gespeichert. Deine
                E-Mail-Adresse wird für die Anmeldung (Kinde), die Testzahlung
                (Stripe) und die Bestellbestätigung (Resend) verwendet.
              </li>
              <li>
                Du möchtest, dass dein Bild oder deine Daten gelöscht werden?{' '}
                {CONTACT_EMAIL ? (
                  <>
                    Schreib mir an{' '}
                    <a
                      href={`mailto:${CONTACT_EMAIL}?subject=L%C3%B6schanfrage%20CaseCobra`}
                      className='font-semibold underline'>
                      {CONTACT_EMAIL}
                    </a>
                    .
                  </>
                ) : (
                  <>
                    Schreib mir über{' '}
                    <a
                      href={CONTACT_FALLBACK_URL}
                      target='_blank'
                      rel='noreferrer'
                      className='font-semibold underline'>
                      mein GitHub-Profil
                    </a>
                    .
                  </>
                )}
              </li>
            </ul>
          </div>
        </div>

        <Button onClick={() => onOpenChange(false)} className='w-full'>
          Verstanden, los geht&apos;s
        </Button>
      </DialogContent>
    </Dialog>
  )
}

export default DemoNotice
