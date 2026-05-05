import type { ComponentProps } from 'react'
import { twMerge } from 'tailwind-merge'

export interface StatsCardProps extends ComponentProps<'div'> {
  icon: React.ReactNode
  label: string
  value: string | number
  subtitle?: string
}

export function StatsCard({
  icon,
  label,
  value,
  subtitle,
  className,
  ...props
}: StatsCardProps) {
  return (
    <div
      {...props}
      className={twMerge(
        'flex flex-col gap-1 rounded-lg border border-zinc-900 bg-zinc-950/50 p-4',
        className
      )}
    >
      <div className="flex items-center gap-2 text-zinc-400">
        {icon}
        <span className="text-xs font-medium uppercase tracking-wider">
          {label}
        </span>
      </div>
      <span className="text-2xl font-bold text-zinc-100">{value}</span>
      {subtitle && <span className="text-xs text-zinc-500">{subtitle}</span>}
    </div>
  )
}
