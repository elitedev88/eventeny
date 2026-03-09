import { Checkbox } from '@/components/shared'
import type { FilterState, ApplicationStatus, PaymentStatus } from '@/types/vendor'
import { APPLICATION_TYPES, STATUS_LABELS, PAYMENT_LABELS } from '@/types/vendor'

interface FilterPanelProps {
  filters: FilterState
  onStatusChange: (status: ApplicationStatus) => void
  onPaymentChange: (payment: PaymentStatus) => void
  onApplicationTypeChange: (type: string) => void
  onClearAll: () => void
}

const ALL_STATUSES: ApplicationStatus[] = ['approved', 'awaiting', 'waitlisted', 'rejected', 'withdrawn']
const ALL_PAYMENTS: PaymentStatus[] = ['paid', 'not_paid']

export function FilterPanel({
  filters,
  onStatusChange,
  onPaymentChange,
  onApplicationTypeChange,
  onClearAll,
}: FilterPanelProps) {
  const hasFilters =
    filters.applicationType !== 'All applications' ||
    filters.statuses.length > 0 ||
    filters.paymentStatuses.length > 0

  return (
    <div className="p-4 space-y-4">
      <div>
        <select
          value={filters.applicationType}
          onChange={(e) => onApplicationTypeChange(e.target.value)}
          aria-label="Application type"
          className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-700 focus:border-brand-600 focus:ring-2 focus:ring-brand-600/20 focus:outline-none cursor-pointer"
        >
          {APPLICATION_TYPES.map((type) => (
            <option key={type} value={type}>{type}</option>
          ))}
        </select>
      </div>

      <fieldset>
        <legend className="text-xs font-semibold tracking-wide text-gray-500 mb-2">
          Status
        </legend>
        <div className="grid grid-cols-2 gap-2" role="group" aria-labelledby="status-legend">
          {ALL_STATUSES.map((status) => (
            <Checkbox
              key={status}
              label={STATUS_LABELS[status]}
              checked={filters.statuses.includes(status)}
              onChange={() => onStatusChange(status)}
            />
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className="text-xs font-semibold tracking-wide text-gray-500 mb-2">
          Payment status
        </legend>
        <div className="flex gap-4" role="group" aria-labelledby="payment-legend">
          {ALL_PAYMENTS.map((payment) => (
            <Checkbox
              key={payment}
              label={PAYMENT_LABELS[payment]}
              checked={filters.paymentStatuses.includes(payment)}
              onChange={() => onPaymentChange(payment)}
            />
          ))}
        </div>
      </fieldset>

      {hasFilters && (
        <button
          type="button"
          onClick={onClearAll}
          className="text-sm text-brand-600 hover:text-brand-700 hover:bg-brand-50 font-medium cursor-pointer rounded px-2 py-1 -mx-2 -my-1 transition-colors"
        >
          Clear all filters
        </button>
      )}
    </div>
  )
}
