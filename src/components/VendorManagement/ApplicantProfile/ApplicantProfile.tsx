import { useParams, useNavigate } from 'react-router-dom'
import { ChevronLeftIcon, DocumentIcon } from '@/components/shared/icons'
import { Badge, Tag, Button, useToast } from '@/components/shared'
import { mockVendors } from '@/data/mockVendors'
import { formatDate } from '@/lib/filters'
import { STATUS_LABELS } from '@/types/vendor'
import type { ApplicationStatus } from '@/types/vendor'

const STATUS_TIMELINE: { status: ApplicationStatus; date: string }[] = [
  { status: 'awaiting', date: '2026-01-18' },
]

export function ApplicantProfile() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { showToast } = useToast()
  const vendor = mockVendors.find((v) => v.id === id)

  if (!vendor) {
    return (
      <div className="text-center py-16">
        <h2 className="text-lg font-medium text-gray-900 mb-2">Applicant not found</h2>
        <Button variant="secondary" onClick={() => navigate('/vendors')}>
          Back to applications
        </Button>
      </div>
    )
  }

  return (
    <div className="max-w-3xl mx-auto">
      <button
        type="button"
        onClick={() => navigate('/vendors')}
        className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-gray-700 mb-6 transition-colors"
      >
        <ChevronLeftIcon className="h-4 w-4" />
        Back to applications
      </button>

      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <div className="bg-brand-600 px-6 py-8">
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white/20 text-white text-xl font-bold">
              {vendor.avatarInitials}
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">{vendor.businessName}</h1>
              <p className="text-brand-100">{vendor.applicantName}</p>
            </div>
          </div>
        </div>

        <div className="p-6 space-y-6">
          <div className="flex flex-wrap gap-2">
            <Badge status={vendor.status} />
            <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-700">
              {vendor.payment === 'paid' ? 'Paid' : 'Not Paid'}
            </span>
          </div>

          <section>
            <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">
              Application Details
            </h2>
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <dt className="text-xs text-gray-500">Application</dt>
                <dd className="text-sm font-medium text-gray-900">{vendor.applicationName}</dd>
              </div>
              <div>
                <dt className="text-xs text-gray-500">Submitted</dt>
                <dd className="text-sm font-medium text-gray-900">{formatDate(vendor.date)}</dd>
              </div>
              <div>
                <dt className="text-xs text-gray-500">Payment</dt>
                <dd className="text-sm font-medium text-gray-900">
                  {vendor.payment === 'paid' ? 'Paid' : 'Not Paid'}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-gray-500">Tags</dt>
                <dd className="flex flex-wrap gap-1 mt-0.5">
                  {vendor.tags.map((tag) => (
                    <Tag key={tag}>{tag}</Tag>
                  ))}
                </dd>
              </div>
            </dl>
          </section>

          <section>
            <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">
              Status History
            </h2>
            <ol className="space-y-3">
              {STATUS_TIMELINE.map((entry, i) => (
                <li key={i} className="flex items-center gap-3">
                  <div className="h-2 w-2 rounded-full bg-brand-600" />
                  <span className="text-sm text-gray-700">{STATUS_LABELS[entry.status]}</span>
                  <span className="text-xs text-gray-400">{formatDate(entry.date)}</span>
                </li>
              ))}
            </ol>
          </section>

          <section>
            <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">
              Documents
            </h2>
            <div className="space-y-2">
              {['Business License.pdf', 'Insurance Certificate.pdf', 'Product Photos.zip'].map((doc) => (
                <div
                  key={doc}
                  className="flex items-center gap-3 rounded-lg border border-gray-200 px-3 py-2"
                >
                  <DocumentIcon className="h-5 w-5 text-gray-400" />
                  <span className="text-sm text-gray-700">{doc}</span>
                </div>
              ))}
            </div>
          </section>

          <div className="flex flex-wrap gap-3 pt-4 border-t border-gray-100">
            <Button
              variant="primary"
              onClick={() => showToast(`It has been approved (${vendor.applicationName}) — notification only`)}
            >
              Approve
            </Button>
            <Button
              variant="danger"
              onClick={() => showToast(`It has been rejected (${vendor.applicationName}) — notification only`, 'error')}
            >
              Reject
            </Button>
            <Button
              variant="secondary"
              onClick={() => showToast(`Message sent (${vendor.applicationName}) — notification only`)}
            >
              Message
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
