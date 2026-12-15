'use client'

import { Check, Copy } from 'lucide-react'
import { useState } from 'react'

/** A value with a small button that copies it to the clipboard. */
const CopyValue = ({ label, value }: { label: string; value: string }) => {
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      // card numbers are pasted without spaces
      await navigator.clipboard.writeText(
        label === 'Kartennummer' ? value.replace(/\s/g, '') : value
      )
      setCopied(true)
      setTimeout(() => setCopied(false), 1500)
    } catch {
      // clipboard not available (e.g. http): the value stays selectable
    }
  }

  return (
    <div className='flex items-center justify-between gap-2'>
      <span className='text-amber-800'>{label}</span>
      <span className='flex items-center gap-1'>
        <span className='font-mono font-semibold select-all'>{value}</span>
        <button
          type='button'
          onClick={copy}
          aria-label={`${label} kopieren`}
          title='Kopieren'
          className='rounded p-1 text-amber-800 hover:bg-amber-100'>
          {copied ? (
            <Check className='h-3.5 w-3.5 text-green-600' />
          ) : (
            <Copy className='h-3.5 w-3.5' />
          )}
        </button>
      </span>
    </div>
  )
}

export default CopyValue
