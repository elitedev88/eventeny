import { Checkbox, Badge, Tag } from '@/components/shared'
import type { VendorApplication, ApplicationStatus } from '@/types/vendor'
import { formatDate } from '@/lib/filters'

interface MobileCardProps {
  vendor: VendorApplication
  isSelected: boolean
  onSelect: (id: string) => void
  onStatusChange: (id: string, status: ApplicationStatus) => void
  onViewProfile: (id: string) => void
}

export function MobileCard({
  vendor,
  isSelected,
  onSelect,
  onStatusChange,
  onViewProfile,
}: MobileCardProps) {
  return (
    <div
      className={`rounded-xl border p-4 transition-colors ${
        isSelected ? 'border-brand-300 bg-brand-50/30' : 'border-gray-200 bg-white'
      }`}
    >
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex items-center gap-3 min-w-0 flex-1">
          <Checkbox
            checked={isSelected}
            onChange={() => onSelect(vendor.id)}
            aria-label={`Select ${vendor.businessName}`}
          />
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-100 text-brand-700 text-xs font-semibold">
            {vendor.avatarInitials}
          </div>
          <div className="min-w-0 flex-1">
            <button
              type="button"
              onClick={() => onViewProfile(vendor.id)}
              className="text-sm font-medium text-gray-900 hover:text-brand-600 cursor-pointer truncate block w-full text-left"
            >
              {vendor.businessName}
            </button>
            <p className="text-xs text-gray-500 truncate">{vendor.applicantName}</p>
          </div>
        </div>
        <div className="shrink-0 relative">
          <select
            value={vendor.status}
            onChange={(e) => onStatusChange(vendor.id, e.target.value as ApplicationStatus)}
            aria-label={`Change status for ${vendor.businessName}`}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          >
            <option value="approved">Approved</option>
            <option value="awaiting">Awaiting</option>
            <option value="waitlisted">Waitlisted</option>
            <option value="rejected">Rejected</option>
            <option value="withdrawn">Withdrawn</option>
          </select>
          <Badge status={vendor.status} showChevron />
        </div>
      </div>

      <div className="flex flex-wrap gap-1 mb-3">
        {vendor.tags.map((tag) => (
          <Tag key={tag}>{tag}</Tag>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-2 text-xs">
        <div>
          <span className="text-gray-500">Application</span>
          <p className="text-gray-700 font-medium truncate">{vendor.applicationName}</p>
        </div>
        <div>
          <span className="text-gray-500">Payment</span>
          <p className="text-gray-700 font-medium">{vendor.payment === 'paid' ? 'Paid' : 'Not Paid'}</p>
        </div>
        <div>
          <span className="text-gray-500">Date</span>
          <p className="text-gray-700 font-medium">{formatDate(vendor.date)}</p>
        </div>
        <div>
          <span className="text-gray-500">Status</span>
          <div className="mt-0.5">
            <Badge
              status={vendor.status}
            />
          </div>
        </div>
      </div>
    </div>
  )
}
