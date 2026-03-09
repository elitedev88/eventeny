import type { VendorApplication, FilterState, SortConfig } from '@/types/vendor'

export function filterVendors(
  vendors: VendorApplication[],
  filters: FilterState
): VendorApplication[] {
  return vendors.filter((vendor) => {
    if (filters.search) {
      const q = filters.search.toLowerCase()
      const matchesSearch =
        vendor.businessName.toLowerCase().includes(q) ||
        vendor.applicantName.toLowerCase().includes(q) ||
        vendor.tags.some((tag) => tag.toLowerCase().includes(q))
      if (!matchesSearch) return false
    }

    if (
      filters.applicationType &&
      filters.applicationType !== 'All applications'
    ) {
      if (vendor.applicationName !== filters.applicationType) {
        return false
      }
    }

    if (filters.statuses.length > 0) {
      if (!filters.statuses.includes(vendor.status)) return false
    }

    if (filters.paymentStatuses.length > 0) {
      if (!filters.paymentStatuses.includes(vendor.payment)) return false
    }

    return true
  })
}

export function sortVendors(
  vendors: VendorApplication[],
  sort: SortConfig
): VendorApplication[] {
  return [...vendors].sort((a, b) => {
    if (sort.key === 'date') {
      const cmp = new Date(a.date).getTime() - new Date(b.date).getTime()
      return sort.direction === 'asc' ? cmp : -cmp
    }

    const aVal = a[sort.key]
    const bVal = b[sort.key]

    const aStr = Array.isArray(aVal) ? aVal.join(', ') : String(aVal ?? '')
    const bStr = Array.isArray(bVal) ? bVal.join(', ') : String(bVal ?? '')

    const cmp = aStr.localeCompare(bStr)
    return sort.direction === 'asc' ? cmp : -cmp
  })
}

export function paginateVendors(
  vendors: VendorApplication[],
  page: number,
  pageSize: number
): { data: VendorApplication[]; totalPages: number } {
  const totalPages = Math.max(1, Math.ceil(vendors.length / pageSize))
  const start = (page - 1) * pageSize
  return {
    data: vendors.slice(start, start + pageSize),
    totalPages,
  }
}

export function formatDate(dateStr: string): string {
  const date = new Date(dateStr)
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

export const INITIAL_FILTER_STATE: FilterState = {
  search: '',
  applicationType: 'All applications',
  statuses: [],
  paymentStatuses: [],
}

export function getActiveFilterCount(filters: FilterState): number {
  let count = 0
  if (filters.applicationType !== 'All applications') count++
  count += filters.statuses.length
  count += filters.paymentStatuses.length
  return count
}
