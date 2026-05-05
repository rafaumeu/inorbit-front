import { useQuery, useQueryClient } from '@tanstack/react-query'
import { Check, Plus } from 'lucide-react'
import { createGoalCompletion } from '../http/create-goal-completion'
import { GetPendingGoals } from '../http/get-pedding-goals'
import { GoalProgressRing } from './ui/goal-progress-ring'
import { OutlineButton } from './ui/outline-button'

export function PendingGoals() {
  const queryClient = useQueryClient()
  const { data } = useQuery({
    queryKey: ['pending-goals'],
    queryFn: GetPendingGoals,
    staleTime: 1000 * 60 * 10,
  })
  if (!data) return null
  async function handleCompleteGoal(goalId: string) {
    await createGoalCompletion(goalId)
    queryClient.invalidateQueries({ queryKey: ['summary'] })
    queryClient.invalidateQueries({ queryKey: ['pending-goals'] })
  }
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-2">
        <span className="text-sm font-medium text-zinc-300">
          Metas pendentes
        </span>
        <span className="text-xs text-zinc-600">
          {
            data.filter(g => g.completionCount >= g.desiredWeeklyFrequency)
              .length
          }
          /{data.length} completas
        </span>
      </div>
      <div className="flex flex-wrap gap-3">
        {data.map(goal => {
          const isComplete = goal.completionCount >= goal.desiredWeeklyFrequency
          return (
            <OutlineButton
              key={goal.id}
              disabled={isComplete}
              onClick={() => handleCompleteGoal(goal.id)}
              className={
                isComplete ? 'border-green-800/50 bg-green-950/20' : ''
              }
            >
              <GoalProgressRing
                current={goal.completionCount}
                total={goal.desiredWeeklyFrequency}
                size={20}
                className="flex-shrink-0"
              />
              <span className="text-sm leading-none">
                {isComplete ? (
                  <Check className="size-4 text-green-500" />
                ) : (
                  <Plus className="size-4 text-zinc-400" />
                )}
              </span>
              <span className="text-sm leading-none">{goal.title}</span>
              <span className="text-[10px] text-zinc-600 tabular-nums">
                {goal.completionCount}/{goal.desiredWeeklyFrequency}
              </span>
            </OutlineButton>
          )
        })}
      </div>
    </div>
  )
}
