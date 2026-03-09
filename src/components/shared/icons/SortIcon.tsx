import type { SVGProps } from 'react'
import SortIconSvg from '@/assets/icons/sort.svg?react'

interface SortIconProps extends SVGProps<SVGSVGElement> {
  direction?: 'asc' | 'desc'
  isSorted?: boolean
}

export function SortIcon({
  className,
  direction = 'asc',
  isSorted = false,
  ...props
}: SortIconProps) {
  const ascActive = isSorted && direction === 'asc'
  const descActive = isSorted && direction === 'desc'

  const opacityClass = ascActive
    ? '[&_.sort-asc]:opacity-100 [&_.sort-desc]:opacity-40'
    : descActive
      ? '[&_.sort-asc]:opacity-40 [&_.sort-desc]:opacity-100'
      : '[&_.sort-asc]:opacity-40 [&_.sort-desc]:opacity-40'

  return (
    <SortIconSvg
      className={`${opacityClass} ${className ?? ''}`}
      aria-hidden
      {...props}
    />
  )
}
