'use client'

import { Lock } from 'lucide-react'
import { BADGES } from '@/lib/badges'
import { SectionCard } from '@/components/modules/SectionCard'
import { useGameStore } from '@/store/useGameStore'

export function BadgeShowcase() {
  const unlockedBadges = useGameStore((s) => s.unlockedBadges)
  const unlockedCount = unlockedBadges.length
  const totalCount = BADGES.length

  return (
    <SectionCard
      eyebrow="Badges"
      title="Your achievements"
      description={`${unlockedCount} of ${totalCount} badges unlocked. Keep uploading to collect them all.`}
    >
      {/* Progress bar */}
      <div className="mb-5">
        <div className="mb-2 flex items-center justify-between text-xs text-muted">
          <span>Collection progress</span>
          <span className="font-mono text-slate-300">{unlockedCount}/{totalCount}</span>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-white/10">
          <div
            className="h-full rounded-full bg-gradient-to-r from-orange-400 to-purple-500 transition-all duration-700"
            style={{ width: `${Math.round((unlockedCount / totalCount) * 100)}%` }}
          />
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {BADGES.map((badge) => {
          const unlocked = unlockedBadges.find((item) => item.id === badge.id)
          return (
            <div
              key={badge.id}
              className={`group relative overflow-hidden rounded-2xl border p-4 transition-all ${
                unlocked
                  ? 'border-orange-400/30 bg-orange-500/8 hover:bg-orange-500/12'
                  : 'border-white/8 bg-black/15 opacity-60'
              }`}
            >
              {/* Glow for unlocked */}
              {unlocked && (
                <div className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br from-orange-500/5 to-transparent" />
              )}

              <div className="relative">
                <div className="text-2xl">{unlocked ? badge.emoji : '🔒'}</div>
                <div className="mt-3 font-medium text-white">{badge.name}</div>
                <div className="mt-1 text-xs text-slate-400">{badge.description}</div>
                <div className="mt-3 text-xs text-muted">
                  {unlocked
                    ? `✓ ${new Date(unlocked.unlockedAt ?? '').toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}`
                    : <span className="flex items-center gap-1"><Lock size={10} /> Locked</span>}
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </SectionCard>
  )
}
