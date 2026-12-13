import { useEffect, useState, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { Icon } from './Icon'
import { useViewport } from '../../hooks/useViewport'

interface SheetProps {
  open: boolean
  onClose: () => void
  title?: string
  children: ReactNode
  maxWidth?: number
}

export function Sheet({ open, onClose, title, children, maxWidth = 560 }: SheetProps) {
  const [mounted, setMounted] = useState(open)
  const [visible, setVisible] = useState(false)
  const { isMobile } = useViewport()

  useEffect(() => {
    if (open) {
      setMounted(true)
      const t = setTimeout(() => setVisible(true), 10)
      return () => clearTimeout(t)
    } else {
      setVisible(false)
      const t = setTimeout(() => setMounted(false), 300)
      return () => clearTimeout(t)
    }
  }, [open])

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) onClose()
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [open, onClose])

  useEffect(() => {
    if (mounted) {
      document.body.classList.add('noscroll')
    } else {
      document.body.classList.remove('noscroll')
    }
    return () => document.body.classList.remove('noscroll')
  }, [mounted])

  if (!mounted) return null

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      style={{
        position: 'fixed', inset: 0, zIndex: 50,
        display: 'flex',
        alignItems: isMobile ? 'flex-end' : 'center',
        justifyContent: 'center',
      }}
    >
      {/* Backdrop */}
      <div
        onClick={onClose}
        aria-hidden="true"
        style={{
          position: 'absolute', inset: 0,
          background: 'rgba(0,0,0,0.4)',
          backdropFilter: 'blur(3px)',
          WebkitBackdropFilter: 'blur(3px)',
          opacity: visible ? 1 : 0,
          transition: 'opacity 0.22s ease',
        }}
      />

      {/* Panel */}
      <div
        style={{
          position: 'relative',
          width: '100%',
          maxWidth: isMobile ? '100%' : maxWidth,
          background: 'var(--surface)',
          borderRadius: isMobile ? '24px 24px 0 0' : 'var(--radius-card)',
          maxHeight: isMobile ? '92vh' : '85vh',
          display: 'flex',
          flexDirection: 'column',
          boxShadow: 'var(--shadow-lg)',
          opacity: visible ? 1 : 0,
          transform: visible
            ? 'translateY(0)'
            : isMobile ? 'translateY(100%)' : 'translateY(16px) scale(0.98)',
          transition: 'opacity 0.22s ease, transform 0.28s cubic-bezier(.32,1.2,.5,1)',
        }}
      >
        {/* Drag handle on mobile */}
        {isMobile && (
          <div style={{
            width: 36, height: 4, borderRadius: 2,
            background: 'var(--border)',
            margin: '12px auto 0',
            flexShrink: 0,
          }} aria-hidden="true" />
        )}

        {/* Header */}
        {title && (
          <div style={{
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            padding: '16px 20px',
            borderBottom: '1px solid var(--border-2)',
            flexShrink: 0,
          }}>
            <h2 style={{ fontWeight: 600, fontSize: 16, margin: 0 }}>{title}</h2>
            <button
              onClick={onClose}
              className="press"
              aria-label="Close"
              style={{
                width: 32, height: 32, borderRadius: 8,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: 'var(--text-2)',
              }}
            >
              <Icon name="close" size={18} />
            </button>
          </div>
        )}

        {/* Content */}
        <div style={{ overflowY: 'auto', flex: 1, display: 'flex', flexDirection: 'column' }}>
          {children}
        </div>
      </div>
    </div>,
    document.body
  )
}
