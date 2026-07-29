interface ToggleProps {
  checked: boolean
  onChange: (checked: boolean) => void
  label?: string
  disabled?: boolean
  id?: string
}

export function Toggle({ checked, onChange, label, disabled = false, id: idProp }: ToggleProps) {
  const id = idProp ?? (label?.toLowerCase().replace(/\s+/g, '-') ?? 'toggle')

  return (
    <label
      htmlFor={id}
      style={{
        display: 'inline-flex', alignItems: 'center', gap: 10,
        cursor: disabled ? 'not-allowed' : 'pointer',
        opacity: disabled ? 0.5 : 1,
      }}
    >
      <input
        type="checkbox"
        id={id}
        checked={checked}
        onChange={(e) => !disabled && onChange(e.target.checked)}
        style={{ position: 'absolute', opacity: 0, width: 0, height: 0 }}
        aria-checked={checked}
        role="switch"
      />
      <span
        aria-hidden="true"
        style={{
          position: 'relative',
          display: 'inline-block',
          width: 46, height: 26,
          borderRadius: 13,
          background: checked ? 'var(--primary)' : 'var(--border)',
          transition: 'background 0.2s ease',
          flexShrink: 0,
        }}
      >
        <span
          style={{
            position: 'absolute',
            top: 2, left: 2,
            width: 22, height: 22,
            borderRadius: '50%',
            background: '#fff',
            boxShadow: '0 1px 3px rgba(0,0,0,0.2)',
            transition: 'transform 0.2s cubic-bezier(.4,1.3,.6,1)',
            transform: checked ? 'translateX(20px)' : 'translateX(0)',
          }}
        />
      </span>
      {label && (
        <span style={{ fontSize: 14, fontWeight: 500, color: 'var(--text)' }}>{label}</span>
      )}
    </label>
  )
}
