import { useState, useRef, useCallback } from 'react'
import { Checkbox } from '@/components/shared'
import { DragHandleIcon, SortIcon } from '@/components/shared/icons'
import type { SortConfig, VendorApplication } from '@/types/vendor'

export type ColumnKey = keyof VendorApplication | 'select' | 'action'

export type ColumnDef = {
  key: ColumnKey
  label: string
  sortable?: boolean
  minWidth: number
  flex: number
}

export const DEFAULT_COLUMNS: ColumnDef[] = [
  { key: 'select', label: '', minWidth: 48, flex: 0 },
  { key: 'businessName', label: 'Business name', sortable: true, minWidth: 180, flex: 2.2 },
  { key: 'tags', label: 'Tag', minWidth: 120, flex: 2.2 },
  { key: 'applicationName', label: 'Application', sortable: true, minWidth: 140, flex: 1.8 },
  { key: 'payment', label: 'Payment', sortable: true, minWidth: 120, flex: 1 },
  { key: 'status', label: 'Status', sortable: true, minWidth: 100, flex: 1.2 },
  { key: 'date', label: 'Date', sortable: true, minWidth: 100, flex: 1.2 },
  { key: 'action', label: 'Action', minWidth: 56, flex: 0 },
]

function computeWidths(columns: ColumnDef[], tableWidth: number): number[] {
  const result = new Array(columns.length).fill(0)
  const fixedTotal = columns
    .filter((c) => c.flex === 0)
    .reduce((sum, c) => sum + c.minWidth, 0)
  let remaining = Math.max(0, tableWidth - fixedTotal)
  const flexIndices = columns
    .map((c, i) => (c.flex > 0 ? i : -1))
    .filter((i) => i >= 0)
  const locked = new Set<number>()

  columns.forEach((col, i) => {
    if (col.flex === 0) result[i] = col.minWidth
  })

  for (let pass = 0; pass < flexIndices.length; pass++) {
    const activeIndices = flexIndices.filter((i) => !locked.has(i))
    if (activeIndices.length === 0) break
    const activeFlexTotal = activeIndices.reduce((s, i) => s + columns[i].flex, 0)
    let changed = false
    for (const i of activeIndices) {
      const proportional = (columns[i].flex / activeFlexTotal) * remaining
      if (proportional < columns[i].minWidth) {
        result[i] = columns[i].minWidth
        remaining -= columns[i].minWidth
        locked.add(i)
        changed = true
      }
    }
    if (!changed) {
      for (const i of activeIndices) {
        result[i] = (columns[i].flex / activeFlexTotal) * remaining
      }
      break
    }
  }

  return result
}

interface TableHeaderProps {
  sortConfig: SortConfig
  onSort: (key: keyof VendorApplication) => void
  allSelected: boolean
  someSelected: boolean
  onSelectAll: () => void
  columns: ColumnDef[]
  onColumnsChange: (cols: ColumnDef[]) => void
  containerWidth: number
}

