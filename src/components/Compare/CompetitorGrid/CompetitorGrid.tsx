import { useState } from 'react'
import { motion } from 'framer-motion'
import { COMPETITORS } from '@/types/comparison'

interface CompetitorGridProps {
  onSelectCompetitor: (id: string) => void
}

export function CompetitorGrid({ onSelectCompetitor }: CompetitorGridProps) {
  return (
    <section className="py-12">
      <h2 className="text-2xl font-bold text-gray-900 text-center mb-8">
        Head-to-Head Comparisons
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {COMPETITORS.map((competitor, i) => (
          <motion.button
            key={competitor.id}
            type="button"
            onClick={() => onSelectCompetitor(competitor.id)}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05, duration: 0.3 }}
            className="group flex items-center gap-4 rounded-xl border border-gray-200 bg-white p-4 text-left transition-all hover:border-brand-300 hover:shadow-md"
          >
            <CompetitorLogo
              src={competitor.logo}
              name={competitor.name}
              color={competitor.color}
            />
            <div className="min-w-0 flex-1">
              <p className="text-xs text-gray-500">Eventeny vs</p>
              <p className="text-sm font-semibold text-gray-900 truncate">
                {competitor.name}
              </p>
            </div>
            <svg
              className="h-5 w-5 text-gray-300 group-hover:text-brand-600 transition-colors"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </motion.button>
        ))}
      </div>
    </section>
  )
}

function CompetitorLogo({ src, name, color }: { src: string; name: string; color: string }) {
  const [imgError, setImgError] = useState(false)

  if (imgError) {
    return (
      <div
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-white text-xs font-bold"
        style={{ backgroundColor: color }}
        aria-hidden="true"
      >
        {name.slice(0, 2).toUpperCase()}
      </div>
    )
  }

  return (
    <img
      src={src}
      alt={`${name} logo`}
      width={40}
      height={40}
      className="h-10 w-10 shrink-0 rounded-lg object-contain"
      loading="lazy"
      decoding="async"
      onError={() => setImgError(true)}
    />
  )
}
