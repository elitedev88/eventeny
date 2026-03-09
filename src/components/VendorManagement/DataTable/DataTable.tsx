import { useState, useCallback, useEffect, useRef, useMemo } from 'react'
import { AnimatePresence } from 'framer-motion'
import { TableHeader, DEFAULT_COLUMNS, computeWidths, type ColumnDef } from './TableHeader'
import { TableRow } from './TableRow'
import { MobileCard } from './MobileCard'
import { Pagination } from './Pagination'
import { EmptyState } from './EmptyState'
import { LoadingSkeleton } from './LoadingSkeleton'
import { BulkActionBar } from './BulkActionBar'
import { ConfirmModal, useToast } from '@/components/shared'
import { useBreakpoint } from '@/hooks/useMediaQuery'
import { sortVendors, paginateVendors } from '@/lib/filters'
import type { VendorApplication, SortConfig, ApplicationStatus } from '@/types/vendor'
import { STATUS_LABELS } from '@/types/vendor'

interface DataTableProps {
  data: VendorApplication[]
  isLoading?: boolean
  hasFilters: boolean
  onClearFilters: () => void
  onDataChange: (updatedData: VendorApplication[]) => void
  onDelete?: (id: string) => void
  onViewProfile: (id: string) => void
}

export function DataTable({
  data,
  isLoading,
  hasFilters,
  onClearFilters,
  onDataChange,
  onDelete,
  onViewProfile,
}: DataTableProps) {
  const [sortConfig, setSortConfig] = useState<SortConfig>({
    key: 'businessName',
    direction: 'asc',
  })
  const [currentPage, setCurrentPage] = useState(1)
  const [pageSize, setPageSize] = useState(5)
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set())
  const [bulkDeleteModalOpen, setBulkDeleteModalOpen] = useState(false)
  const [columns, setColumns] = useState<ColumnDef[]>(DEFAULT_COLUMNS)
  const [containerWidth, setContainerWidth] = useState(() =>
    typeof window !== 'undefined' ? Math.min(window.innerWidth - 80, 1216) : 1000
  )
  const observerRef = useRef<ResizeObserver | null>(null)
  const { isMobile } = useBreakpoint()
  const { showToast } = useToast()

  const containerCallbackRef = useCallback((node: HTMLDivElement | null) => {
    if (observerRef.current) {
      observerRef.current.disconnect()
      observerRef.current = null
    }
    if (node) {
      setContainerWidth(node.clientWidth)
      const observer = new ResizeObserver(([entry]) => {
        setContainerWidth(entry.contentRect.width)
      })
      observer.observe(node)
      observerRef.current = observer
    }
  }, [])

  useEffect(() => {
    return () => observerRef.current?.disconnect()
  }, [])

  const sorted = sortVendors(data, sortConfig)
  const { data: pageData, totalPages } = paginateVendors(sorted, currentPage, pageSize)
  const columnWidths = useMemo(() => computeWidths(columns, containerWidth), [columns, containerWidth])

  useEffect(() => {
    setCurrentPage(1)
    setSelectedIds(new Set())
  }, [data.length, pageSize])

  const handleSort = useCallback(
    (key: keyof VendorApplication) => {
      setSortConfig((prev) => ({
        key,
        direction: prev.key === key && prev.direction === 'asc' ? 'desc' : 'asc',
      }))
    },
    []
  )

  const handleSelect = useCallback((id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }, [])

  const handleSelectAll = useCallback(() => {
    if (selectedIds.size === pageData.length) {
      setSelectedIds(new Set())
    } else {
      setSelectedIds(new Set(pageData.map((v) => v.id)))
    }
  }, [pageData, selectedIds.size])

  const handleDelete = useCallback(
    (id: string) => {
      const vendor = data.find((v) => v.id === id)
      if (!vendor || !onDelete) return
      onDelete(id)
      showToast(`${vendor.businessName} removed from list (temporary)`)
    },
    [data, onDelete, showToast]
  )

  const handleStatusChange = useCallback(
    (id: string, newStatus: ApplicationStatus) => {
      const vendor = data.find((v) => v.id === id)
      if (!vendor) return
      const prevStatus = vendor.status

      const updated = data.map((v) =>
        v.id === id ? { ...v, status: newStatus } : v
      )
      onDataChange(updated)

      showToast(
        `${vendor.businessName} → ${STATUS_LABELS[newStatus]}`,
        'success',
        () => {
          const reverted = data.map((v) =>
            v.id === id ? { ...v, status: prevStatus } : v
          )
          onDataChange(reverted)
        }
      )
    },
    [data, onDataChange, showToast]
  )

  const handleBulkApprove = useCallback(() => {
    const idsToUpdate = [...selectedIds].filter((id) => {
      const v = data.find((d) => d.id === id)
      return v && v.status !== 'approved'
    })
    if (idsToUpdate.length === 0) {
      showToast('All selected items are already approved')
      setSelectedIds(new Set())
      return
    }
    const prevStatuses = new Map(
      idsToUpdate.map((id) => {
        const v = data.find((d) => d.id === id)
        return [id, v?.status] as const
      })
    )
    const updated = data.map((v) =>
      idsToUpdate.includes(v.id) ? { ...v, status: 'approved' as const } : v
    )
    onDataChange(updated)
    const reverted = updated.map((v) =>
      idsToUpdate.includes(v.id)
        ? { ...v, status: prevStatuses.get(v.id)! }
        : v
    )
    showToast(
      `${idsToUpdate.length} application(s) approved`,
      'success',
      () => onDataChange(reverted)
    )
    setSelectedIds(new Set())
  }, [data, selectedIds, onDataChange, showToast])

  const handleBulkReject = useCallback(() => {
    const idsToUpdate = [...selectedIds].filter((id) => {
      const v = data.find((d) => d.id === id)
      return v && v.status !== 'rejected'
    })
    if (idsToUpdate.length === 0) {
      showToast('All selected items are already rejected')
      setSelectedIds(new Set())
      return
    }
    const prevStatuses = new Map(
      idsToUpdate.map((id) => {
        const v = data.find((d) => d.id === id)
        return [id, v?.status] as const
      })
    )
    const updated = data.map((v) =>
      idsToUpdate.includes(v.id) ? { ...v, status: 'rejected' as const } : v
    )
    onDataChange(updated)
    const reverted = updated.map((v) =>
      idsToUpdate.includes(v.id)
        ? { ...v, status: prevStatuses.get(v.id)! }
        : v
    )
    showToast(
      `${idsToUpdate.length} application(s) rejected`,
      'success',
      () => onDataChange(reverted)
    )
    setSelectedIds(new Set())
  }, [data, selectedIds, onDataChange, showToast])

  const handleBulkExport = useCallback(() => {
    showToast(`Export applied to ${selectedIds.size} application(s)`)
    setSelectedIds(new Set())
  }, [selectedIds.size, showToast])

  const handleBulkDeleteFallback = useCallback(() => {
    showToast(`Delete applied to ${selectedIds.size} application(s)`)
    setSelectedIds(new Set())
  }, [selectedIds.size, showToast])

  const handleBulkDeleteConfirm = useCallback(() => {
    if (!onDelete) return
    const ids = Array.from(selectedIds)
    ids.forEach((id) => onDelete(id))
    showToast(`${ids.length} application(s) removed from list (temporary)`)
    setSelectedIds(new Set())
  }, [selectedIds, onDelete, showToast])

  if (isLoading) return <LoadingSkeleton />
  if (data.length === 0)
    return <EmptyState hasFilters={hasFilters} onClearFilters={onClearFilters} />

  const allSelected = pageData.length > 0 && pageData.every((v) => selectedIds.has(v.id))
  const someSelected = pageData.some((v) => selectedIds.has(v.id))

  return (
    <div>
      {isMobile ? (
        <div className="space-y-3 px-1">
          {pageData.map((vendor) => (
            <MobileCard
              key={vendor.id}
              vendor={vendor}
              isSelected={selectedIds.has(vendor.id)}
              onSelect={handleSelect}
              onStatusChange={handleStatusChange}
              onViewProfile={onViewProfile}
            />
          ))}
        </div>
      ) : (
        <div ref={containerCallbackRef} className="overflow-x-auto rounded-xl border border-gray-200 bg-white">
          <table className="w-full" style={{ tableLayout: 'fixed' }}>
            <TableHeader
              sortConfig={sortConfig}
              onSort={handleSort}
              allSelected={allSelected}
              someSelected={someSelected}
              onSelectAll={handleSelectAll}
              columns={columns}
              onColumnsChange={setColumns}
              containerWidth={containerWidth}
            />
            <tbody className="divide-y divide-gray-100">
              {pageData.map((vendor) => (
                <TableRow
                  key={vendor.id}
                  vendor={vendor}
                  isSelected={selectedIds.has(vendor.id)}
                  onSelect={handleSelect}
                  onStatusChange={handleStatusChange}
                  onDelete={onDelete ? handleDelete : undefined}
                  onViewProfile={onViewProfile}
                  columns={columns}
                  containerWidth={containerWidth}
                  columnWidths={columnWidths}
                />
              ))}
            </tbody>
          </table>
        </div>
      )}

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        totalItems={sorted.length}
        onPageChange={setCurrentPage}
        pageSize={pageSize}
        onPageSizeChange={setPageSize}
      />

      <AnimatePresence>
        {selectedIds.size > 0 && (
          <BulkActionBar
            selectedCount={selectedIds.size}
            onApprove={handleBulkApprove}
            onReject={handleBulkReject}
            onExport={handleBulkExport}
            onDelete={
              onDelete
                ? () => setBulkDeleteModalOpen(true)
                : handleBulkDeleteFallback
            }
            onClearSelection={() => setSelectedIds(new Set())}
          />
        )}
      </AnimatePresence>

      {onDelete && (
        <ConfirmModal
          isOpen={bulkDeleteModalOpen}
          onClose={() => setBulkDeleteModalOpen(false)}
          onConfirm={handleBulkDeleteConfirm}
          title="Delete selected applications"
          message={`Are you sure you want to remove ${selectedIds.size} application(s) from the list?`}
          confirmLabel="Delete"
          variant="danger"
        />
      )}
    </div>
  )
}
