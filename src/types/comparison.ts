export type FeatureSupport = 'yes' | 'no' | 'extra_fees' | 'limited' | 'add_on' | 'third_party'

export interface ComparisonFeature {
  name: string
  category: ComparisonCategory
  eventeny: FeatureSupport
  competitors: Record<string, FeatureSupport>
}

export type ComparisonCategory =
  | 'pricing'
  | 'event_creation'
  | 'vendor_management'
  | 'volunteer_management'
  | 'sponsor_management'
  | 'ticketing'
  | 'support'
  | 'data_security'

export const CATEGORY_LABELS: Record<ComparisonCategory, string> = {
  pricing: 'Pricing',
  event_creation: 'Event Creation',
  vendor_management: 'Vendor Management',
  volunteer_management: 'Volunteer',
  sponsor_management: 'Sponsor',
  ticketing: 'Ticketing',
  support: 'Support',
  data_security: 'Data & Security',
}

export interface Competitor {
  id: string
  name: string
  logo: string
  color: string
}

export const COMPETITORS: Competitor[] = [
  { id: 'leap-conventions', name: 'Leap Conventions', logo: '/logos/leap-conventions.svg', color: '#6366f1' },
  { id: 'eventbrite', name: 'Eventbrite', logo: '/logos/eventbrite.svg', color: '#f05537' },
  { id: 'cvent', name: 'Cvent', logo: '/logos/cvent.svg', color: '#1a6dff' },
  { id: 'zapplication', name: 'Zapplication', logo: '/logos/zapplication.svg', color: '#10b981' },
  { id: 'boothcentral', name: 'BoothCentral', logo: '/logos/boothcentral.svg', color: '#8b5cf6' },
  { id: 'oneplan', name: 'OnePlan', logo: '/logos/oneplan.svg', color: '#0891b2' },
  { id: 'expofp', name: 'ExpoFP', logo: '/logos/expofp.svg', color: '#ea580c' },
  { id: 'manage-my-market', name: 'Manage My Market', logo: '/logos/manage-my-market.svg', color: '#059669' },
  { id: 'ticketspice', name: 'TicketSpice', logo: '/logos/ticketspice.svg', color: '#dc2626' },
  { id: 'tixr', name: 'Tixr', logo: '/logos/tixr.svg', color: '#7c3aed' },
]

export interface FAQItem {
  question: string
  answer: string
}
