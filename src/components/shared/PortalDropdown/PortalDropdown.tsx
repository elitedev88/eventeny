import { useState, useRef, useEffect, useLayoutEffect } from 'react'
import { createPortal } from 'react-dom'
import { motion } from 'framer-motion'
import { useClickOutside } from '@/hooks/useClickOutside'

interface PortalDropdownProps {
  isOpen: boolean
  onClose: () => void
  anchorRef: React.RefObject<HTMLElement | null>
  children: React.ReactNode
  align?: 'left' | 'right'
}

export function PortalDropdown({ isOpen, onClose, anchorRef, children, align = 'left' }: PortalDropdownProps) {
  const dropdownRef = useRef<HTMLDivElement>(null)
  const [style, setStyle] = useState<React.CSSProperties>({})
  const [openUp, setOpenUp] = useState(false)

  useClickOutside(dropdownRef, onClose, isOpen, anchorRef)

  useLayoutEffect(() => {
    if (!isOpen || !anchorRef.current) return

    const rect = anchorRef.current.getBoundingClientRect()
    const spaceBelow = window.innerHeight - rect.bottom
    const spaceAbove = rect.top
    const menuHeight = 200
    const shouldOpenUp = spaceBelow < menuHeight && spaceAbove > spaceBelow

    setOpenUp(shouldOpenUp)

    const css: React.CSSProperties = {
      position: 'fixed',
      zIndex: 9999,
    }

    if (shouldOpenUp) {
      css.bottom = `${window.innerHeight - rect.top + 4}px`
    } else {
      css.top = `${rect.bottom + 4}px`
    }

    if (align === 'left') {
      css.left = `${rect.left}px`
    } else {
      css.right = `${window.innerWidth - rect.right}px`
    }

    setStyle(css)
  }, [isOpen, anchorRef, align])

  useEffect(() => {
    if (!isOpen) return
    function handleDismiss() { onClose() }
    window.addEventListener('scroll', handleDismiss, true)
    window.addEventListener('resize', handleDismiss)
    return () => {
      window.removeEventListener('scroll', handleDismiss, true)
      window.removeEventListener('resize', handleDismiss)
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  return createPortal(
    <div ref={dropdownRef} style={style}>
      <motion.div
        initial={{ opacity: 0, y: openUp ? 4 : -4 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: openUp ? 4 : -4 }}
        transition={{ duration: 0.12 }}
        className="w-44 rounded-lg bg-white shadow-dropdown border border-gray-100 py-1"
      >
        {children}
      </motion.div>
    </div>,
    document.body
  )
}
