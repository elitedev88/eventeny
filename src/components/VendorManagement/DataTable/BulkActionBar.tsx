import { motion } from 'framer-motion'
import { Button } from '@/components/shared'

interface BulkActionBarProps {
  selectedCount: number
  onApprove: () => void
  onReject: () => void
  onExport: () => void
  onDelete: () => void
  onClearSelection: () => void
}

export function BulkActionBar({
  selectedCount,
  onApprove,
  onReject,
  onExport,
  onDelete,
  onClearSelection,
}: BulkActionBarProps) {
  return (
    <motion.div
      initial={{ y: 80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: 80, opacity: 0 }}
      transition={{ type: 'spring', damping: 25, stiffness: 300 }}
      className="fixed bottom-0 inset-x-0 z-30 border-t border-gray-200 bg-white shadow-[0_-4px_16px_rgba(0,0,0,0.08)]"
    >
      <div className="mx-auto max-w-7xl px-4 py-3 flex items-center justify-between gap-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <span className="text-sm font-medium text-gray-700">
            {selectedCount} selected
          </span>
          <button
            type="button"
            onClick={onClearSelection}
            className="text-sm text-gray-500 hover:text-gray-700 hover:bg-gray-100 cursor-pointer rounded px-2 py-1 -mx-2 -my-1 transition-colors"
          >
            Clear
          </button>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="primary" size="sm" onClick={onApprove}>
            Approve
          </Button>
          <Button variant="secondary" size="sm" onClick={onReject}>
            Reject
          </Button>
          <Button variant="ghost" size="sm" onClick={onExport}>
            Export
          </Button>
          <Button variant="danger" size="sm" onClick={onDelete}>
            Delete
          </Button>
        </div>
      </div>
    </motion.div>
  )
}
