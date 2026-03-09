import type { ComparisonFeature, ComparisonCategory, FAQItem } from '@/types/comparison'

export const comparisonFeatures: ComparisonFeature[] = [
  // Pricing
  { name: 'Software fees', category: 'pricing', eventeny: 'yes', competitors: { 'leap-conventions': 'yes', eventbrite: 'yes', cvent: 'yes', zapplication: 'yes', boothcentral: 'yes', oneplan: 'yes', expofp: 'yes', 'manage-my-market': 'yes', ticketspice: 'yes', tixr: 'yes' } },
  { name: 'Free setup', category: 'pricing', eventeny: 'yes', competitors: { 'leap-conventions': 'no', eventbrite: 'no', cvent: 'no', zapplication: 'no', boothcentral: 'yes', oneplan: 'yes', expofp: 'yes', 'manage-my-market': 'yes', ticketspice: 'yes', tixr: 'no' } },
  { name: 'Low transaction fees (3%)', category: 'pricing', eventeny: 'yes', competitors: { 'leap-conventions': 'no', eventbrite: 'no', cvent: 'no', zapplication: 'no', boothcentral: 'no', oneplan: 'yes', expofp: 'yes', 'manage-my-market': 'no', ticketspice: 'yes', tixr: 'no' } },

  // Event creation
  { name: 'Unlimited events', category: 'event_creation', eventeny: 'yes', competitors: { 'leap-conventions': 'extra_fees', eventbrite: 'extra_fees', cvent: 'yes', zapplication: 'yes', boothcentral: 'yes', oneplan: 'yes', expofp: 'yes', 'manage-my-market': 'yes', ticketspice: 'yes', tixr: 'yes' } },
  { name: 'In-person, hybrid & virtual', category: 'event_creation', eventeny: 'yes', competitors: { 'leap-conventions': 'no', eventbrite: 'yes', cvent: 'yes', zapplication: 'no', boothcentral: 'no', oneplan: 'yes', expofp: 'yes', 'manage-my-market': 'no', ticketspice: 'yes', tixr: 'yes' } },
  { name: 'Video & live streaming', category: 'event_creation', eventeny: 'yes', competitors: { 'leap-conventions': 'no', eventbrite: 'yes', cvent: 'yes', zapplication: 'no', boothcentral: 'no', oneplan: 'no', expofp: 'no', 'manage-my-market': 'no', ticketspice: 'no', tixr: 'no' } },
  { name: 'Interactive scheduling', category: 'event_creation', eventeny: 'yes', competitors: { 'leap-conventions': 'no', eventbrite: 'no', cvent: 'yes', zapplication: 'no', boothcentral: 'no', oneplan: 'yes', expofp: 'no', 'manage-my-market': 'no', ticketspice: 'no', tixr: 'no' } },
  { name: 'Customized event mapping', category: 'event_creation', eventeny: 'yes', competitors: { 'leap-conventions': 'no', eventbrite: 'no', cvent: 'extra_fees', zapplication: 'no', boothcentral: 'no', oneplan: 'yes', expofp: 'yes', 'manage-my-market': 'no', ticketspice: 'no', tixr: 'no' } },
  { name: 'Booth management', category: 'event_creation', eventeny: 'yes', competitors: { 'leap-conventions': 'no', eventbrite: 'no', cvent: 'no', zapplication: 'yes', boothcentral: 'yes', oneplan: 'yes', expofp: 'yes', 'manage-my-market': 'yes', ticketspice: 'no', tixr: 'no' } },
  { name: 'Team management', category: 'event_creation', eventeny: 'yes', competitors: { 'leap-conventions': 'no', eventbrite: 'third_party', cvent: 'yes', zapplication: 'no', boothcentral: 'no', oneplan: 'yes', expofp: 'no', 'manage-my-market': 'no', ticketspice: 'no', tixr: 'no' } },

  // Vendor management
  { name: 'Unlimited vendors & exhibitors', category: 'vendor_management', eventeny: 'yes', competitors: { 'leap-conventions': 'add_on', eventbrite: 'extra_fees', cvent: 'yes', zapplication: 'yes', boothcentral: 'extra_fees', oneplan: 'yes', expofp: 'yes', 'manage-my-market': 'yes', ticketspice: 'no', tixr: 'no' } },
  { name: 'Unlimited applications', category: 'vendor_management', eventeny: 'yes', competitors: { 'leap-conventions': 'add_on', eventbrite: 'extra_fees', cvent: 'yes', zapplication: 'yes', boothcentral: 'yes', oneplan: 'no', expofp: 'no', 'manage-my-market': 'yes', ticketspice: 'no', tixr: 'no' } },
  { name: 'Custom application types', category: 'vendor_management', eventeny: 'yes', competitors: { 'leap-conventions': 'limited', eventbrite: 'no', cvent: 'yes', zapplication: 'yes', boothcentral: 'no', oneplan: 'no', expofp: 'no', 'manage-my-market': 'no', ticketspice: 'no', tixr: 'no' } },
  { name: 'Virtual marketplace', category: 'vendor_management', eventeny: 'yes', competitors: { 'leap-conventions': 'no', eventbrite: 'no', cvent: 'no', zapplication: 'no', boothcentral: 'no', oneplan: 'no', expofp: 'no', 'manage-my-market': 'no', ticketspice: 'no', tixr: 'no' } },
  { name: 'Jury process', category: 'vendor_management', eventeny: 'yes', competitors: { 'leap-conventions': 'extra_fees', eventbrite: 'no', cvent: 'no', zapplication: 'yes', boothcentral: 'no', oneplan: 'no', expofp: 'no', 'manage-my-market': 'no', ticketspice: 'no', tixr: 'no' } },
  { name: 'Data and analytics', category: 'vendor_management', eventeny: 'yes', competitors: { 'leap-conventions': 'add_on', eventbrite: 'yes', cvent: 'yes', zapplication: 'no', boothcentral: 'no', oneplan: 'no', expofp: 'no', 'manage-my-market': 'no', ticketspice: 'no', tixr: 'no' } },

  // Volunteer
  { name: 'Unlimited volunteers', category: 'volunteer_management', eventeny: 'yes', competitors: { 'leap-conventions': 'no', eventbrite: 'no', cvent: 'yes', zapplication: 'no', boothcentral: 'no', oneplan: 'no', expofp: 'no', 'manage-my-market': 'no', ticketspice: 'no', tixr: 'no' } },
  { name: 'Custom shifts & departments', category: 'volunteer_management', eventeny: 'yes', competitors: { 'leap-conventions': 'no', eventbrite: 'no', cvent: 'no', zapplication: 'no', boothcentral: 'no', oneplan: 'no', expofp: 'no', 'manage-my-market': 'no', ticketspice: 'no', tixr: 'no' } },
  { name: 'Hours tracking', category: 'volunteer_management', eventeny: 'yes', competitors: { 'leap-conventions': 'no', eventbrite: 'no', cvent: 'no', zapplication: 'no', boothcentral: 'no', oneplan: 'no', expofp: 'no', 'manage-my-market': 'no', ticketspice: 'no', tixr: 'no' } },

  // Sponsor
  { name: 'Unlimited sponsors', category: 'sponsor_management', eventeny: 'yes', competitors: { 'leap-conventions': 'add_on', eventbrite: 'no', cvent: 'yes', zapplication: 'no', boothcentral: 'no', oneplan: 'no', expofp: 'no', 'manage-my-market': 'no', ticketspice: 'no', tixr: 'no' } },
  { name: 'Deal management', category: 'sponsor_management', eventeny: 'yes', competitors: { 'leap-conventions': 'add_on', eventbrite: 'no', cvent: 'no', zapplication: 'no', boothcentral: 'no', oneplan: 'no', expofp: 'no', 'manage-my-market': 'no', ticketspice: 'no', tixr: 'no' } },
  { name: 'Deliverables manager', category: 'sponsor_management', eventeny: 'yes', competitors: { 'leap-conventions': 'no', eventbrite: 'no', cvent: 'no', zapplication: 'no', boothcentral: 'no', oneplan: 'no', expofp: 'no', 'manage-my-market': 'no', ticketspice: 'no', tixr: 'no' } },

  // Ticketing
  { name: 'Unlimited attendees', category: 'ticketing', eventeny: 'yes', competitors: { 'leap-conventions': 'yes', eventbrite: 'yes', cvent: 'yes', zapplication: 'no', boothcentral: 'no', oneplan: 'no', expofp: 'no', 'manage-my-market': 'no', ticketspice: 'yes', tixr: 'yes' } },
  { name: 'Unlimited ticket types', category: 'ticketing', eventeny: 'yes', competitors: { 'leap-conventions': 'yes', eventbrite: 'yes', cvent: 'yes', zapplication: 'no', boothcentral: 'no', oneplan: 'no', expofp: 'no', 'manage-my-market': 'no', ticketspice: 'yes', tixr: 'yes' } },
  { name: 'Touchless ticketing', category: 'ticketing', eventeny: 'yes', competitors: { 'leap-conventions': 'no', eventbrite: 'yes', cvent: 'yes', zapplication: 'no', boothcentral: 'no', oneplan: 'no', expofp: 'no', 'manage-my-market': 'no', ticketspice: 'yes', tixr: 'yes' } },
  { name: 'Hardware rental options', category: 'ticketing', eventeny: 'yes', competitors: { 'leap-conventions': 'no', eventbrite: 'limited', cvent: 'yes', zapplication: 'no', boothcentral: 'no', oneplan: 'no', expofp: 'no', 'manage-my-market': 'no', ticketspice: 'no', tixr: 'no' } },

  // Support
  { name: 'Customer success manager', category: 'support', eventeny: 'yes', competitors: { 'leap-conventions': 'no', eventbrite: 'no', cvent: 'yes', zapplication: 'no', boothcentral: 'no', oneplan: 'no', expofp: 'no', 'manage-my-market': 'no', ticketspice: 'no', tixr: 'no' } },
  { name: 'Onboarding support', category: 'support', eventeny: 'yes', competitors: { 'leap-conventions': 'no', eventbrite: 'no', cvent: 'yes', zapplication: 'no', boothcentral: 'no', oneplan: 'no', expofp: 'no', 'manage-my-market': 'no', ticketspice: 'no', tixr: 'no' } },
  { name: 'Phone & email support', category: 'support', eventeny: 'yes', competitors: { 'leap-conventions': 'no', eventbrite: 'yes', cvent: 'yes', zapplication: 'no', boothcentral: 'no', oneplan: 'no', expofp: 'no', 'manage-my-market': 'no', ticketspice: 'yes', tixr: 'no' } },

  // Data & security
  { name: 'Data export', category: 'data_security', eventeny: 'yes', competitors: { 'leap-conventions': 'extra_fees', eventbrite: 'yes', cvent: 'yes', zapplication: 'no', boothcentral: 'no', oneplan: 'yes', expofp: 'no', 'manage-my-market': 'no', ticketspice: 'yes', tixr: 'no' } },
  { name: 'Event data analytics', category: 'data_security', eventeny: 'yes', competitors: { 'leap-conventions': 'limited', eventbrite: 'yes', cvent: 'yes', zapplication: 'no', boothcentral: 'no', oneplan: 'no', expofp: 'no', 'manage-my-market': 'no', ticketspice: 'yes', tixr: 'no' } },
  { name: 'API integrations', category: 'data_security', eventeny: 'yes', competitors: { 'leap-conventions': 'no', eventbrite: 'yes', cvent: 'yes', zapplication: 'no', boothcentral: 'no', oneplan: 'yes', expofp: 'no', 'manage-my-market': 'no', ticketspice: 'yes', tixr: 'no' } },
  { name: 'Data & network security', category: 'data_security', eventeny: 'yes', competitors: { 'leap-conventions': 'yes', eventbrite: 'yes', cvent: 'yes', zapplication: 'yes', boothcentral: 'yes', oneplan: 'yes', expofp: 'yes', 'manage-my-market': 'yes', ticketspice: 'yes', tixr: 'yes' } },
]

