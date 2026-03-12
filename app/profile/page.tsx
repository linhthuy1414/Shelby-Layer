'use client'

import { BadgeShowcase } from '@/components/modules/BadgeShowcase'
import { AppShell } from '@/components/modules/AppShell'
import { SectionCard } from '@/components/modules/SectionCard'
import { PROFILE } from '@/lib/mock-data'
import { useGameStore } from '@/store/useGameStore'

export default function ProfilePage() {
  const { level, totalXP, totalFiles, bestStreak } = useGameStore()

  return (
    <AppShell>
      <main className="space-y-6 py-2">
        <SectionCard eyebrow="Profile" title={PROFILE.name} description={PROFILE.tagline}>
          <div className="grid gap-6 lg:grid-cols-[0.9fr,1.1fr]">
            <div className="rounded-3xl border border-white/10 bg-black/20 p-5">
              <div className="text-sm text-muted">{PROFILE.handle}</div>
              <div className="mt-3 text-2xl font-semibold text-white">{PROFILE.title}</div>
              <div className="mt-2 text-sm text-slate-300">Joined {PROFILE.joinedAt} · {PROFILE.region}</div>
              <div className="mt-6 grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4"><div className="text-xs uppercase tracking-[0.25em] text-muted">Level</div><div className="mt-2 text-3xl text-white">{level}</div></div>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4"><div className="text-xs uppercase tracking-[0.25em] text-muted">XP</div><div className="mt-2 text-3xl text-white">{totalXP}</div></div>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4"><div className="text-xs uppercase tracking-[0.25em] text-muted">Files</div><div className="mt-2 text-3xl text-white">{totalFiles}</div></div>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4"><div className="text-xs uppercase tracking-[0.25em] text-muted">Best streak</div><div className="mt-2 text-3xl text-white">{bestStreak}</div></div>
              </div>
            </div>
            <div className="rounded-3xl border border-white/10 bg-black/20 p-5">
              <div className="text-xs uppercase tracking-[0.25em] text-orange">Status note</div>
              <p className="mt-3 text-base leading-7 text-slate-200">
                Đây là profile scaffold theo hướng sản phẩm thật hơn README cũ: có summary, progression stats và showcase badges. Chưa gắn social graph, on-chain identity hay sync wallet profile thật.
              </p>
            </div>
          </div>
        </SectionCard>
        <BadgeShowcase />
      </main>
    </AppShell>
  )
}
