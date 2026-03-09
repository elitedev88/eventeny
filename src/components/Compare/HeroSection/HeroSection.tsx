import { useState } from 'react'
import { motion } from 'framer-motion'
import { Button } from '@/components/shared'

interface HeroSectionProps {
  heroRef: React.RefObject<HTMLDivElement | null>
}

export function HeroSection({ heroRef }: HeroSectionProps) {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Please enter a valid email address')
      return
    }
    setError('')
    setSubmitted(true)
  }

  return (
    <section ref={heroRef} className="relative overflow-hidden py-16 sm:py-24 lg:py-32">
      <div className="absolute inset-0 bg-gradient-to-br from-brand-50 via-white to-brand-50/30" aria-hidden="true" />
      <div className="relative mx-auto max-w-6xl px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="text-center lg:text-left">
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-sm font-semibold uppercase tracking-widest text-brand-600 mb-4"
            >
              Compare your options
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight"
            >
              Compare Eventeny to other{' '}
              <span className="text-brand-600">event platforms.</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-4 text-base sm:text-lg text-gray-600 max-w-2xl mx-auto lg:mx-0"
            >
              See how Eventeny stacks up when it comes to pricing, vendor management,
              volunteers, mapping, ticketing, and more.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-8"
            >
              {submitted ? (
                <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-6 py-3 text-sm font-medium text-emerald-700">
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Thanks! We'll be in touch.
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="flex flex-col sm:flex-row items-center gap-3 justify-center lg:justify-start max-w-md mx-auto lg:mx-0"
                  noValidate
                >
                  <div className="w-full sm:flex-1 relative">
                    <input
                      type="email"
                      inputMode="email"
                      autoComplete="email"
                      value={email}
                      onChange={(e) => { setEmail(e.target.value); setError('') }}
                      placeholder="Enter your email address"
                      aria-label="Email address"
                      aria-describedby={error ? 'email-error' : undefined}
                      aria-invalid={!!error}
                      className={`w-full rounded-full border px-5 py-3 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-600/20 transition-colors ${
                        error ? 'border-red-400 focus:border-red-500' : 'border-gray-200 focus:border-brand-600'
                      }`}
                    />
                    {error && (
                      <p id="email-error" className="absolute -bottom-5 left-5 text-xs text-red-500" aria-live="polite">
                        {error}
                      </p>
                    )}
                  </div>
                  <Button type="submit" size="lg" className="w-full sm:w-auto rounded-full whitespace-nowrap">
                    Get Started Free
                  </Button>
                </form>
              )}
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="mt-6 text-sm text-gray-500"
            >
              Already using Eventeny?{' '}
              <a href="https://www.eventeny.com/users/" className="text-brand-600 hover:text-brand-700 font-medium">
                Sign in
              </a>
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="hidden lg:block"
          >
            <img
              src="/images/hero-dashboard.svg"
              alt="Eventeny vendor management dashboard showing application tracking, status management, and filtering capabilities"
              width={800}
              height={500}
              className="w-full h-auto rounded-xl shadow-2xl"
              loading="eager"
              decoding="async"
              fetchPriority="high"
            />
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-12 lg:hidden"
        >
          <img
            src="/images/hero-dashboard.svg"
            alt="Eventeny vendor management dashboard"
            width={800}
            height={500}
            className="w-full h-auto rounded-xl shadow-lg"
            loading="eager"
            decoding="async"
            sizes="(max-width: 1023px) 100vw, 0px"
          />
        </motion.div>
      </div>
    </section>
  )
}
