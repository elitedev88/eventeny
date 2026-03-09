export type ApplicationStatus = 'approved' | 'awaiting' | 'waitlisted' | 'rejected' | 'withdrawn'

export type PaymentStatus = 'paid' | 'not_paid'

export interface VendorApplication {
  id: string
  businessName: string
  applicantName: string
  avatarInitials: string
  tags: string[]
  applicationName: string
  payment: PaymentStatus
  status: ApplicationStatus
  date: string
}

export interface FilterState {
  search: string
  applicationType: string
  statuses: ApplicationStatus[]
  paymentStatuses: PaymentStatus[]
}

export type SortDirection = 'asc' | 'desc'

export interface SortConfig {
  key: keyof VendorApplication
  direction: SortDirection
}

export const STATUS_LABELS: Record<ApplicationStatus, string> = {
  approved: 'Approved',
  awaiting: 'Awaiting',
  waitlisted: 'Waitlisted',
  rejected: 'Rejected',
  withdrawn: 'Withdrawn',
}

export const PAYMENT_LABELS: Record<PaymentStatus, string> = {
  paid: 'Paid',
  not_paid: 'Not Paid',
}

export const APPLICATION_TYPES = [
  'All applications',
  'Summer Food Festival 2026',
  'Spring Art Market',
  'Fall Craft Fair',
] as const
