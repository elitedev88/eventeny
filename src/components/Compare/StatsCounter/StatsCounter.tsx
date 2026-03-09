import { useState, useEffect } from 'react'
import { useIntersectionObserver } from '@/hooks/useIntersectionObserver'
import { STATS } from '@/data/comparisonData'

export function StatsCounter() {
  const [ref, isVisible] = useIntersectionObserver({ triggerOnce: true, threshold: 0.3 })

  return (
    <section ref={ref} className="py-16 bg-brand-600 rounded-2xl my-12">
      <h2 className="text-2xl font-bold text-white text-center mb-10">
        Platform That Event Organizers Love
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-4xl mx-auto px-6">
        {STATS.map((stat, i) => (
          <div key={i} className="text-center">
            <AnimatedNumber
              target={stat.value}
              suffix={stat.suffix}
              animate={isVisible}
            />
            <p className="mt-2 text-sm text-brand-100">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

function AnimatedNumber({
  target,
  suffix,
  animate,
}: {
  target: number
  suffix: string
  animate: boolean
}) {
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    if (!animate) return

    let frame: number
    const duration = 2000
    const start = performance.now()

    function step(now: number) {
      const progress = Math.min((now - start) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setCurrent(Math.floor(eased * target))
      if (progress < 1) frame = requestAnimationFrame(step)
    }

    frame = requestAnimationFrame(step)
    return () => cancelAnimationFrame(frame)
  }, [animate, target])

  return (
    <p className="text-4xl sm:text-5xl font-bold text-white tabular-nums">
      {current.toLocaleString()}{suffix}
    </p>
  )
}
