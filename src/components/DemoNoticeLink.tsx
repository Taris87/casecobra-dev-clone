'use client'

import { OPEN_DEMO_NOTICE_EVENT } from './DemoNotice'

/** Footer link that opens the welcome / privacy notice again. */
const DemoNoticeLink = () => (
  <button
    type='button'
    onClick={() => window.dispatchEvent(new Event(OPEN_DEMO_NOTICE_EVENT))}
    className='text-sm text-muted-foreground hover:text-gray-600'>
    Datenschutz &amp; Hinweise
  </button>
)

export default DemoNoticeLink
