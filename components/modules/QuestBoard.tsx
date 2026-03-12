'use client'

import { CheckCircle2, Clock, Lock } from 'lucide-react'
import { QUESTS } from '@/lib/quests'
import { SectionCard } from '@/components/modules/SectionCard'
import { useGameStore } from '@/store/useGameStore'

const colorMap = {
  orange: { bar: 'from-orange-400 to-orange-600', badge: 'bg-orange-500/15 text-orange border-orange-400/20', icon: 'text-orange-400' },
  blue: { bar: 'from-blue-400 to-blue-600', badge: 'bg-blue-500/15 text-blue-300 border-blue-400/20', icon: 'text-blue-400' },
  purple: { bar: 'from-purple-400 to-purple-600', badge: 'bg-purple-500/15 text-purple-300 border-purple-400/20', icon: 'text-purple-400' },
  green: { bar: 'from-emerald-400 to-emerald-600', badge: 'bg-emerald-500/15 text-emerald-300 border-emerald-400/20', icon: 'text-emerald-400' },
}

export function QuestBoard() {
  const { todayQuestProgress, todayUploads, todayImages, streak } = useGameStore()

  const progressSource = { todayUploads, todayImages, streak }
  const totalXPAvailable = QUESTS.reduce((sum, q) => sum + q.xpReward, 0)
  const earnedXP = todayQuestProgress.reduce((sum, q) => {
    const quest = QUESTS.find((qd) => qd.id === q.questId)
    return sum + (quest?.xpReward ?? 0)
  }, 0)

  return (
    <SectionCard
      eyebrow="Daily Quests"
      title="Complete missions to earn XP"
      description="Each quest feeds directly into your XP, streak, and leaderboard position. Resets every day at midnight."
    >
      {/* Daily XP summary */}
      <div className="mb-4 flex items-center justify-between rounded-2xl border border-white/10 bg-black/20 px-4 py-3">
        <div className="text-sm text-slate-200">Today's quest XP</div>
        <div className="flex items-center gap-2">
          <span className="font-mono text-sm font-bold text-orange">{earnedXP}</span>
          <span className="text-xs text-muted">/ {totalXPAvailable} XP</span>
        </div>
      </div>

      <div className="space-y-3">
        {QUESTS.map((quest) => {
          const current = progressSource[quest.progressKey as keyof typeof progressSource] ?? 0
          const done = todayQuestProgress.some((item) => item.questId === quest.id)
          const percent = Math.min(100, Math.round((current / quest.target) * 100))
          const colors = colorMap[quest.iconColor]

          return (
            <div
              key={quest.id}
              className={`rounded-2xl border p-4 transition-all ${
                done
                  ? 'border-emerald-400/25 bg-emerald-500/8'
                  : 'border-white/10 bg-black/15 hover:bg-black/25'
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-3">
                  <div className={`mt-0.5 text-xl ${done ? 'grayscale-0' : ''}`}>{quest.icon}</div>
                  <div>
                    <div className="flex items-center gap-2 text-white">
                      <span className="font-medium">{quest.name}</span>
                    </div>
                    <p className="mt-0.5 text-sm text-slate-300">{quest.description}</p>
                  </div>
                </div>
                <div className={`shrink-0 rounded-full border px-3 py-1 text-xs ${
                  done
                    ? 'border-emerald-400/30 bg-emerald-500/15 text-emerald-300'
                    : `border ${colors.badge}`
                }`}>
                  {done ? (
                    <span className="flex items-center gap-1"><CheckCircle2 size={11} /> Done</span>
                  ) : (
                    `+${quest.xpReward} XP`
                  )}
                </div>
              </div>

              <div className="mt-4">
                <div className="mb-2 flex items-center justify-between text-xs text-muted">
                  <span className="flex items-center gap-1">
                    {done ? <CheckCircle2 size={11} className="text-emerald-400" /> : <Clock size={11} />}
                    {done ? 'Completed' : 'In progress'}
                  </span>
                  <span className="font-mono">{Math.min(current, quest.target)} / {quest.target}</span>
                </div>
                <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
                  <div
                    className={`h-full rounded-full bg-gradient-to-r ${colors.bar} transition-all duration-500`}
                    style={{ width: `${percent}%` }}
                  />
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {todayQuestProgress.length === QUESTS.length && (
        <div className="mt-4 rounded-2xl border border-emerald-400/30 bg-emerald-500/10 px-4 py-3 text-center text-sm text-emerald-300">
          🎉 All quests complete for today! Come back tomorrow for more XP.
        </div>
      )}
    </SectionCard>
  )
}
