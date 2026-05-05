import { useQuery } from '@tanstack/react-query'
import { Flame, Target, TrendingUp, Trophy, Zap } from 'lucide-react'
import { GetSummary } from '../http/get-summary'
import { computeWeeklyStats } from '../lib/stats'
import { StatsCard } from './ui/stats-card'

export function WeeklyStats() {
  const { data } = useQuery({
    queryKey: ['summary'],
    queryFn: GetSummary,
    staleTime: 1000 * 60 * 10,
  })

  if (!data || data.total === 0) return null

  const stats = computeWeeklyStats(data)

  return (
    <div className="flex flex-col gap-3">
      <h2 className="text-xl font-medium flex items-center gap-2">
        <TrendingUp className="size-5 text-violet-500" />
        Estatísticas da semana
      </h2>
      <div className="grid grid-cols-2 gap-3">
        <StatsCard
          icon={<Target className="size-4" />}
          label="Conclusão"
          value={`${stats.completionRate}%`}
          subtitle={`${stats.totalCompletions} de ${stats.totalGoals} metas`}
        />
        <StatsCard
          icon={<Flame className="size-4" />}
          label="Sequência"
          value={stats.currentStreak}
          subtitle={stats.currentStreak === 1 ? 'dia seguido' : 'dias seguidos'}
        />
        <StatsCard
          icon={<Trophy className="size-4" />}
          label="Dia mais produtivo"
          value={stats.mostProductiveDay?.day ?? '—'}
          subtitle={
            stats.mostProductiveDay
              ? `${stats.mostProductiveDay.count} conclusões`
              : undefined
          }
        />
        <StatsCard
          icon={<Zap className="size-4" />}
          label="Meta mais cumprida"
          value={stats.topGoal?.title ?? '—'}
          subtitle={
            stats.topGoal ? `${stats.topGoal.count}x completada` : undefined
          }
        />
      </div>
    </div>
  )
}
