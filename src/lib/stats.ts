import dayjs from 'dayjs'

export interface GoalCompletion {
  id: string
  title: string
  completedAt: string
}

export interface SummaryData {
  complete: number
  total: number
  goalsPerDay: Record<string, GoalCompletion[]>
}

export interface WeeklyStats {
  completionRate: number
  currentStreak: number
  totalCompletions: number
  totalGoals: number
  mostProductiveDay: { day: string; count: number } | null
  topGoal: { title: string; count: number } | null
}

/**
 * Computes weekly statistics from summary data.
 * All computations are pure functions for testability.
 */
export function computeWeeklyStats(data: SummaryData): WeeklyStats {
  const completionRate =
    data.total > 0 ? Math.round((data.complete / data.total) * 100) : 0

  const currentStreak = computeStreak(data.goalsPerDay)
  const mostProductiveDay = computeMostProductiveDay(data.goalsPerDay)
  const topGoal = computeTopGoal(data.goalsPerDay)

  return {
    completionRate,
    currentStreak,
    totalCompletions: data.complete,
    totalGoals: data.total,
    mostProductiveDay,
    topGoal,
  }
}

/**
 * Computes the current streak of consecutive days with at least
 * one completion, counting backwards from today.
 */
export function computeStreak(
  goalsPerDay: Record<string, GoalCompletion[]>
): number {
  const dates = Object.keys(goalsPerDay).sort().reverse()
  if (dates.length === 0) return 0

  let streak = 0
  const today = dayjs().startOf('day')

  for (let i = 0; i < dates.length; i++) {
    const date = dayjs(dates[i]).startOf('day')
    const daysAgo = today.diff(date, 'day')

    // Allow today or past days in consecutive order
    if (daysAgo > 6) break

    const goals = goalsPerDay[dates[i]]
    if (goals && goals.length > 0) {
      if (i === 0) {
        // First date must be today or yesterday to start a streak
        if (daysAgo <= 1) {
          streak++
        } else {
          break
        }
      } else {
        // Check if this date is consecutive with the previous
        const prevDate = dayjs(dates[i - 1]).startOf('day')
        const gap = prevDate.diff(date, 'day')
        if (gap === 1) {
          streak++
        } else {
          break
        }
      }
    } else {
      break
    }
  }

  return streak
}

/**
 * Finds the most productive day (day with the most completions).
 */
export function computeMostProductiveDay(
  goalsPerDay: Record<string, GoalCompletion[]>
): { day: string; count: number } | null {
  let maxDay: string | null = null
  let maxCount = 0

  for (const [date, goals] of Object.entries(goalsPerDay)) {
    if (goals.length > maxCount) {
      maxCount = goals.length
      maxDay = dayjs(date).format('dddd')
    }
  }

  return maxDay ? { day: maxDay, count: maxCount } : null
}

/**
 * Finds the most frequently completed goal.
 */
export function computeTopGoal(
  goalsPerDay: Record<string, GoalCompletion[]>
): { title: string; count: number } | null {
  const goalCounts: Record<string, number> = {}

  for (const goals of Object.values(goalsPerDay)) {
    for (const goal of goals) {
      goalCounts[goal.title] = (goalCounts[goal.title] || 0) + 1
    }
  }

  let topTitle: string | null = null
  let topCount = 0

  for (const [title, count] of Object.entries(goalCounts)) {
    if (count > topCount) {
      topCount = count
      topTitle = title
    }
  }

  return topTitle ? { title: topTitle, count: topCount } : null
}
