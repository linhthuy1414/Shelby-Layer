'use client'

import { ArrowRight, Sparkles, Trophy, Zap } from 'lucide-react'
import { AppShell } from '@/components/modules/AppShell'
import { BadgeShowcase } from '@/components/modules/BadgeShowcase'
import { GardenPreview } from '@/components/modules/GardenPreview'
import { LeaderboardPreview } from '@/components/modules/LeaderboardPreview'
import { QuestBoard } from '@/components/modules/QuestBoard'
import { RecentActivity } from '@/components/modules/RecentActivity'
import { StatCard } from '@/components/modules/StatCard'
import { StreakCard } from '@/components/modules/StreakCard'
import { UploadHistory } from '@/components/modules/UploadHistory'
import { UploadZone } from '@/components/modules/UploadZone'
import { PROFILE } from '@/lib/mock-data'
import { useGameStore } from '@/store/useGameStore'

export default function HomePage() {
  const { streak, weeklyXP, totalFiles, unlockedBadges, weeklyGoals, level, totalXP } = useGameStore()

  return (
    <AppShell>
      <main className="space-y-6 py-2">
        {/* Hero section */}
        <section className="overflow-hidden rounded-[2rem] border border-white/10 bg-[linear-gradient(135deg,rgba(255,106,0,0.2),rgba(79,138,255,0.1)_55%,rgba(19,21,31,0.95))] p-6 md:p-8">
          <div className="grid gap-8 lg:grid-cols-[1.2fr,0.8fr] lg:items-center">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/20 px-3 py-2 text-xs uppercase tracking-[0.25em] text-slate-200">
                <Sparkles size={13} className="text-orange" /> Shelby daily ritual
              </div>
              <h1 className="mt-5 max-w-3xl text-4xl font-semibold tracking-tight text-white md:text-5xl">
                Make storage feel like{' '}
                <span className="text-orange">progress</span>, not paperwork.
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-7 text-slate-300 md:text-lg">
                Connect your wallet, upload files, earn XP, complete quests, unlock badges and climb the leaderboard — all in one loop.
              </p>
              <div className="mt-6 flex flex-wrap gap-3 text-sm">
                <div className="flex items-center gap-2 rounded-full border border-white/10 bg-black/20 px-4 py-2 text-slate-100">
                  <Zap size={13} className="text-orange" /> {PROFILE.title}
                </div>
                <div className="rounded-full border border-white/10 bg-black/20 px-4 py-2 text-slate-100">{PROFILE.storageTier}</div>
                <div className="rounded-full border border-emerald-500/20 bg-emerald-500/10 px-4 py-2 text-emerald-300">
                  Level {level} · {totalXP} XP total
                </div>
              </div>
            </div>

            {/* Weekly campaign */}
            <div className="rounded-3xl border border-white/10 bg-black/25 p-5 backdrop-blur">
              <div className="mb-4 flex items-center justify-between text-sm text-slate-200">
                <span className="font-medium">Weekly campaign</span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-500/15 px-3 py-1 text-xs text-orange">
                  <Trophy size={12} /> Sprint 03
                </span>
              </div>
              <div className="space-y-4">
                {weeklyGoals.map((goal) => {
                  const progress = Math.min(100, Math.round((goal.progress / goal.total) * 100))
                  const done = progress >= 100
                  return (
                    <div key={goal.label}>
                      <div className="mb-2 flex items-center justify-between text-sm">
                        <span className={done ? 'text-emerald-300' : 'text-slate-200'}>{goal.label}</span>
                        <span className={`font-mono text-xs ${done ? 'text-emerald-300' : 'text-muted'}`}>
                          {goal.progress}/{goal.total}
                        </span>
                      </div>
                      <div className="h-2 overflow-hidden rounded-full bg-white/10">
                        <div
                          className={`h-full rounded-full transition-all duration-700 ${done ? 'bg-emerald-400' : 'bg-gradient-to-r from-orange-400 to-blue-400'}`}
                          style={{ width: `${progress}%` }}
                        />
                      </div>
                    </div>
                  )
                })}
              </div>
              <div className="mt-5 flex items-center gap-2 text-xs text-slate-300">
                <ArrowRight size={13} className="text-orange" />
                Upload files to advance all goals at once.
              </div>
            </div>
          </div>
        </section>

        {/* Stat cards */}
        <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <StatCard
            label="Current streak"
            value={`${streak} days`}
            hint="Don't break the chain — upload something today."
            accent="orange"
          />
          <StatCard
            label="Weekly XP"
            value={`${weeklyXP}`}
            hint="XP feeds directly into your leaderboard rank."
            accent="blue"
          />
          <StatCard
            label="Garden size"
            value={`${totalFiles} plants`}
            hint="Every file is a new piece of your storage history."
            accent="green"
          />
          <StatCard
            label="Badges"
            value={`${unlockedBadges.length} / 8`}
            hint="Badges unlock from the same data loop — nothing isolated."
            accent="purple"
          />
        </section>

        {/* Streak + Upload */}
        <section className="grid gap-6 xl:grid-cols-[0.95fr,1.05fr]">
          <StreakCard />
          <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur">
            <p className="mb-1 text-xs font-semibold uppercase tracking-[0.25em] text-orange">Upload zone</p>
            <p className="mb-4 text-sm text-muted">Each upload triggers XP, quests, badges, activity and leaderboard sync.</p>
            <UploadZone />
          </div>
        </section>

        {/* Quest + Leaderboard */}
        <section className="grid gap-6 2xl:grid-cols-[1.1fr,0.9fr]">
          <QuestBoard />
          <LeaderboardPreview />
        </section>

        {/* Garden */}
        <GardenPreview />

        {/* Badges + Activity */}
        <section className="grid gap-6 2xl:grid-cols-[1fr,1fr]">
          <BadgeShowcase />
          <RecentActivity />
        </section>

        {/* Upload history */}
        <UploadHistory />
      </main>
    </AppShell>
  )
}