export function TableHeader({
  sortConfig,
  onSort,
  allSelected,
  someSelected,
  onSelectAll,
  columns,
  onColumnsChange,
  containerWidth,
}: TableHeaderProps) {
  const [draggedIdx, setDraggedIdx] = useState<number | null>(null)
  const [dropTargetIdx, setDropTargetIdx] = useState<number | null>(null)
  const [resizingIdx, setResizingIdx] = useState<number | null>(null)
  const resizingRef = useRef<{ colIdx: number; startX: number; startFlex: number } | null>(null)
  const widths = computeWidths(columns, containerWidth)

  const handleResizeStart = useCallback(
    (e: React.MouseEvent, colIdx: number) => {
      e.preventDefault()
      e.stopPropagation()
      const col = columns[colIdx]
      resizingRef.current = { colIdx, startX: e.clientX, startFlex: col.flex }
      setResizingIdx(colIdx)

      function onMouseMove(ev: MouseEvent) {
        if (!resizingRef.current) return
        const delta = ev.clientX - resizingRef.current.startX
        const scaleFactor = 0.01
        const newFlex = Math.max(0.3, resizingRef.current.startFlex + delta * scaleFactor)
        const next = columns.map((c, i) =>
          i === resizingRef.current!.colIdx ? { ...c, flex: newFlex } : c
        )
        onColumnsChange(next)
      }

      function onMouseUp() {
        resizingRef.current = null
        setResizingIdx(null)
        document.removeEventListener('mousemove', onMouseMove)
        document.removeEventListener('mouseup', onMouseUp)
        document.body.style.cursor = ''
        document.body.style.userSelect = ''
      }

      document.body.style.cursor = 'col-resize'
      document.body.style.userSelect = 'none'
      document.addEventListener('mousemove', onMouseMove)
      document.addEventListener('mouseup', onMouseUp)
    },
    [columns, onColumnsChange]
  )

  const canDrag = (key: ColumnKey) => key !== 'select' && key !== 'action' && key !== 'businessName'
  const canResize = (col: ColumnDef) => col.flex > 0

  function handleDragStart(idx: number) { setDraggedIdx(idx) }

  function handleDragOver(e: React.DragEvent, idx: number) {
    e.preventDefault()
    if (draggedIdx === null || draggedIdx === idx) return
    if (!canDrag(columns[idx].key)) return
    setDropTargetIdx(idx)
  }

  function handleDrop(targetIdx: number) {
    if (draggedIdx === null || draggedIdx === targetIdx) {
      setDraggedIdx(null)
      setDropTargetIdx(null)
      return
    }
    const next = [...columns]
    const [moved] = next.splice(draggedIdx, 1)
    next.splice(targetIdx, 0, moved)
    onColumnsChange(next)
    setDraggedIdx(null)
    setDropTargetIdx(null)
  }

  function handleDragEnd() {
    setDraggedIdx(null)
    setDropTargetIdx(null)
  }

  return (
    <>
      <colgroup>
        {widths.map((w, i) => (
          <col key={columns[i].key} style={{ width: w }} />
        ))}
      </colgroup>
      <thead className="bg-gray-50 border-b border-gray-200">
        <tr>
          {columns.map((col, colIdx) => {
            const isLastFlexCol = colIdx === columns.length - 1 || columns[colIdx + 1]?.flex === 0
            const showResizer = canResize(col) && !isLastFlexCol

            if (col.key === 'select') {
              return (
                <th key={col.key} className="px-4 py-3 border-r border-gray-200 sticky left-0 z-20 bg-gray-50">
                  <Checkbox
                    checked={allSelected}
                    indeterminate={someSelected && !allSelected}
                    onChange={onSelectAll}
                    aria-label={allSelected ? 'Deselect all rows' : 'Select all rows'}
                  />
                </th>
              )
            }

            if (col.key === 'action') {
              return (
                <th key={col.key} className="px-4 py-3 text-right">
                  <span className="sr-only">Actions</span>
                </th>
              )
            }

            const isSorted = sortConfig.key === col.key
            const isDraggable = canDrag(col.key)
            const isDropTarget = dropTargetIdx === colIdx
            const isPinned = col.key === 'businessName'

            return (
              <th
                key={col.key}
                className={`relative px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-500 select-none border-r border-gray-200 ${isPinned ? 'sticky left-[48px] z-20 bg-gray-50 shadow-[4px_0_8px_-4px_rgba(0,0,0,0.1)]' : ''} ${isDropTarget ? 'bg-brand-50' : ''}`}
                draggable={isDraggable}
                onDragStart={() => isDraggable && handleDragStart(colIdx)}
                onDragOver={(e) => isDraggable && handleDragOver(e, colIdx)}
                onDrop={() => isDraggable && handleDrop(colIdx)}
                onDragEnd={handleDragEnd}
                aria-sort={
                  isSorted
                    ? sortConfig.direction === 'asc' ? 'ascending' : 'descending'
                    : undefined
                }
              >
                <div className="flex items-center gap-1">
                  {isDraggable && (
                    <DragHandleIcon className="h-3.5 w-3.5 text-gray-300 shrink-0 cursor-grab" />
                  )}
                  {col.sortable ? (
                    <button
                      type="button"
                      onClick={() => onSort(col.key as keyof VendorApplication)}
                      className={`inline-flex items-center gap-1 rounded px-1 -mx-1 cursor-pointer transition-colors group ${
                        isSorted ? 'text-brand-600' : 'hover:text-gray-700'
                      }`}
                    >
                      {col.label}
                      <span className={`inline-flex items-center transition-colors ${isSorted ? 'text-brand-600' : 'text-gray-300 group-hover:text-gray-400'}`}>
                        <SortIcon
                          className="h-4 w-4"
                          direction={sortConfig.direction}
                          isSorted={isSorted}
                        />
                      </span>
                    </button>
                  ) : (
                    col.label
                  )}
                </div>
                {showResizer && (
                  <div
                    className={`absolute right-[-3px] top-0 bottom-0 w-[5px] z-10 cursor-col-resize transition-colors ${
                      resizingIdx === colIdx ? 'bg-brand-500' : 'hover:bg-brand-400/60'
                    }`}
                    onMouseDown={(e) => handleResizeStart(e, colIdx)}
                    role="separator"
                    aria-orientation="vertical"
                    aria-label={`Resize ${col.label} column`}
                  />
                )}
              </th>
            )
          })}
        </tr>
      </thead>
    </>
  )
}

export { computeWidths }
