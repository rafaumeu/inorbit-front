import type { ComponentProps } from 'react'

interface GoalProgressRingProps extends ComponentProps<'div'> {
  current: number
  total: number
  size?: number
}

export function GoalProgressRing({
  current,
  total,
  size = 20,
  ...props
}: GoalProgressRingProps) {
  const percentage = total > 0 ? Math.min((current / total) * 100, 100) : 0
  const strokeWidth = 2.5
  const radius = (size - strokeWidth) / 2
  const circumference = 2 * Math.PI * radius
  const offset = circumference - (percentage / 100) * circumference
  const isComplete = current >= total

  return (
    <div {...props}>
      <svg
        width={size}
        height={size}
        className="-rotate-90"
        role="img"
        aria-label={`${current} of ${total} completed`}
      >
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="#27272a"
          strokeWidth={strokeWidth}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={isComplete ? '#22c55e' : 'rgb(139 92 246)'}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          className="transition-all duration-300"
        />
      </svg>
    </div>
  )
}