export const faqItems: FAQItem[] = [
  {
    question: "Don't I need several different systems to plan my events?",
    answer: "There are a lot of systems out there that focus in on specific aspects of event planning. Look for a platform with features that can meet most of your needs. Do you need applications, ticketing, scheduling, video conferencing, and more — look for one that has it all.",
  },
  {
    question: "I create events the old-fashioned way, won't switching be hard?",
    answer: "Not with today's technology. Look for a platform that makes your data transition quick and a platform that's easy to use.",
  },
  {
    question: 'How can I make sure I get the help I need to get started?',
    answer: "Taking the first step is usually the hardest. So, it's important to see which platform helps you along the way. Are there trainings, plenty of resources, and a dedicated support team to get you on your way? Check to see what the platform provides.",
  },
  {
    question: 'How do the fees compare?',
    answer: "Companies try to sneak in hidden fees all the time. It is important to ask about everything they charge for and to be wary of platforms that hide their pricing or shy away from competition. We built some comparisons for you here.",
  },
]

export const STATS = [
  { value: 10500, suffix: '+', label: 'events hosted on Eventeny since 2018' },
  { value: 470000, suffix: '+', label: 'artists, vendors, and exhibitors in the community' },
  { value: 98, suffix: '%', label: 'organizer satisfaction rating' },
] as const

export function getCategoryFeatures(category: ComparisonCategory) {
  return comparisonFeatures.filter((f) => f.category === category)
}
