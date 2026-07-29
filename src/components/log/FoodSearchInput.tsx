import { Icon } from '../ui/Icon'
import { Input } from '../ui/Input'

interface Props {
  value: string
  onChange: (value: string) => void
  loading: boolean
}

export function FoodSearchInput({ value, onChange, loading }: Props) {
  const trailing = loading ? (
    <span
      style={{
        width: 16, height: 16, display: 'block',
        border: '2px solid var(--primary)',
        borderTopColor: 'transparent',
        borderRadius: '50%',
        animation: 'spin 0.7s linear infinite',
      }}
      aria-label="Searching…"
    />
  ) : value ? (
    <button
      type="button"
      onClick={() => onChange('')}
      style={{ color: 'var(--text-2)', display: 'flex', alignItems: 'center', background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
      aria-label="Clear search"
    >
      <Icon name="close" size={16} />
    </button>
  ) : undefined

  return (
    <Input
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder="Search foods…"
      autoFocus
      aria-label="Search for a food item"
      leading={<Icon name="search" size={18} />}
      trailing={trailing}
    />
  )
}
