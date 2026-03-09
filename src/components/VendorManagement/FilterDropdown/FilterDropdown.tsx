import { useState, useRef, useCallback } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useClickOutside } from '@/hooks/useClickOutside'
import { useBreakpoint } from '@/hooks/useMediaQuery'
import { FilterIcon, ChevronDownIcon, CloseIcon } from '@/components/shared/icons'
import { FilterPanel } from './FilterPanel'
import type { FilterState, ApplicationStatus, PaymentStatus } from '@/types/vendor'
import { getActiveFilterCount } from '@/lib/filters'

interface FilterDropdownProps {
  filters: FilterState
  onFilterChange: (filters: FilterState) => void
}

export function FilterDropdown({ filters, onFilterChange }: FilterDropdownProps) {
  const [isOpen, setIsOpen] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const { isMobile } = useBreakpoint()
  const activeCount = getActiveFilterCount(filters)

  useClickOutside(containerRef, () => setIsOpen(false), isOpen && !isMobile)

  const handleToggle = useCallback(() => setIsOpen((prev) => !prev), [])

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false)
      }
    },
    []
  )

  const handleStatusChange = useCallback(
    (status: ApplicationStatus) => {
      const next = filters.statuses.includes(status)
        ? filters.statuses.filter((s) => s !== status)
        : [...filters.statuses, status]
      onFilterChange({ ...filters, statuses: next })
    },
    [filters, onFilterChange]
  )

  const handlePaymentChange = useCallback(
    (payment: PaymentStatus) => {
      const next = filters.paymentStatuses.includes(payment)
        ? [] : [payment]
      onFilterChange({ ...filters, paymentStatuses: next })
    },
    [filters, onFilterChange]
  )

  const handleApplicationTypeChange = useCallback(
    (type: string) => {
      onFilterChange({ ...filters, applicationType: type })
    },
    [filters, onFilterChange]
  )

  const handleClearAll = useCallback(() => {
    onFilterChange({
      ...filters,
      applicationType: 'All applications',
      statuses: [],
      paymentStatuses: [],
    })
  }, [filters, onFilterChange])

  return (
    <div ref={containerRef} className="relative" onKeyDown={handleKeyDown}>
      <button
        type="button"
        onClick={handleToggle}
        aria-expanded={isOpen}
        aria-haspopup="dialog"
        className={`inline-flex items-center gap-2 rounded-xl border p-3 sm:px-3 sm:py-[10px] text-sm font-medium cursor-pointer transition-colors shrink-0 ${
          isOpen
            ? 'border-brand-600 bg-white text-brand-700'
            : 'border-gray-200 bg-white text-gray-700 hover:bg-gray-50 hover:border-gray-500'
        }`}
        aria-label={activeCount > 0 ? `Filter (${activeCount} active)` : 'Filter'}
      >
        <FilterIcon className="h-4 w-4" />
        <span className="hidden sm:inline">Filter</span>
        {activeCount > 0 && (
          <span className="flex items-center justify-center h-5 min-w-[20px] px-1 rounded-full bg-brand-600 text-white text-xs">
            {activeCount}
          </span>
        )}
        <ChevronDownIcon className={`hidden sm:block h-4 w-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      <AnimatePresence>
        {isOpen && !isMobile && (
          <motion.div
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.15 }}
            className="absolute left-0 top-full mt-2 z-40 w-72 rounded-xl bg-white shadow-dropdown border border-gray-100"
            role="dialog"
            aria-label="Filter options"
          >
            <FilterPanel
              filters={filters}
              onStatusChange={handleStatusChange}
              onPaymentChange={handlePaymentChange}
              onApplicationTypeChange={handleApplicationTypeChange}
              onClearAll={handleClearAll}
            />
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isOpen && isMobile && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 bg-black/40 cursor-pointer"
              onClick={() => setIsOpen(false)}
              aria-hidden="true"
            />
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="fixed inset-x-0 bottom-0 z-50 max-h-[80vh] overflow-y-auto rounded-t-2xl bg-white shadow-dropdown"
              role="dialog"
              aria-label="Filter options"
              aria-modal="true"
            >
              <div className="sticky top-0 z-10 flex items-center justify-between border-b border-gray-100 bg-white px-4 py-3">
                <h2 className="text-base font-semibold text-gray-900">Filters</h2>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label="Close filters"
                  className="rounded-full p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-600 cursor-pointer"
                >
                  <CloseIcon className="h-5 w-5" />
                </button>
              </div>
              <FilterPanel
                filters={filters}
                onStatusChange={handleStatusChange}
                onPaymentChange={handlePaymentChange}
                onApplicationTypeChange={handleApplicationTypeChange}
                onClearAll={handleClearAll}
              />
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  )
}
