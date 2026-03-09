import { useState, useRef, useMemo } from 'react'
import { Checkbox, Badge, Tag, PortalDropdown, ConfirmModal } from '@/components/shared'
import { DotsVerticalIcon } from '@/components/shared/icons'
import type { VendorApplication, ApplicationStatus } from '@/types/vendor'
import { STATUS_LABELS } from '@/types/vendor'
import { formatDate } from '@/lib/filters'
import type { ColumnDef } from './TableHeader'

interface TableRowProps {
  vendor: VendorApplication
  isSelected: boolean
  onSelect: (id: string) => void
  onStatusChange: (id: string, status: ApplicationStatus) => void
  onDelete?: (id: string) => void
  onViewProfile: (id: string) => void
  columns: ColumnDef[]
  containerWidth: number
  columnWidths: number[]
}

const ALL_STATUSES: ApplicationStatus[] = ['approved', 'awaiting', 'waitlisted', 'rejected', 'withdrawn']

function estimateTagWidth(text: string): number {
  return Math.max(40, text.length * 6 + 18)
}

export function TableRow({
  vendor,
  isSelected,
  onSelect,
  onStatusChange,
  onDelete,
  onViewProfile,
  columns,
  columnWidths,
}: TableRowProps) {
  const [statusMenuOpen, setStatusMenuOpen] = useState(false)
  const [actionMenuOpen, setActionMenuOpen] = useState(false)
  const [deleteModalOpen, setDeleteModalOpen] = useState(false)
  const statusRef = useRef<HTMLDivElement>(null)
  const actionRef = useRef<HTMLButtonElement>(null)

  const tagColIdx = columns.findIndex((c) => c.key === 'tags')
  const tagColWidth = tagColIdx >= 0 ? columnWidths[tagColIdx] ?? 200 : 200

  const maxVisibleTags = useMemo(() => {
    const cellPadding = 32
    const plusBadgeWidth = 30
    const tagGap = 4
    const available = tagColWidth - cellPadding
    if (vendor.tags.length <= 1) return vendor.tags.length
    let fittable = 0
    let used = 0
    for (let i = 0; i < vendor.tags.length; i++) {
      const tagW = estimateTagWidth(vendor.tags[i])
      const nextUsed = used + tagW + (i > 0 ? tagGap : 0)
      const remaining = vendor.tags.length - (i + 1)
      const needsBadge = remaining > 0
      if (nextUsed + (needsBadge ? plusBadgeWidth + tagGap : 0) <= available) {
        fittable = i + 1
        used = nextUsed
      } else {
        break
      }
    }
    return Math.max(1, fittable)
  }, [tagColWidth, vendor.tags])

  const stickyBg = isSelected ? 'bg-brand-50' : 'bg-white group-hover:bg-gray-50'

  function renderCell(col: ColumnDef) {
    const cellClass = 'px-4 py-3 overflow-hidden'

    switch (col.key) {
      case 'select':
        return (
          <td key={col.key} className={`${cellClass} sticky left-0 z-10 ${stickyBg}`}>
            <Checkbox
              checked={isSelected}
              onChange={() => onSelect(vendor.id)}
              aria-label={`Select ${vendor.businessName}`}
            />
          </td>
        )

      case 'businessName':
        return (
          <td key={col.key} className={`${cellClass} sticky left-[48px] z-10 ${stickyBg} shadow-[4px_0_8px_-4px_rgba(0,0,0,0.1)]`}>
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-100 text-brand-700 text-xs font-semibold">
                {vendor.avatarInitials}
              </div>
              <div className="min-w-0 flex-1">
                <button
                  type="button"
                  onClick={(e) => { e.stopPropagation(); onViewProfile(vendor.id) }}
                  className="text-sm font-medium text-gray-900 hover:text-brand-600 cursor-pointer transition-colors truncate block w-full text-left"
                >
                  {vendor.businessName}
                </button>
                <p className="text-xs text-gray-500 truncate">{vendor.applicantName}</p>
              </div>
            </div>
          </td>
        )

      case 'tags': {
        const visibleTags = vendor.tags.slice(0, maxVisibleTags)
        const hiddenCount = Math.max(0, vendor.tags.length - maxVisibleTags)
        return (
          <td key={col.key} className={cellClass}>
            <div className="flex flex-nowrap items-center gap-1 overflow-hidden" title={vendor.tags.join(', ')}>
              {visibleTags.map((tag) => <Tag key={tag}>{tag}</Tag>)}
              {hiddenCount > 0 && (
                <span className="inline-flex items-center shrink-0 px-1.5 py-0.5 rounded text-[10px] font-medium bg-gray-100 text-gray-600 border border-gray-200 whitespace-nowrap">
                  +{hiddenCount}
                </span>
              )}
            </div>
          </td>
        )
      }

      case 'applicationName':
        return (
          <td key={col.key} className={cellClass}>
            <div className="text-sm text-gray-700 truncate" title={vendor.applicationName}>
              {vendor.applicationName}
            </div>
          </td>
        )

      case 'payment':
        return (
          <td key={col.key} className={cellClass}>
            <div className="text-sm text-gray-700 truncate">
              {vendor.payment === 'paid' ? 'Paid' : 'Not Paid'}
            </div>
          </td>
        )

      case 'status':
        return (
          <td key={col.key} className={cellClass} onClick={(e) => e.stopPropagation()}>
            <div ref={statusRef}>
              <Badge
                status={vendor.status}
                showChevron
                isOpen={statusMenuOpen}
                onClick={() => setStatusMenuOpen(!statusMenuOpen)}
              />
              <PortalDropdown
                isOpen={statusMenuOpen}
                onClose={() => setStatusMenuOpen(false)}
                anchorRef={statusRef}
                align="left"
              >
                {ALL_STATUSES.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={(e) => { e.stopPropagation(); onStatusChange(vendor.id, s); setStatusMenuOpen(false) }}
                    className={`w-full px-3 py-1.5 text-left text-sm rounded-md cursor-pointer transition-colors ${
                      vendor.status === s
                        ? 'bg-brand-50 text-brand-600 font-medium hover:bg-brand-100'
                        : 'text-gray-700 hover:bg-brand-50'
                    }`}
                  >
                    {STATUS_LABELS[s]}
                  </button>
                ))}
              </PortalDropdown>
            </div>
          </td>
        )

      case 'date':
        return (
          <td key={col.key} className={cellClass}>
            <div className="text-sm text-gray-500 truncate whitespace-nowrap">
              {formatDate(vendor.date)}
            </div>
          </td>
        )

      case 'action':
        return (
          <td key={col.key} className={`${cellClass} text-right`} onClick={(e) => e.stopPropagation()}>
            <button
              ref={actionRef}
              type="button"
              onClick={(e) => { e.stopPropagation(); setActionMenuOpen(!actionMenuOpen) }}
              aria-label={`Actions for ${vendor.businessName}`}
              aria-expanded={actionMenuOpen}
              className="rounded p-1 text-gray-400 hover:text-gray-600 hover:bg-gray-100 cursor-pointer transition-colors inline-flex justify-center"
            >
              <DotsVerticalIcon className="h-5 w-5" />
            </button>
            <PortalDropdown
              isOpen={actionMenuOpen}
              onClose={() => setActionMenuOpen(false)}
              anchorRef={actionRef}
              align="right"
            >
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation()
                  setActionMenuOpen(false)
                  onViewProfile(vendor.id)
                }}
                className="w-full px-3 py-1.5 text-left text-sm rounded-md text-gray-700 hover:bg-brand-50 cursor-pointer transition-colors"
              >
                Edit
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation()
                  setActionMenuOpen(false)
                  if (onDelete) setDeleteModalOpen(true)
                }}
                className="w-full px-3 py-1.5 text-left text-sm rounded-md text-red-600 hover:bg-red-50 cursor-pointer transition-colors"
              >
                Delete
              </button>
            </PortalDropdown>
            {onDelete && (
              <ConfirmModal
                isOpen={deleteModalOpen}
                onClose={() => setDeleteModalOpen(false)}
                onConfirm={() => onDelete(vendor.id)}
                title="Delete application"
                message={`Are you sure you want to remove "${vendor.businessName}" from the list?`}
                confirmLabel="Delete"
                variant="danger"
              />
            )}
          </td>
        )

      default:
        return <td key={col.key} className={cellClass} />
    }
  }

  return (
    <tr
      className={`group border-b border-gray-100 transition-colors cursor-pointer ${isSelected ? 'bg-brand-50' : 'hover:bg-gray-50'}`}
      onClick={() => onViewProfile(vendor.id)}
    >
      {columns.map((col) => renderCell(col))}
    </tr>
  )
}
