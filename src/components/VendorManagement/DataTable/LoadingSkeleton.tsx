import { Skeleton } from '@/components/shared'

export function LoadingSkeleton() {
  return (
    <div className="divide-y divide-gray-100" role="status" aria-label="Loading vendor applications">
      {Array.from({ length: 5 }).map((_, i) => (
        <div key={i} className="flex items-center gap-4 px-4 py-4">
          <Skeleton className="h-4 w-4 rounded" />
          <div className="flex items-center gap-3 flex-1">
            <Skeleton className="h-8 w-8 rounded-full" />
            <div className="space-y-1.5">
              <Skeleton className="h-3.5 w-32 rounded" />
              <Skeleton className="h-3 w-24 rounded" />
            </div>
          </div>
          <div className="flex gap-1">
            <Skeleton className="h-5 w-14 rounded" />
            <Skeleton className="h-5 w-14 rounded" />
          </div>
          <Skeleton className="h-3.5 w-28 rounded" />
          <Skeleton className="h-3.5 w-12 rounded" />
          <Skeleton className="h-6 w-24 rounded-full" />
          <Skeleton className="h-3.5 w-20 rounded" />
          <Skeleton className="h-5 w-5 rounded" />
        </div>
      ))}
      <span className="sr-only">Loading...</span>
    </div>
  )
}
