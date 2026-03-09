import { motion, AnimatePresence } from 'framer-motion'
import { Button } from '@/components/shared'

interface StickyCtaBannerProps {
  visible: boolean
}

export function StickyCtaBanner({ visible }: StickyCtaBannerProps) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: -60, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -60, opacity: 0 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="fixed top-0 inset-x-0 z-50 border-b border-brand-700/20 bg-white/90 backdrop-blur-md shadow-sm"
        >
          <div className="mx-auto max-w-7xl px-4 py-2.5 flex items-center justify-between sm:px-6 lg:px-8">
            <p className="text-sm font-medium text-gray-700 hidden sm:block">
              Ready to simplify your events?
            </p>
            <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end">
              <span className="text-sm text-gray-500 sm:hidden">
                Eventeny
              </span>
              <Button size="sm" className="rounded-full">
                Get Started Free
              </Button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
