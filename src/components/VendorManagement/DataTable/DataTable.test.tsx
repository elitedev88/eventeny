import { describe, it, expect, vi, beforeAll } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { DataTable } from './DataTable'
import type { VendorApplication } from '@/types/vendor'

beforeAll(() => {
  window.ResizeObserver = class {
    observe() {}
    unobserve() {}
    disconnect() {}
  } as any
})

vi.mock('framer-motion', () => ({
  motion: {
    div: ({ children, ...props }: any) => <div {...props}>{children}</div>,
  },
  AnimatePresence: ({ children }: any) => <>{children}</>,
}))

vi.mock('@/components/shared', () => ({
  useToast: () => ({ showToast: vi.fn() }),
  ToastProvider: ({ children }: any) => <>{children}</>,
  ConfirmModal: () => null,
  Button: ({ children, ...props }: any) => <button {...props}>{children}</button>,
  Checkbox: (props: any) => <input type="checkbox" {...props} />,
  Badge: () => <span>Badge</span>,
  Tag: () => <span>Tag</span>,
  PortalDropdown: () => null,
  Skeleton: () => <div data-testid="skeleton" />,
}))

vi.mock('@/hooks/useMediaQuery', () => ({
  useBreakpoint: () => ({ isMobile: false, isTablet: false, isDesktop: true }),
}))

const mockVendor: VendorApplication = {
  id: '1',
  businessName: 'Test Business',
  applicantName: 'John Doe',
  avatarInitials: 'TB',
  tags: ['Food', 'Organic'],
  applicationName: 'Summer Festival',
  payment: 'paid',
  status: 'awaiting',
  date: '2026-01-18',
}

const defaultProps = {
  data: [] as VendorApplication[],
  hasFilters: false,
  onClearFilters: vi.fn(),
  onDataChange: vi.fn(),
  onViewProfile: vi.fn(),
}

describe('DataTable', () => {
  it('renders loading skeleton when isLoading=true', () => {
    render(<DataTable {...defaultProps} data={[mockVendor]} isLoading />)
    expect(screen.getByRole('status', { name: /loading vendor applications/i })).toBeInTheDocument()
    expect(screen.queryByText('Test Business')).not.toBeInTheDocument()
  })

  it('renders empty state when data is empty with hasFilters=false', () => {
    render(<DataTable {...defaultProps} data={[]} />)
    expect(screen.getByText('No applications found')).toBeInTheDocument()
    expect(screen.getByText(/There are no vendor applications to display yet/i)).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: /clear all filters/i })).not.toBeInTheDocument()
  })

  it('renders empty state with "Clear all filters" button when hasFilters=true', () => {
    render(<DataTable {...defaultProps} data={[]} hasFilters />)
    expect(screen.getByText('No applications found')).toBeInTheDocument()
    expect(screen.getByText(/Try adjusting your search or filters/i)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /clear all filters/i })).toBeInTheDocument()
  })

  it('renders table rows with vendor data', () => {
    render(<DataTable {...defaultProps} data={[mockVendor]} />)
    expect(screen.getByText('Test Business')).toBeInTheDocument()
    expect(screen.getByText('John Doe')).toBeInTheDocument()
    expect(screen.getByText('Summer Festival')).toBeInTheDocument()
  })

  it('sorting toggles direction on column header click', async () => {
    const vendorA: VendorApplication = {
      ...mockVendor,
      id: '1',
      businessName: 'Alpha Business',
    }
    const vendorB: VendorApplication = {
      ...mockVendor,
      id: '2',
      businessName: 'Beta Business',
    }
    render(<DataTable {...defaultProps} data={[vendorB, vendorA]} />)
    const getOrder = () =>
      screen.getAllByText(/Alpha Business|Beta Business/).map((el) => el.textContent)
    const initialOrder = getOrder()
    expect(initialOrder).toHaveLength(2)
    const businessNameHeader = screen.getByRole('button', { name: /business name/i })
    await userEvent.click(businessNameHeader)
    const orderAfterFirstClick = getOrder()
    expect(orderAfterFirstClick).not.toEqual(initialOrder)
    await userEvent.click(businessNameHeader)
    const orderAfterSecondClick = getOrder()
    expect(orderAfterSecondClick).toEqual(initialOrder)
  })
})
