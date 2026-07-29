import { useId, type InputHTMLAttributes, type ReactNode } from 'react'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
  hint?: string
  leading?: ReactNode
  trailing?: ReactNode
  suffix?: string
}

export function Input({
  label,
  error,
  hint,
  leading,
  trailing,
  suffix,
  id: idProp,
  className = '',
  style,
  ...props
}: InputProps) {
  const generatedId = useId()
  const id = idProp ?? generatedId

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
      {label && (
        <label
          htmlFor={id}
          style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-2)', letterSpacing: '0.01em' }}
        >
          {label}
        </label>
      )}
      <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
        {leading && (
          <span style={{
            position: 'absolute', left: 12,
            display: 'flex', alignItems: 'center',
            pointerEvents: 'none',
            color: 'var(--text-2)',
          }}>
            {leading}
          </span>
        )}
        <input
          id={id}
          {...props}
          aria-describedby={error ? `${id}-error` : hint ? `${id}-hint` : undefined}
          aria-invalid={!!error}
          className={className}
          style={{
            width: '100%',
            height: 48,
            padding: `0 ${suffix ? '48px' : trailing ? '40px' : '14px'} 0 ${leading ? '40px' : '14px'}`,
            borderRadius: 'var(--radius-input)',
            border: `1px solid ${error ? 'var(--error)' : 'var(--border)'}`,
            background: 'var(--surface)',
            color: 'var(--text)',
            fontSize: 14,
            fontFamily: 'inherit',
            outline: 'none',
            transition: 'border-color 0.15s ease, box-shadow 0.15s ease',
            ...style,
          }}
          onFocus={(e) => {
            e.currentTarget.style.borderColor = 'var(--primary)'
            e.currentTarget.style.boxShadow = '0 0 0 3px rgba(46,125,50,0.12)'
            props.onFocus?.(e)
          }}
          onBlur={(e) => {
            e.currentTarget.style.borderColor = error ? 'var(--error)' : 'var(--border)'
            e.currentTarget.style.boxShadow = 'none'
            props.onBlur?.(e)
          }}
        />
        {suffix && (
          <span style={{
            position: 'absolute', right: 12,
            fontSize: 13, color: 'var(--text-2)', fontWeight: 500,
            pointerEvents: 'none',
          }}>
            {suffix}
          </span>
        )}
        {trailing && (
          <span style={{
            position: 'absolute', right: 12,
            display: 'flex', alignItems: 'center',
          }}>
            {trailing}
          </span>
        )}
      </div>
      {error && (
        <p id={`${id}-error`} style={{ fontSize: 12, color: 'var(--error)' }} role="alert">
          {error}
        </p>
      )}
      {hint && !error && (
        <p id={`${id}-hint`} style={{ fontSize: 12, color: 'var(--text-2)' }}>
          {hint}
        </p>
      )}
    </div>
  )
}
