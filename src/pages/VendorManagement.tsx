import { useState, useCallback, useMemo, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { SearchInput, FilterDropdown, DataTable } from '@/components/VendorManagement'
import { mockVendors } from '@/data/mockVendors'
import { filterVendors, INITIAL_FILTER_STATE } from '@/lib/filters'
import type { FilterState, VendorApplication } from '@/types/vendor'

export function VendorManagement() {
  const navigate = useNavigate()
  const [vendors, setVendors] = useState<VendorApplication[]>(mockVendors)
  const [filters, setFilters] = useState<FilterState>(INITIAL_FILTER_STATE)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const t = setTimeout(() => setIsLoading(false), 800)
    return () => clearTimeout(t)
  }, [])

  const handleSearch = useCallback(
    (query: string) => {
      setFilters((prev) => ({ ...prev, search: query }))
    },
    []
  )

  const filteredVendors = useMemo(
    () => filterVendors(vendors, filters),
    [vendors, filters]
  )

  const handleClearFilters = useCallback(() => {
    setFilters(INITIAL_FILTER_STATE)
  }, [])

  const hasActiveFilters =
    filters.search !== '' ||
    filters.applicationType !== 'All applications' ||
    filters.statuses.length > 0 ||
    filters.paymentStatuses.length > 0

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">
          Vendor Applications
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          Review and manage vendor submissions for your upcoming events.
        </p>
      </div>

      <div className="mb-4 flex flex-row items-top gap-2 sm:gap-3">
        <div className="flex-1 min-w-0 max-w-md">
          <SearchInput
            onSearch={handleSearch}
            resultCount={filters.search ? filteredVendors.length : undefined}
            value={filters.search}
          />
        </div>
        <FilterDropdown
          filters={filters}
          onFilterChange={setFilters}
        />
      </div>

      <DataTable
        data={isLoading ? [] : filteredVendors}
        isLoading={isLoading}
        hasFilters={hasActiveFilters}
        onClearFilters={handleClearFilters}
        onDataChange={setVendors}
        onDelete={(id) => setVendors((prev) => prev.filter((v) => v.id !== id))}
        onViewProfile={(id) => navigate(`/applicant/${id}`)}
      />
    </div>
  )
}
