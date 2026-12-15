// Test data for the demo shop (Stripe test mode). Nothing is charged.
export const DEMO_CARD = {
  number: '4242 4242 4242 4242',
  expiry: '12/34',
  cvc: '123',
}

export const DEMO_CUSTOMER = {
  name: 'Max Mustermann',
  street: 'Musterstraße 1',
  postalCode: '10115',
  city: 'Berlin',
  country: 'DE',
}

// Values shown with a copy button on the preview page
export const DEMO_COPY_FIELDS = [
  { label: 'Kartennummer', value: DEMO_CARD.number },
  { label: 'Ablaufdatum', value: DEMO_CARD.expiry },
  { label: 'CVC', value: DEMO_CARD.cvc },
  { label: 'Name', value: DEMO_CUSTOMER.name },
  { label: 'Straße', value: DEMO_CUSTOMER.street },
  { label: 'PLZ', value: DEMO_CUSTOMER.postalCode },
  { label: 'Stadt', value: DEMO_CUSTOMER.city },
]

// Contact for deletion requests (GDPR). Set NEXT_PUBLIC_CONTACT_EMAIL on
// Vercel to show an email address; otherwise the GitHub profile is linked.
export const CONTACT_EMAIL = process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? ''
export const CONTACT_FALLBACK_URL = 'https://github.com/Taris87'
