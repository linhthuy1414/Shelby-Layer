'use client'

import { Crown, Flame, Swords, TrendingUp } from 'lucide-react'
import { SectionCard } from '@/components/modules/SectionCard'
import { useGameStore } from '@/store/useGameStore'

const rankStyles = [
  'text-yellow-300 bg-yellow-400/15 border-yellow-400/30',
  'text-slate-300 bg-slate-400/15 border-slate-400/30',
  'text-orange-300 bg-orange-400/15 border-orange-400/30',
]

export function LeaderboardPreview() {
  const leaderboard = useGameStore((s) => s.leaderboard)
  const currentUser = leaderboard.find((e) => e.isCurrentUser)

  return (
    <SectionCard
      eyebrow="Storage Wars"
      title="Weekly leaderboard"
      description="Your uploads, XP and streak feed directly into this board. Climb by uploading more."
    >
      {currentUser && (
        <div className="mb-4 flex items-center justify-between rounded-2xl border border-blue-400/25 bg-blue-500/8 px-4 py-3 text-sm">
          <div className="flex items-center gap-2 text-blue-200">
            <TrendingUp size={14} className="text-blue-400" />
            Your position this week
          </div>
          <div className="font-mono font-bold text-white">#{currentUser.rank}</div>
        </div>
      )}

      <div className="space-y-2">
        {leaderboard.slice(0, 5).map((entry) => (
          <div
            key={`${entry.rank}-${entry.address}`}
            className={`flex items-center justify-between rounded-2xl border px-4 py-3.5 transition-all ${
              entry.isCurrentUser
                ? 'border-orange-400/40 bg-orange-500/10'
                : 'border-white/8 bg-black/15 hover:bg-black/25'
            }`}
          >
            <div className="flex items-center gap-3">
              <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border text-xs font-bold ${
                rankStyles[entry.rank - 1] ?? 'bg-white/10 border-white/10 text-slate-300'
              }`}>
                {entry.rank === 1 ? <Crown size={16} /> : `#${entry.rank}`}
              </div>
              <div>
                <div className="flex items-center gap-2 text-sm font-medium text-white">
                  <span>{entry.displayName}</span>
                  {entry.badge && <span className="text-base">{entry.badge}</span>}
                  {entry.isCurrentUser && (
                    <span className="rounded-full bg-orange-500/20 px-2 py-0.5 text-[10px] text-orange">you</span>
                  )}
                </div>
                <p className="text-xs text-muted">{entry.address}</p>
              </div>
            </div>

            <div className="flex items-center gap-4 text-right text-sm">
              <div className="hidden md:block">
                <div className="flex items-center justify-end gap-1 text-xs text-muted">
                  <Flame size={11} /> streak
                </div>
                <div className="font-mono font-semibold text-white">{entry.streak}d</div>
              </div>
              <div className="hidden sm:block">
                <div className="flex items-center justify-end gap-1 text-xs text-muted">
                  <Swords size={11} /> files
                </div>
                <div className="font-mono font-semibold text-white">{entry.weeklyUploads}</div>
              </div>
              <div>
                <div className="text-xs text-muted">XP</div>
                <div className="font-mono font-semibold text-orange">{entry.weeklyXP}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </SectionCard>
  )
}
