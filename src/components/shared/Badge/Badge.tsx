import { ChevronDownIcon } from '@/components/shared/icons'
import type { ApplicationStatus } from '@/types/vendor'
import { STATUS_LABELS } from '@/types/vendor'

const STATUS_STYLES: Record<ApplicationStatus, string> = {
  approved: 'bg-status-approved-bg text-gray-700',
  awaiting: 'bg-status-awaiting-bg text-gray-700',
  waitlisted: 'bg-status-waitlisted-bg text-gray-700',
  rejected: 'bg-status-rejected-bg text-gray-700',
  withdrawn: 'bg-status-withdrawn-bg text-gray-700',
}

interface BadgeProps {
  status: ApplicationStatus
  showChevron?: boolean
  isOpen?: boolean
  onClick?: () => void
}

export function Badge({ status, showChevron, isOpen, onClick }: BadgeProps) {
  const baseClasses = `items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium ${STATUS_STYLES[status]}`

  if (onClick) {
    return (
      <button
        type="button"
        className={`inline-flex max-w-full ${baseClasses} cursor-pointer hover:opacity-80 transition-opacity`}
        onClick={(e) => { e.stopPropagation(); onClick() }}
        aria-label={`Status: ${STATUS_LABELS[status]}. Click to change`}
      >
        <span className="truncate">{STATUS_LABELS[status]}</span>
        {showChevron && (
          <ChevronDownIcon className={`w-3 h-3 shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
        )}
      </button>
    )
  }

  return (
    <span className={`inline-flex max-w-full ${baseClasses}`}>
      <span className="truncate">{STATUS_LABELS[status]}</span>
    </span>
  )
}
