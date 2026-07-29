interface SkeletonProps {
  height?: number | string
  width?: number | string
  borderRadius?: number | string
  className?: string
}

export function Skeleton({ height = 20, width = '100%', borderRadius = 8, className }: SkeletonProps) {
  return (
    <div
      className={`skeleton ${className ?? ''}`}
      aria-hidden="true"
      style={{ height, width, borderRadius }}
    />
  )
}
