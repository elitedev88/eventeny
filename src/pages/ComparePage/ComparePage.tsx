import { useState, useRef, useEffect } from 'react'
import {
  HeroSection,
  CompetitorGrid,
  ComparisonTable,
  FAQAccordion,
  StatsCounter,
  StickyCtaBanner,
} from '@/components/Compare'
import { Button } from '@/components/shared'

export function ComparePage() {
  const heroRef = useRef<HTMLDivElement | null>(null)
  const [showStickyCta, setShowStickyCta] = useState(false)
  const [selectedCompetitor, setSelectedCompetitor] = useState<string | undefined>()
  const comparisonRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const hero = heroRef.current
    if (!hero) return

    const observer = new IntersectionObserver(
      ([entry]) => setShowStickyCta(!entry.isIntersecting),
      { threshold: 0 }
    )

    observer.observe(hero)
    return () => observer.disconnect()
  }, [])

  function handleSelectCompetitor(id: string) {
    setSelectedCompetitor(id)
    comparisonRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div className="-mx-4 sm:-mx-6 lg:-mx-8">
      <StickyCtaBanner visible={showStickyCta} />

      <div className="px-4 sm:px-6 lg:px-8">
        <HeroSection heroRef={heroRef} />
        <CompetitorGrid onSelectCompetitor={handleSelectCompetitor} />

        <div ref={comparisonRef}>
          <ComparisonTable selectedCompetitorId={selectedCompetitor} />
        </div>

        <FAQAccordion />
        <StatsCounter />

        <section className="py-16 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
            Power your events with Eventeny.
          </h2>
          <p className="text-gray-600 mb-6 max-w-lg mx-auto">
            Join 10,500+ events and 470,000+ vendors already using Eventeny
            to manage their events seamlessly.
          </p>
          <Button size="lg" className="rounded-full">
            Start now for free
          </Button>
        </section>
      </div>
    </div>
  )
}
