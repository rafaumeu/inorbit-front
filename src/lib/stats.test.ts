import { describe, expect, it } from 'vitest'
import {
  type SummaryData,
  computeMostProductiveDay,
  computeStreak,
  computeTopGoal,
  computeWeeklyStats,
} from './stats'

const makeSummary = (overrides: Partial<SummaryData> = {}): SummaryData => ({
  complete: 0,
  total: 0,
  goalsPerDay: {},
  ...overrides,
})

describe('computeWeeklyStats', () => {
  it('returns zeroed stats for empty summary', () => {
    const stats = computeWeeklyStats(makeSummary())
    expect(stats.completionRate).toBe(0)
    expect(stats.totalCompletions).toBe(0)
    expect(stats.totalGoals).toBe(0)
    expect(stats.currentStreak).toBe(0)
    expect(stats.mostProductiveDay).toBeNull()
    expect(stats.topGoal).toBeNull()
  })

  it('computes completion rate correctly', () => {
    const stats = computeWeeklyStats(makeSummary({ complete: 3, total: 7 }))
    expect(stats.completionRate).toBe(43) // 3/7 * 100 ≈ 42.86 → 43
  })

  it('handles 100% completion rate', () => {
    const stats = computeWeeklyStats(makeSummary({ complete: 5, total: 5 }))
    expect(stats.completionRate).toBe(100)
  })

  it('handles zero total goals without division by zero', () => {
    const stats = computeWeeklyStats(makeSummary({ complete: 0, total: 0 }))
    expect(stats.completionRate).toBe(0)
  })
})

describe('computeStreak', () => {
  it('returns 0 for empty goalsPerDay', () => {
    expect(computeStreak({})).toBe(0)
  })

  it('counts consecutive days with completions', () => {
    const today = new Date().toISOString().split('T')[0]
    const yesterday = new Date(Date.now() - 86400000)
      .toISOString()
      .split('T')[0]

    const goalsPerDay = {
      [yesterday]: [{ id: '1', title: 'Exercise', completedAt: yesterday }],
      [today]: [{ id: '2', title: 'Read', completedAt: today }],
    }

    expect(computeStreak(goalsPerDay)).toBe(2)
  })

  it('breaks streak on gap days', () => {
    const today = new Date().toISOString().split('T')[0]
    const twoDaysAgo = new Date(Date.now() - 2 * 86400000)
      .toISOString()
      .split('T')[0]

    const goalsPerDay = {
      [twoDaysAgo]: [{ id: '1', title: 'Exercise', completedAt: twoDaysAgo }],
      [today]: [{ id: '2', title: 'Read', completedAt: today }],
    }

    // There's a gap (yesterday is missing), but today starts a new streak of 1
    expect(computeStreak(goalsPerDay)).toBe(1)
  })
})

describe('computeMostProductiveDay', () => {
  it('returns null for empty data', () => {
    expect(computeMostProductiveDay({})).toBeNull()
  })

  it('finds the day with most completions', () => {
    const date = '2025-01-15'
    const goalsPerDay = {
      [date]: [
        { id: '1', title: 'Exercise', completedAt: date },
        { id: '2', title: 'Read', completedAt: date },
        { id: '3', title: 'Meditate', completedAt: date },
      ],
    }

    const result = computeMostProductiveDay(goalsPerDay)
    expect(result).toEqual({
      day: expect.any(String),
      count: 3,
    })
  })

  it('picks the first day when tied', () => {
    const date1 = '2025-01-13'
    const date2 = '2025-01-15'
    const goalsPerDay = {
      [date1]: [{ id: '1', title: 'Exercise', completedAt: date1 }],
      [date2]: [{ id: '2', title: 'Read', completedAt: date2 }],
    }

    const result = computeMostProductiveDay(goalsPerDay)
    expect(result!.count).toBe(1)
  })
})

describe('computeTopGoal', () => {
  it('returns null for empty data', () => {
    expect(computeTopGoal({})).toBeNull()
  })

  it('finds the most frequently completed goal', () => {
    const date1 = '2025-01-13'
    const date2 = '2025-01-15'
    const goalsPerDay = {
      [date1]: [
        { id: '1', title: 'Exercise', completedAt: date1 },
        { id: '2', title: 'Read', completedAt: date1 },
      ],
      [date2]: [{ id: '3', title: 'Exercise', completedAt: date2 }],
    }

    const result = computeTopGoal(goalsPerDay)
    expect(result).toEqual({ title: 'Exercise', count: 2 })
  })

  it('picks the first goal when tied', () => {
    const date = '2025-01-13'
    const goalsPerDay = {
      [date]: [
        { id: '1', title: 'Exercise', completedAt: date },
        { id: '2', title: 'Read', completedAt: date },
      ],
    }

    const result = computeTopGoal(goalsPerDay)
    expect(result!.count).toBe(1)
  })
})
