import { describe, it, expect } from 'vitest'
import {
  filterVendors,
  sortVendors,
  paginateVendors,
  formatDate,
  getActiveFilterCount,
  INITIAL_FILTER_STATE,
} from './filters'
import type { VendorApplication } from '@/types/vendor'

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

const createVendor = (overrides: Partial<VendorApplication> = {}): VendorApplication => ({
  ...mockVendor,
  ...overrides,
})

describe('filterVendors', () => {
  it('returns all vendors when no filters set', () => {
    const vendors = [
      createVendor({ id: '1' }),
      createVendor({ id: '2', businessName: 'Other Biz' }),
    ]
    const result = filterVendors(vendors, INITIAL_FILTER_STATE)
    expect(result).toHaveLength(2)
    expect(result).toEqual(vendors)
  })

  it('filters by search query matching businessName', () => {
    const vendors = [
      createVendor({ id: '1', businessName: 'Test Business' }),
      createVendor({ id: '2', businessName: 'Other Company' }),
    ]
    const result = filterVendors(vendors, { ...INITIAL_FILTER_STATE, search: 'test' })
    expect(result).toHaveLength(1)
    expect(result[0].businessName).toBe('Test Business')
  })

  it('filters by search query matching tags', () => {
    const vendors = [
      createVendor({ id: '1', tags: ['Food', 'Organic'] }),
      createVendor({ id: '2', tags: ['Tech', 'Software'] }),
    ]
    const result = filterVendors(vendors, { ...INITIAL_FILTER_STATE, search: 'organic' })
    expect(result).toHaveLength(1)
    expect(result[0].tags).toContain('Organic')
  })

  it('filters by status', () => {
    const vendors = [
      createVendor({ id: '1', status: 'awaiting' }),
      createVendor({ id: '2', status: 'approved' }),
      createVendor({ id: '3', status: 'rejected' }),
    ]
    const result = filterVendors(vendors, {
      ...INITIAL_FILTER_STATE,
      statuses: ['awaiting', 'approved'],
    })
    expect(result).toHaveLength(2)
    expect(result.map((v) => v.status)).toEqual(['awaiting', 'approved'])
  })

  it('filters by payment status', () => {
    const vendors = [
      createVendor({ id: '1', payment: 'paid' }),
      createVendor({ id: '2', payment: 'not_paid' }),
    ]
    const result = filterVendors(vendors, {
      ...INITIAL_FILTER_STATE,
      paymentStatuses: ['paid'],
    })
    expect(result).toHaveLength(1)
    expect(result[0].payment).toBe('paid')
  })

  it('combines multiple filters', () => {
    const vendors = [
      createVendor({ id: '1', businessName: 'Test Biz', status: 'awaiting', payment: 'paid' }),
      createVendor({ id: '2', businessName: 'Other Biz', status: 'awaiting', payment: 'paid' }),
      createVendor({ id: '3', businessName: 'Test Co', status: 'awaiting', payment: 'paid' }),
    ]
    const result = filterVendors(vendors, {
      ...INITIAL_FILTER_STATE,
      search: 'test',
      statuses: ['awaiting'],
      paymentStatuses: ['paid'],
    })
    expect(result).toHaveLength(2)
    expect(result.map((v) => v.businessName)).toEqual(['Test Biz', 'Test Co'])
  })
})

describe('sortVendors', () => {
  it('sorts ascending by businessName', () => {
    const vendors = [
      createVendor({ id: '1', businessName: 'Zebra Co' }),
      createVendor({ id: '2', businessName: 'Alpha Inc' }),
      createVendor({ id: '3', businessName: 'Beta LLC' }),
    ]
    const result = sortVendors(vendors, { key: 'businessName', direction: 'asc' })
    expect(result.map((v) => v.businessName)).toEqual(['Alpha Inc', 'Beta LLC', 'Zebra Co'])
  })

  it('sorts descending by businessName', () => {
    const vendors = [
      createVendor({ id: '1', businessName: 'Alpha Inc' }),
      createVendor({ id: '2', businessName: 'Zebra Co' }),
      createVendor({ id: '3', businessName: 'Beta LLC' }),
    ]
    const result = sortVendors(vendors, { key: 'businessName', direction: 'desc' })
    expect(result.map((v) => v.businessName)).toEqual(['Zebra Co', 'Beta LLC', 'Alpha Inc'])
  })
})

describe('paginateVendors', () => {
  it('returns correct page data', () => {
    const vendors = [
      createVendor({ id: '1' }),
      createVendor({ id: '2' }),
      createVendor({ id: '3' }),
      createVendor({ id: '4' }),
      createVendor({ id: '5' }),
      createVendor({ id: '6' }),
    ]
    const { data, totalPages } = paginateVendors(vendors, 2, 2)
    expect(totalPages).toBe(3)
    expect(data).toHaveLength(2)
    expect(data[0].id).toBe('3')
    expect(data[1].id).toBe('4')
  })
})

describe('formatDate', () => {
  it('formats dates correctly', () => {
    expect(formatDate('2026-06-15')).toMatch(/^[A-Z][a-z]{2} \d{1,2}, 2026$/)
    expect(formatDate('2025-12-01')).toMatch(/^[A-Z][a-z]{2} \d{1,2}, 2025$/)
  })
})

describe('getActiveFilterCount', () => {
  it('counts active filters', () => {
    expect(getActiveFilterCount(INITIAL_FILTER_STATE)).toBe(0)
    expect(
      getActiveFilterCount({
        ...INITIAL_FILTER_STATE,
        applicationType: 'Vendor',
      })
    ).toBe(1)
    expect(
      getActiveFilterCount({
        ...INITIAL_FILTER_STATE,
        statuses: ['awaiting', 'approved'],
      })
    ).toBe(2)
    expect(
      getActiveFilterCount({
        ...INITIAL_FILTER_STATE,
        paymentStatuses: ['paid'],
      })
    ).toBe(1)
    expect(
      getActiveFilterCount({
        ...INITIAL_FILTER_STATE,
        applicationType: 'Food Vendor',
        statuses: ['awaiting'],
        paymentStatuses: ['paid'],
      })
    ).toBe(3)
  })
})
