import dayjs from 'dayjs'
import ptBr from 'dayjs/locale/pt-br'
import { useQuery } from '@tanstack/react-query'
import { GetSummary } from '../http/get-summary'
import { Flame, Target, TrendingUp } from 'lucide-react'

dayjs.locale(ptBr)

const WEEK_DAYS = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sab']

export function WeeklyOverview() {
  const { data } = useQuery({
    queryKey: ['summary'],
    queryFn: GetSummary,
    staleTime: 1000 * 60 * 10,
  })

  if (!data) return null

  const completedPercentage = data.total > 0 ? Math.round((data.complete * 100) / data.total) : 0

  const startOfWeek = dayjs().startOf('week')

  const weekDays = Array.from({ length: 7 }, (_, i) => {
    const date = startOfWeek.add(i, 'day')
    const dateStr = date.format('YYYY-MM-DD')
    const completions = data.goalsPerDay?.[dateStr] ?? []
    const isToday = date.format('YYYY-MM-DD') === dayjs().format('YYYY-MM-DD')
    const isFuture = date.isAfter(dayjs(), 'day')

    return {
      label: WEEK_DAYS[i],
      date: date.format('D'),
      completions: completions.length,
      isToday,
      isFuture,
    }
  })

  const maxCompletions = Math.max(...weekDays.map(d => d.completions), 1)

  let streak = 0
  const today = dayjs()
  for (let i = 0; i < 7; i++) {
    const date = today.subtract(i, 'day')
    const dateStr = date.format('YYYY-MM-DD')
    if (data.goalsPerDay?.[dateStr]?.length > 0) {
      streak++
    } else if (i > 0) {
      break
    }
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="grid grid-cols-3 gap-3">
        <div className="bg-zinc-900 rounded-lg p-3 flex flex-col items-center gap-1">
          <Target className="size-4 text-violet-500" />
          <span className="text-lg font-bold text-zinc-100">{data.total}</span>
          <span className="text-[10px] text-zinc-500 uppercase tracking-wider">Metas</span>
        </div>
        <div className="bg-zinc-900 rounded-lg p-3 flex flex-col items-center gap-1">
          <TrendingUp className="size-4 text-pink-500" />
          <span className="text-lg font-bold text-zinc-100">{completedPercentage}%</span>
          <span className="text-[10px] text-zinc-500 uppercase tracking-wider">Progresso</span>
        </div>
        <div className="bg-zinc-900 rounded-lg p-3 flex flex-col items-center gap-1">
          <Flame className="size-4 text-orange-500" />
          <span className="text-lg font-bold text-zinc-100">{streak}</span>
          <span className="text-[10px] text-zinc-500 uppercase tracking-wider">Streak</span>
        </div>
      </div>

      <div className="bg-zinc-900/50 rounded-lg p-3">
        <div className="flex justify-between items-end gap-1">
          {weekDays.map(day => (
            <div key={day.label} className="flex flex-col items-center gap-1.5 flex-1">
              <span className="text-[10px] text-zinc-500">{day.label}</span>
              <div className="relative w-full h-8 flex items-end justify-center">
                {day.isFuture ? (
                  <div className="w-full h-1 bg-zinc-800 rounded-full" />
                ) : (
                  <div
                    className="w-full rounded-sm transition-all duration-300"
                    style={{
                      height: `${Math.max((day.completions / maxCompletions) * 100, 8)}%`,
                      minHeight: '4px',
                      background: day.completions > 0
                        ? 'linear-gradient(to top, rgb(236 72 153), rgb(139 92 246))'
                        : '#27272a',
                    }}
                  />
                )}
              </div>
              <span
                className={`text-xs ${
                  day.isToday
                    ? 'text-pink-500 font-bold'
                    : day.isFuture
                      ? 'text-zinc-700'
                      : 'text-zinc-400'
                }`}
              >
                {day.date}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
