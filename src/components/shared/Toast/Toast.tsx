import { useState, useEffect, useCallback, createContext, useContext, type ReactNode } from 'react'
import { CloseIcon } from '@/components/shared/icons'
import { AnimatePresence, motion } from 'framer-motion'

interface ToastMessage {
  id: string
  message: string
  type: 'success' | 'error' | 'info'
  undoAction?: () => void
}

interface ToastContextType {
  showToast: (message: string, type?: ToastMessage['type'], undoAction?: () => void) => void
}

const ToastContext = createContext<ToastContextType | null>(null)

export function useToast() {
  const ctx = useContext(ToastContext)
  if (!ctx) throw new Error('useToast must be used within ToastProvider')
  return ctx
}

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<ToastMessage[]>([])

  const showToast = useCallback(
    (message: string, type: ToastMessage['type'] = 'success', undoAction?: () => void) => {
      const id = Date.now().toString()
      setToasts((prev) => [...prev, { id, message, type, undoAction }])
    },
    []
  )

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id))
  }, [])

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <div
        className="fixed bottom-6 right-6 z-50 flex flex-col gap-2"
        aria-live="polite"
        aria-atomic="true"
      >
        <AnimatePresence>
          {toasts.map((toast) => (
            <ToastItem key={toast.id} toast={toast} onDismiss={removeToast} />
          ))}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  )
}

function ToastItem({
  toast,
  onDismiss,
}: {
  toast: ToastMessage
  onDismiss: (id: string) => void
}) {
  useEffect(() => {
    const timer = setTimeout(() => onDismiss(toast.id), 5000)
    return () => clearTimeout(timer)
  }, [toast.id, onDismiss])

  const bgColor =
    toast.type === 'success'
      ? 'bg-emerald-800'
      : toast.type === 'error'
        ? 'bg-red-800'
        : 'bg-gray-800'

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 20, scale: 0.95 }}
      className={`${bgColor} text-white px-4 py-3 rounded-lg shadow-lg flex items-center gap-3 min-w-[280px] max-w-[400px]`}
      role="alert"
    >
      <span className="text-sm flex-1">{toast.message}</span>
      {toast.undoAction && (
        <button
          type="button"
          className="text-sm font-semibold text-white/90 hover:text-white underline"
          onClick={() => {
            toast.undoAction?.()
            onDismiss(toast.id)
          }}
        >
          Undo
        </button>
      )}
      <button
        type="button"
        className="text-white/60 hover:text-white"
        onClick={() => onDismiss(toast.id)}
        aria-label="Dismiss notification"
      >
        <CloseIcon className="w-4 h-4" />
      </button>
    </motion.div>
  )
}
