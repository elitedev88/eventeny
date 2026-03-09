import { useState, useMemo, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { COMPETITORS, CATEGORY_LABELS, type ComparisonCategory, type FeatureSupport } from '@/types/comparison'
import { getCategoryFeatures } from '@/data/comparisonData'

const CATEGORIES = Object.keys(CATEGORY_LABELS) as ComparisonCategory[]

interface ComparisonTableProps {
  selectedCompetitorId?: string
}

export function ComparisonTable({ selectedCompetitorId }: ComparisonTableProps) {
  const [activeCategory, setActiveCategory] = useState<ComparisonCategory>('pricing')
  const [competitorId, setCompetitorId] = useState(selectedCompetitorId || COMPETITORS[0].id)

  useEffect(() => {
    if (selectedCompetitorId) {
      setCompetitorId(selectedCompetitorId)
    }
  }, [selectedCompetitorId])

  const features = useMemo(() => getCategoryFeatures(activeCategory), [activeCategory])
  const competitor = COMPETITORS.find((c) => c.id === competitorId)

  return (
    <section className="py-12">
      <h2 className="text-2xl font-bold text-gray-900 text-center mb-2">
        Compare Event Platforms
      </h2>
      <p className="text-sm text-gray-500 text-center mb-8">
        Select a category and competitor to see a detailed side-by-side comparison.
      </p>

      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
        <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Feature categories">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={activeCategory === cat}
              onClick={() => setActiveCategory(cat)}
              className={`rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
                activeCategory === cat
                  ? 'bg-brand-600 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {CATEGORY_LABELS[cat]}
            </button>
          ))}
        </div>

        <select
          value={competitorId}
          onChange={(e) => setCompetitorId(e.target.value)}
          aria-label="Select competitor"
          className="rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-700 focus:border-brand-600 focus:ring-2 focus:ring-brand-600/20 focus:outline-none"
        >
          {COMPETITORS.map((c) => (
            <option key={c.id} value={c.id}>{c.name}</option>
          ))}
        </select>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={`${activeCategory}-${competitorId}`}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.2 }}
          className="rounded-xl border border-gray-200 bg-white overflow-hidden"
          role="tabpanel"
        >
          <div className="hidden sm:grid grid-cols-3 gap-0 bg-gray-50 border-b border-gray-200">
            <div className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-gray-500">
              Feature
            </div>
            <div className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-brand-600 text-center flex items-center justify-center gap-2">
              <img
                src="/logos/eventeny.svg"
                alt=""
                width={20}
                height={20}
                className="h-5 w-5 rounded"
                loading="lazy"
                onError={(e) => { (e.target as HTMLImageElement).style.display = 'none' }}
              />
              Eventeny
            </div>
            <div className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-gray-500 text-center flex items-center justify-center gap-2">
              {competitor && (
                <img
                  src={competitor.logo}
                  alt=""
                  width={20}
                  height={20}
                  className="h-5 w-5 rounded"
                  loading="lazy"
                  onError={(e) => { (e.target as HTMLImageElement).style.display = 'none' }}
                />
              )}
              {competitor?.name}
            </div>
          </div>

          <div className="divide-y divide-gray-100">
            {features.map((feature) => {
              const competitorSupport = feature.competitors[competitorId] || 'no'
              return (
                <div key={feature.name} className="grid grid-cols-1 sm:grid-cols-3 gap-0">
                  <div className="px-4 py-3 text-sm text-gray-700 font-medium sm:font-normal">
                    {feature.name}
                  </div>
                  <div className="px-4 py-3 flex items-center justify-start sm:justify-center gap-2">
                    <span className="sm:hidden text-xs text-gray-500">Eventeny:</span>
                    <SupportBadge support={feature.eventeny} />
                  </div>
                  <div className="px-4 py-3 flex items-center justify-start sm:justify-center gap-2 pb-4 sm:pb-3">
                    <span className="sm:hidden text-xs text-gray-500">{competitor?.name}:</span>
                    <SupportBadge support={competitorSupport} />
                  </div>
                </div>
              )
            })}
          </div>
        </motion.div>
      </AnimatePresence>

      <p className="mt-4 text-xs text-gray-400 text-center">
        * Competitive data collected as of April 13th, 2021 and is subject to change.
        Eventeny does not make representations as to the completeness or accuracy of this data.
      </p>
    </section>
  )
}

function SupportBadge({ support }: { support: FeatureSupport }) {
  switch (support) {
    case 'yes':
      return (
        <span className="inline-flex items-center gap-1 text-emerald-600">
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
          <span className="text-xs font-medium">Included</span>
        </span>
      )
    case 'no':
      return (
        <span className="inline-flex items-center gap-1 text-red-400">
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
          <span className="text-xs font-medium">Not available</span>
        </span>
      )
    case 'extra_fees':
      return (
        <span className="inline-flex items-center gap-1 text-amber-500">
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
          </svg>
          <span className="text-xs font-medium">Extra fees</span>
        </span>
      )
    case 'limited':
      return <span className="text-xs font-medium text-amber-500">Limited</span>
    case 'add_on':
      return <span className="text-xs font-medium text-amber-500">Add-on</span>
    case 'third_party':
      return <span className="text-xs font-medium text-gray-400">3rd party</span>
  }
}
