import { DocumentIcon } from '@/components/shared/icons'

interface EmptyStateProps {
  hasFilters: boolean
  onClearFilters?: () => void
}

export function EmptyState({ hasFilters, onClearFilters }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
      <DocumentIcon className="h-16 w-16 text-gray-300 mb-4" />
      <h3 className="text-sm font-medium text-gray-900 mb-1">
        No applications found
      </h3>
      <p className="text-sm text-gray-500 mb-4">
        {hasFilters
          ? 'Try adjusting your search or filters to find what you\'re looking for.'
          : 'There are no vendor applications to display yet.'}
      </p>
      {hasFilters && onClearFilters && (
        <button
          type="button"
          onClick={onClearFilters}
          className="text-sm font-medium text-brand-600 hover:text-brand-700 hover:bg-brand-50 cursor-pointer rounded px-2 py-1 transition-colors"
        >
          Clear all filters
        </button>
      )}
    </div>
  )
}
